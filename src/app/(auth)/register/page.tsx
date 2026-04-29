import { RegisterForm } from "@/components/auth/register-form";
import { AuthShell } from "@/components/layout/auth-shell";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create Student Account"
      description="Register before enrollment so your payments, progress, quizzes, and certificates are saved."
    >
      <RegisterForm />
    </AuthShell>
  );
}
