import { renderToBuffer } from "@react-pdf/renderer";

import { CertificatePdfDocument } from "@/lib/certificate-pdf";
import { getCertificateTemplate } from "@/lib/certificates";
import { db } from "@/lib/db";
import { generateQrDataUrl } from "@/lib/qr";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ certificateId: string }> },
) {
  const { certificateId } = await params;

  const certificate = await db.certificate.findUnique({
    where: { certificateId },
  });

  if (!certificate || certificate.status !== "ISSUED") {
    return new Response("Certificate not found", { status: 404 });
  }

  const template = await getCertificateTemplate();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const verificationUrl = `${appUrl}/verify/${certificate.certificateId}`;
  const qrDataUrl = await generateQrDataUrl(verificationUrl);

  const buffer = await renderToBuffer(
    CertificatePdfDocument({
      certificate: {
        certificateId: certificate.certificateId,
        courseName: certificate.courseName,
        issuedAt: certificate.issuedAt,
        studentName: certificate.studentName,
      },
      qrDataUrl,
      template: {
        accentColor: template.accentColor,
        bodyText: template.bodyText,
        certificateTitle: template.certificateTitle,
        footerText: template.footerText,
        instituteName: template.instituteName,
        signerName: template.signerName,
        signerTitle: template.signerTitle,
      },
      verificationUrl,
    }),
  );

  const filename = `${certificate.certificateId}.pdf`;

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Content-Type": "application/pdf",
    },
  });
}
