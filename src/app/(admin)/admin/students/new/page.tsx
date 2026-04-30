import { UserCreateForm } from "@/components/forms/user-create-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";

export default function NewStudentPage() {
  return (
    <SimplePage
      title="Create Student"
      description="Admin can create student login access and attach course enrollment."
    >
      <div className="mb-6">
        <BackButton fallbackHref="/admin/students" label="Back to students" />
      </div>
      <UserCreateForm role="student" submitLabel="Create student account" />
    </SimplePage>
  );
}
