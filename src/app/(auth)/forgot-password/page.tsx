import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { SimplePage } from "@/components/layout/simple-page";
import { BackButton } from "@/components/ui/back-button";

export default function ForgotPasswordPage() {
  return (
    <SimplePage title="Forgot Password" description="Request a secure password reset link.">
      <div className="mb-6">
        <BackButton fallbackHref="/login" label="Back to login" />
      </div>
      <ForgotPasswordForm />
    </SimplePage>
  );
}
