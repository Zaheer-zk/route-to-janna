import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { RegisterForm } from "@/components/auth/register-form";
import { AuthShell } from "@/components/layout/auth-shell";
import { BackButton } from "@/components/ui/back-button";
import { authOptions } from "@/lib/auth";
import { getRoleHome } from "@/lib/roles";

export default async function RegisterPage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect(getRoleHome(session.user.role));
  }

  return (
    <AuthShell
      title="Create Student Account"
      description="Register before enrollment so your payments, progress, quizzes, and certificates are saved."
    >
      <div className="mb-5">
        <BackButton fallbackHref="/" label="Back to home" />
      </div>
      <RegisterForm />
    </AuthShell>
  );
}
