import { UserCreateForm } from "@/components/forms/user-create-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";

export default function NewTeacherPage() {
  return (
    <SimplePage
      title="Create Teacher"
      description="Admin can create teacher login access and assign courses."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/admin/teachers" label="Back to teachers" />
      </div>
      <UserCreateForm role="teacher" submitLabel="Create teacher account" />
    </SimplePage>
  );
}
