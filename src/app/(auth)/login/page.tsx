import { LoginForm } from "@/components/auth/login-form";
import { AuthShell } from "@/components/layout/auth-shell";

export default function LoginPage() {
  return (
    <AuthShell
      title="Login"
      description="Access your student, teacher, or admin dashboard."
    >
      <LoginForm />
    </AuthShell>
  );
}
