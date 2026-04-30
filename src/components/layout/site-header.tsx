import Link from "next/link";
import { GraduationCap } from "lucide-react";

import { AuthNav } from "@/components/auth/auth-nav";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { siteConfig } from "@/config/site";

const navItems = [
  { href: "/courses", label: "Courses" },
  { href: "/blog", label: "Articles" },
  { href: "/donate", label: "Donate" },
  { href: "/teacher/login", label: "Teachers" },
  { href: "/verify/sample-certificate", label: "Verify" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-[#fffaf2]/82 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#10201c]/86">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-6">
        <Link className="flex min-w-0 items-center gap-3" href="/">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-[0_12px_28px_rgb(17_98_79/0.24)]">
            <GraduationCap className="size-5" aria-hidden="true" />
          </span>
          <span className="truncate text-base font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/80 hover:text-foreground dark:hover:bg-white/10"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <AuthNav />
        </div>
      </div>
    </header>
  );
}
