import type { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 gap-8 px-6 py-12 lg:grid-cols-[1fr_440px] lg:items-center">
      <section className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Secure LMS Access
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
          Continue your Alimiyat learning with a protected student account.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Your lectures, quizzes, grades, payments, and certificates stay inside
          the platform with role-based access.
        </p>
        <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
          <p className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-primary" />
            Private student dashboard
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-primary" />
            Verified certificates
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-primary" />
            Course progress tracking
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-primary" />
            Internal communication only
          </p>
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </main>
  );
}
