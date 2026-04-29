import { UserCreateForm } from "@/components/forms/user-create-form";
import { SimplePage } from "@/components/layout/simple-page";

export default function NewTeacherPage() {
  return (
    <SimplePage
      title="Create Teacher"
      description="Admin can create teacher login access and assign courses."
    >
      <UserCreateForm role="teacher" submitLabel="Create teacher account" />
    </SimplePage>
  );
}
