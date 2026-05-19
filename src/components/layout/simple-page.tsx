import type { ReactNode } from "react";

import { BackButton } from "@/components/ui/back-button";

export function SimplePage({
  title,
  description,
  backButton = true,
  children,
}: {
  title: string;
  description: string;
  backButton?: boolean;
  children?: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-14">
      {backButton ? (
        <div className="mb-6">
          <BackButton />
        </div>
      ) : null}
      <div className="mb-8 max-w-3xl">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {description}
        </p>
      </div>
      {children}
    </main>
  );
}
