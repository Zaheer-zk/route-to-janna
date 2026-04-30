import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { LoginForm } from "@/components/auth/login-form";
import { AuthShell } from "@/components/layout/auth-shell";
import { BackButton } from "@/components/ui/back-button";
import { authOptions } from "@/lib/auth";
import { getRoleHome } from "@/lib/roles";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect(getRoleHome(session.user.role));
  }

  return (
    <AuthShell
      title="Login"
      description="Access your student, teacher, or admin dashboard."
    >
      <div className="mb-5">
        <BackButton fallbackHref="/" label="Back to home" />
      </div>
      <LoginForm />
    </AuthShell>
  );
}
