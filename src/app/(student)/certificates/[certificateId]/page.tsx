import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";

import { CertificateDownloadButton } from "@/components/certificates/certificate-download-button";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { Button } from "@/components/ui/button";
import { authOptions } from "@/lib/auth";
import { getCertificateTemplate } from "@/lib/certificates";
import { db } from "@/lib/db";
import { generateQrDataUrl } from "@/lib/qr";

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const [{ certificateId }, session] = await Promise.all([
    params,
    getServerSession(authOptions),
  ]);

  const certificate = await db.certificate.findUnique({
    where: { certificateId },
  });

  if (
    !certificate ||
    certificate.status !== "ISSUED" ||
    certificate.userId !== session?.user.id
  ) {
    notFound();
  }

  const template = await getCertificateTemplate();
  const verificationUrl = `/verify/${certificate.certificateId}`;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const qrDataUrl = await generateQrDataUrl(
    `${appUrl}${verificationUrl}`,
  );

  return (
    <SimplePage
      title="Download Certificate"
      description="Print or save this certificate as PDF. The public verification link confirms authenticity."
    >
      <div className="mb-6 flex flex-wrap gap-3 print:hidden">
        <BackButton fallbackHref="/certificates" label="Back to certificates" />
        <CertificateDownloadButton certificateId={certificate.certificateId} />
        <Button asChild variant="outline">
          <Link href={verificationUrl}>Open verification</Link>
        </Button>
      </div>

      <section
        className="relative mx-auto aspect-[1.414/1] w-full max-w-5xl overflow-hidden rounded-md border border-border bg-card shadow-[0_28px_80px_rgb(0_0_0/0.16)] print:shadow-none"
        style={{
          backgroundImage: template.backgroundImageUrl
            ? `linear-gradient(rgb(255 255 255 / 0.80), rgb(255 255 255 / 0.82)), url(${template.backgroundImageUrl})`
            : "linear-gradient(135deg, #fffdfa 0%, #f7f3eb 55%, #e7f4ef 100%)",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div
          className="absolute inset-8 rounded-md border-2"
          style={{ borderColor: template.accentColor }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-16 py-12 text-center text-[#10201c]">
          <p className="text-sm font-semibold uppercase tracking-[0.22em]">
            {template.instituteName}
          </p>
          <h1
            className="mt-5 text-4xl font-bold"
            style={{ color: template.accentColor }}
          >
            {template.certificateTitle}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8">{template.bodyText}</p>
          <p className="mt-7 text-sm uppercase tracking-[0.2em]">
            Awarded to
          </p>
          <h2 className="mt-2 text-5xl font-bold">{certificate.studentName}</h2>
          <p className="mt-7 text-lg">for completing</p>
          <h3 className="mt-2 text-2xl font-semibold">{certificate.courseName}</h3>

          <div className="mt-10 grid w-full max-w-3xl grid-cols-3 items-end gap-6 text-sm">
            <div>
              <p className="font-semibold">Completion date</p>
              <p>{certificate.issuedAt.toLocaleDateString("en-IN")}</p>
            </div>
            <div className="mx-auto flex flex-col items-center gap-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="QR code for certificate verification"
                className="size-24 rounded-md border border-[#10201c]/30 bg-white/70 p-1"
                src={qrDataUrl}
              />
              <p className="text-[9px] text-[#10201c]/60">
                {certificate.certificateId}
              </p>
            </div>
            <div>
              <div className="mb-2 border-t border-[#10201c]/50 pt-2">
                <p className="font-semibold">{template.signerName}</p>
                <p>{template.signerTitle}</p>
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-xs leading-5 text-[#10201c]/70">
            {template.footerText} Verify at {verificationUrl}. Certificate ID:{" "}
            {certificate.certificateId}
          </p>
        </div>
      </section>
    </SimplePage>
  );
}
