import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";

import { siteConfig } from "@/config/site";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function SiteFooter() {
  const session = await getServerSession(authOptions);

  const footerLinks = [
    { href: "/courses", label: "Courses" },
    { href: "/blog", label: "Articles" },
    { href: "/verify", label: "Certificate Verification" },
    { href: "/donate", label: "Donate" },
    session?.user
      ? { href: "/post-login", label: "Dashboard" }
      : { href: "/login", label: "Login" },
  ];

  return (
    <footer className="mt-auto border-t border-white/70 bg-[#10201c] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <h2 className="text-lg font-semibold">{siteConfig.name}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/68">
            An online institute for Alimiyat courses, structured learning,
            progress tracking, and verified certificates.
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm text-white/72">
            <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
            Secure student access and certificate verification.
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
            Navigation
          </h3>
          <div className="mt-4 grid gap-2">
            {footerLinks.map((link) => (
              <Link
              className="text-sm text-white/68 transition-colors hover:text-white"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
            Contact
          </h3>
          <div className="mt-4 space-y-3 text-sm text-white/68">
            <p className="flex items-center gap-2">
              <Mail className="size-4 text-accent" aria-hidden="true" />
              {siteConfig.supportEmail}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              India
            </p>
            <p className="leading-6">Donations are not for zakat.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-white/52">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
