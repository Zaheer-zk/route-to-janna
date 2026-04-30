import { updateCertificateTemplate } from "@/app/(admin)/admin/certificates/template/actions";
import { CertificateTemplateForm } from "@/components/admin/certificate-template-form";
import { SimplePage } from "@/components/layout/simple-page";
import { getCertificateTemplate } from "@/lib/certificates";

export default async function CertificateTemplatePage() {
  const template = await getCertificateTemplate();

  return (
    <SimplePage
      title="Certificate Template"
      description="Manage the image background and dynamic text sections used for student completion certificates."
    >
      <CertificateTemplateForm
        action={updateCertificateTemplate}
        template={template}
      />
    </SimplePage>
  );
}
