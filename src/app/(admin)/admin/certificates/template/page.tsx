import { updateCertificateTemplate } from "@/app/(admin)/admin/certificates/template/actions";
import { CertificateTemplateForm } from "@/components/admin/certificate-template-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";
import { getCertificateTemplate } from "@/lib/certificates";

export default async function CertificateTemplatePage() {
  const template = await getCertificateTemplate();

  return (
    <SimplePage
      title="Certificate Template"
      description="Manage the image background and dynamic text sections used for student completion certificates."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/admin" label="Back to admin" />
      </div>
      <CertificateTemplateForm
        action={updateCertificateTemplate}
        template={template}
      />
    </SimplePage>
  );
}
