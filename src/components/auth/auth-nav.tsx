"use client";

import Link from "next/link";
import { BookOpen, LogOut, ShieldCheck } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

import { Button } from "@/components/ui/button";

export function AuthNav() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="h-11 w-32 rounded-md bg-muted" />;
  }

  if (session?.user) {
    const dashboardHref =
      session.user.role === "ADMIN" || session.user.role === "SUPER_ADMIN"
        ? "/admin"
        : session.user.role === "TEACHER"
          ? "/teacher"
          : "/dashboard";

    return (
      <div className="flex shrink-0 items-center gap-2">
        <Button asChild className="hidden sm:inline-flex" variant="outline">
          <Link href={dashboardHref}>Dashboard</Link>
        </Button>
        <Button
          onClick={() => signOut({ callbackUrl: "/login" })}
          type="button"
          variant="outline"
        >
          <LogOut className="size-4" />
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      <Button asChild className="hidden sm:inline-flex" variant="outline">
        <Link href="/admin/login">
          <ShieldCheck className="size-4" />
          Admin
        </Link>
      </Button>
      <Button asChild>
        <Link href="/login">
          <BookOpen className="size-4" />
          Login
        </Link>
      </Button>
    </div>
  );
}
