import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { SimplePage } from "@/components/layout/simple-page";

export default function ForgotPasswordPage() {
  return (
    <SimplePage title="Forgot Password" description="Request a secure password reset link.">
      <ForgotPasswordForm />
    </SimplePage>
  );
}
