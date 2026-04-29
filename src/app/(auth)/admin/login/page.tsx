import { LoginForm } from "@/components/auth/login-form";
import { AuthShell } from "@/components/layout/auth-shell";

export default function AdminLoginPage() {
  return (
    <AuthShell
      title="Admin Login"
      description="Only institute admins should use this area."
    >
      <LoginForm callbackUrl="/admin" submitLabel="Login as admin" />
    </AuthShell>
  );
}
