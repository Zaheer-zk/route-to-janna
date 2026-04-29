import { UserCreateForm } from "@/components/forms/user-create-form";
import { SimplePage } from "@/components/layout/simple-page";

export default function NewStudentPage() {
  return (
    <SimplePage
      title="Create Student"
      description="Admin can create student login access and attach course enrollment."
    >
      <UserCreateForm role="student" submitLabel="Create student account" />
    </SimplePage>
  );
}
