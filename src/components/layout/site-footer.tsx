import Link from "next/link";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";

import { siteConfig } from "@/config/site";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const socialLinks = [
  { href: siteConfig.social.whatsappChannel, label: "WhatsApp Channel", icon: MessageCircle },
  { href: siteConfig.social.whatsappGroup, label: "WhatsApp Group", icon: MessageCircle },
  { href: siteConfig.social.instagram, label: "Instagram", icon: ExternalLink },
  { href: siteConfig.social.facebook, label: "Facebook", icon: ExternalLink },
  { href: siteConfig.social.youtube, label: "YouTube", icon: ExternalLink },
];

export async function SiteFooter() {
  const session = await getServerSession(authOptions);

  const footerLinks = [
    { href: "/courses", label: "Courses" },
    { href: "/about", label: "About" },
    { href: "/teachers", label: "Teachers" },
    { href: "/blog", label: "Articles" },
    { href: "/verify", label: "Certificate Verification" },
    { href: "/donate", label: "Donate" },
    session?.user
      ? { href: "/post-login", label: "Dashboard" }
      : { href: "/login", label: "Login" },
  ];

  return (
    <footer className="mt-auto border-t border-white/70 bg-[#10201c] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1.5fr_1fr_1.1fr_1.1fr]">
        <div>
          <h2 className="text-lg font-semibold">{siteConfig.name}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/68">
            An online Islamic learning platform for Muslim girls and children,
            built on the Qur&apos;an and Sunnah upon the understanding of the
            Salaf-us-Saliheen.
          </p>
          <div className="mt-5 flex items-center gap-2 text-sm text-white/72">
            <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
            Safe online classes and verified certificates.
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
            <a
              className="flex items-center gap-2 transition-colors hover:text-white"
              href={`mailto:${siteConfig.email}`}
            >
              <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="break-all">{siteConfig.email}</span>
            </a>
            <a
              className="flex items-center gap-2 transition-colors hover:text-white"
              href={`tel:${siteConfig.phoneE164}`}
            >
              <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
              {siteConfig.location}
            </p>
            <p className="leading-6">Donations are not for zakat.</p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
            Connect
          </h3>
          <div className="mt-4 grid gap-2 text-sm">
            {socialLinks.map((social) => (
              <a
                className="flex items-center gap-2 text-white/68 transition-colors hover:text-white"
                href={social.href}
                key={social.label}
                rel="noopener noreferrer"
                target="_blank"
              >
                <social.icon className="size-4 shrink-0 text-accent" aria-hidden="true" />
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-white/52">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
