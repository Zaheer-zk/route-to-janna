import { LoginForm } from "@/components/auth/login-form";
import { AuthShell } from "@/components/layout/auth-shell";

export default function TeacherLoginPage() {
  return (
    <AuthShell
      title="Teacher Login"
      description="Teachers can review assigned courses, student progress, and manual assessments."
    >
      <LoginForm callbackUrl="/teacher" submitLabel="Login as teacher" />
    </AuthShell>
  );
}
