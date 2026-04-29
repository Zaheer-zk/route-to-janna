import { SimplePage } from "@/components/layout/simple-page";

export default async function VerifyCertificatePage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const { certificateId } = await params;

  return (
    <SimplePage
      title="Certificate Verification"
      description={`Verification result for certificate ID: ${certificateId}`}
    />
  );
}
