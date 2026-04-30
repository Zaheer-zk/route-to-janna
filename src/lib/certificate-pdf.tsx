import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

type CertificatePdfProps = {
  certificate: {
    certificateId: string;
    courseName: string;
    issuedAt: Date;
    studentName: string;
  };
  qrDataUrl: string;
  template: {
    accentColor: string;
    bodyText: string;
    certificateTitle: string;
    footerText: string;
    instituteName: string;
    signerName: string;
    signerTitle: string;
  };
  verificationUrl: string;
};

const styles = StyleSheet.create({
  page: {
    alignItems: "center",
    backgroundColor: "#fffdf8",
    justifyContent: "center",
    padding: 50,
    position: "relative",
  },
  border: {
    border: "2px solid #11624f",
    bottom: 30,
    left: 30,
    position: "absolute",
    right: 30,
    top: 30,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingVertical: 20,
  },
  instituteName: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 32,
    fontWeight: 700,
    marginTop: 20,
  },
  bodyText: {
    fontSize: 11,
    lineHeight: 1.8,
    marginTop: 24,
    maxWidth: 420,
    textAlign: "center",
  },
  awardedTo: {
    fontSize: 9,
    letterSpacing: 2.5,
    marginTop: 28,
    textTransform: "uppercase",
  },
  studentName: {
    fontSize: 36,
    fontWeight: 700,
    marginTop: 8,
  },
  forCompleting: {
    fontSize: 13,
    marginTop: 24,
  },
  courseName: {
    fontSize: 20,
    fontWeight: 700,
    marginTop: 8,
  },
  footer: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 36,
    width: "100%",
  },
  footerColumn: {
    alignItems: "center",
    width: 160,
  },
  qrImage: {
    height: 80,
    width: 80,
  },
  qrLabel: {
    fontSize: 7,
    marginTop: 4,
  },
  dateLabel: {
    fontSize: 10,
    fontWeight: 700,
  },
  dateValue: {
    fontSize: 10,
    marginTop: 2,
  },
  signerLine: {
    borderTop: "1px solid #10201c",
    marginTop: 2,
    paddingTop: 4,
    width: 140,
  },
  signerName: {
    fontSize: 10,
    fontWeight: 700,
  },
  signerTitle: {
    fontSize: 9,
    marginTop: 1,
  },
  footerNote: {
    fontSize: 7,
    lineHeight: 1.5,
    marginTop: 20,
    maxWidth: 400,
    textAlign: "center",
  },
});

export function CertificatePdfDocument({
  certificate,
  qrDataUrl,
  template,
  verificationUrl,
}: CertificatePdfProps) {
  return (
    <Document
      author={template.instituteName}
      title={`${certificate.courseName} - ${certificate.studentName}`}
    >
      <Page orientation="landscape" size="A4" style={styles.page}>
        <View style={[styles.border, { borderColor: template.accentColor }]} />

        <View style={styles.content}>
          <Text style={styles.instituteName}>{template.instituteName}</Text>

          <Text style={[styles.title, { color: template.accentColor }]}>
            {template.certificateTitle}
          </Text>

          <Text style={styles.bodyText}>{template.bodyText}</Text>

          <Text style={styles.awardedTo}>Awarded to</Text>

          <Text style={styles.studentName}>{certificate.studentName}</Text>

          <Text style={styles.forCompleting}>for completing</Text>

          <Text style={styles.courseName}>{certificate.courseName}</Text>

          <View style={styles.footer}>
            <View style={styles.footerColumn}>
              <Text style={styles.dateLabel}>Completion date</Text>
              <Text style={styles.dateValue}>
                {certificate.issuedAt.toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </Text>
            </View>

            <View style={{ alignItems: "center" }}>
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <Image src={qrDataUrl} style={styles.qrImage} />
              <Text style={styles.qrLabel}>{certificate.certificateId}</Text>
            </View>

            <View style={styles.footerColumn}>
              <View style={styles.signerLine}>
                <Text style={styles.signerName}>{template.signerName}</Text>
                <Text style={styles.signerTitle}>{template.signerTitle}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.footerNote}>
            {template.footerText} Verify at {verificationUrl}. Certificate ID:{" "}
            {certificate.certificateId}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
