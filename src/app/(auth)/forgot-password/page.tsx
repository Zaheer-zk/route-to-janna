import { SimplePage } from "@/components/layout/simple-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  return (
    <SimplePage title="Forgot Password" description="Request a secure password reset link.">
      <form className="max-w-md space-y-4">
        <Input placeholder="Email" type="email" />
        <Button type="submit">Send reset link</Button>
      </form>
    </SimplePage>
  );
}
