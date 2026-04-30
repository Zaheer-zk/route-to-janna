import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

import { LoginForm } from "@/components/auth/login-form";
import { AuthShell } from "@/components/layout/auth-shell";
import { authOptions } from "@/lib/auth";
import { getRoleHome } from "@/lib/roles";

export default async function TeacherLoginPage() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect(getRoleHome(session.user.role));
  }

  return (
    <AuthShell
      title="Teacher Login"
      description="Teachers can review assigned courses, student progress, and manual assessments."
    >
      <LoginForm callbackUrl="/post-login" submitLabel="Login as teacher" />
    </AuthShell>
  );
}
