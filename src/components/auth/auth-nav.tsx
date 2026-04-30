"use client";

import Link from "next/link";
import { BookOpen, Loader2, LogOut, ShieldCheck } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { getRoleHome } from "@/lib/roles";

export function AuthNav() {
  const { data: session, status } = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (status === "loading") {
    return <div className="h-11 w-32 rounded-md bg-muted" />;
  }

  if (session?.user) {
    const dashboardHref = getRoleHome(session.user.role);

    return (
      <div className="flex shrink-0 items-center gap-2">
        <Button asChild className="hidden sm:inline-flex" variant="outline">
          <Link href={dashboardHref}>
            {session.user.name ?? session.user.email ?? "Profile"}
          </Link>
        </Button>
        <Button
          disabled={isSigningOut}
          onClick={() => {
            if (isSigningOut) {
              return;
            }

            setIsSigningOut(true);
            void signOut({ callbackUrl: "/login" });
          }}
          type="button"
          variant="outline"
        >
          {isSigningOut ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <LogOut className="size-4" />
          )}
          {isSigningOut ? "Logging out..." : "Logout"}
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
