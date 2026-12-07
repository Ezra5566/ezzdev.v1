"use client";

import { Github, Instagram, Rss, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useI18n } from "./I18nProvider";
import type { MessageKey } from "../../lib/i18n";
import { PERSONAL_EMAIL, STUDIO_EMAIL } from "../../lib/site";

interface FooterLink {
  label: MessageKey;
  href: string;
  external?: boolean;
}

interface FooterSection {
  title: MessageKey;
  links: FooterLink[];
}

export default function Footer() {
  const { t } = useI18n();

  const footerSections: FooterSection[] = [
    {
      title: "footer.publication",
      links: [
        { label: "footer.articles", href: "/" },
        { label: "footer.categories", href: "/#articles" },
        { label: "footer.about", href: "/#about" },
      ],
    },
    {
      title: "footer.servicesTitle",
      links: [
        { label: "footer.webDev", href: "/services/web-development" },
        { label: "footer.marketing", href: "/services/digital-marketing" },
        { label: "footer.design", href: "/services/logo-branding" },
        { label: "footer.video", href: "/services/video-editing" },
        { label: "footer.ai", href: "/services/ai-integration" },
      ],
    },
    {
      title: "footer.company",
      links: [
        { label: "footer.services", href: "/services" },
        { label: "work.footer", href: "/work" },
        { label: "footer.team", href: "/services#team" },
        { label: "footer.quote", href: "/services#quote" },
        { label: "footer.contact", href: "/services#contact" },
      ],
    },
    {
      title: "footer.connect",
      links: [
        { label: "footer.github", href: "https://github.com/Ezra5566", external: true },
        {
          label: "footer.instagram",
          href: "https://instagram.com/typical_ezy",
          external: true,
        },
        { label: "footer.rss", href: "/rss.xml" },
      ],
    },
  ];

  const legalLinks: { label: MessageKey; href: string }[] = [
    { label: "footer.terms", href: "/terms" },
    { label: "footer.privacy", href: "/privacy" },
  ];

  return (
    <footer className="py-16 px-6 lg:px-12 border-t border-border">
      <div className="max-w-[1400px] mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-4">
                {t(section.title)}
              </span>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-muted-foreground hover:text-lime transition-colors"
                      >
                        {t(link.label)}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="font-mono text-xs text-muted-foreground hover:text-lime transition-colors"
                      >
                        {t(link.label)}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-wrap items-center gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors tracking-widest"
                >
                  {t(link.label)}
                </Link>
              ))}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="font-mono text-[10px] text-muted-foreground hover:text-lime transition-colors tracking-widest"
              >
                {STUDIO_EMAIL}
              </a>
              <a
                href={`mailto:${PERSONAL_EMAIL}`}
                className="font-mono text-[10px] text-muted-foreground hover:text-lime transition-colors tracking-widest"
              >
                {PERSONAL_EMAIL}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-start md:justify-end gap-6">
              <div className="flex gap-4">
                <a
                  href="https://github.com/Ezra5566"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-muted-foreground hover:text-lime transition-colors tracking-widest flex items-center gap-1"
                >
                  <Github size={12} />
                  GITHUB
                </a>
                <a
                  href="https://instagram.com/typical_ezy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-muted-foreground hover:text-lime transition-colors tracking-widest flex items-center gap-1"
                >
                  <Instagram size={12} />
                  INSTAGRAM
                </a>
                <a
                  href="/rss.xml"
                  className="font-mono text-[10px] text-muted-foreground hover:text-lime transition-colors tracking-widest flex items-center gap-1"
                >
                  <Rss size={12} />
                  {t("footer.rssShort")}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="grid grid-cols-3 gap-0.5">
              <div className="w-2 h-2 bg-lime" />
              <div className="w-2 h-2 bg-lime" />
              <div className="w-2 h-2 bg-transparent" />
              <div className="w-2 h-2 bg-lime" />
              <div className="w-2 h-2 bg-lime" />
              <div className="w-2 h-2 bg-lime" />
              <div className="w-2 h-2 bg-transparent" />
              <div className="w-2 h-2 bg-lime" />
              <div className="w-2 h-2 bg-lime" />
            </div>
            <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
              {t("footer.rights")}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/254705156757?text=Hello%2C%20I%20found%20your%20website%20and%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] text-whatsapp hover:text-whatsapp-strong transition-colors tracking-widest flex items-center gap-1"
            >
              <MessageCircle size={12} />
              {t("footer.whatsapp")}
            </a>
            <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
              {t("footer.built")}
            </span>
          </div>
        </div>

        {/* Pixel Decorations */}
        <div className="relative mt-8 h-8 overflow-hidden">
          <div className="absolute bottom-0 left-0 flex gap-1">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-lime"
                style={{ opacity: i % 2 === 0 ? 0.6 : 0.3 }}
              />
            ))}
          </div>
          <div className="absolute bottom-0 left-1/3 flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-lime"
                style={{ opacity: i % 2 === 0 ? 0.6 : 0.3 }}
              />
            ))}
          </div>
          <div className="absolute bottom-0 right-0 flex gap-1">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-lime"
                style={{ opacity: i % 2 === 0 ? 0.6 : 0.3 }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
