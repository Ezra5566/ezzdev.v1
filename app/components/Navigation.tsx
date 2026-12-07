"use client";

import { useState, useEffect } from "react";
import { Menu, X, Github, Instagram } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import SiteControls from "./SiteControls";
import { useI18n } from "./I18nProvider";
import type { MessageKey } from "../../lib/i18n";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useI18n();

  const isServicesSection =
    pathname.startsWith("/services") || pathname === "/services";

  const mainLinks: { label: MessageKey; href: string }[] = [
    { label: "nav.articles", href: "/" },
    { label: "nav.work", href: "/work" },
    { label: "nav.services", href: "/services" },
    { label: "nav.about", href: "/#about" },
  ];

  const serviceLinks: { label: MessageKey; href: string }[] = [
    { label: "nav.articles", href: "/" },
    { label: "nav.services", href: "/services" },
    { label: "nav.work", href: "/work" },
    { label: "nav.team", href: "/services#team" },
    { label: "nav.contact", href: "/services#contact" },
  ];

  const navLinks = isServicesSection ? serviceLinks : mainLinks;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-mono text-sm tracking-wider text-foreground hover:text-lime transition-colors"
          >
            &lt;EZRA.ODYN /&gt;
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === pathname ||
                (link.href === "/" && pathname === "/") ||
                (link.href === "/services" && pathname.startsWith("/services")) ||
                (link.href === "/work" && pathname.startsWith("/work"));

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`font-mono text-xs tracking-widest transition-colors relative group ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t(link.label)}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1px] bg-lime transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://github.com/Ezra5566"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="https://instagram.com/typical_ezy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Instagram size={18} />
            </a>
            <Link
              href="/services#contact"
              className="font-mono text-xs tracking-widest text-lime hover:text-lime-hover transition-colors flex items-center gap-1"
            >
              <span className="text-muted-foreground">(</span>
              <span>)</span>
              <span className="ml-1">=&gt;</span>
              <span className="ml-1">
                {isServicesSection ? t("nav.contact") : t("nav.getQuote")}
              </span>
            </Link>
            <SiteControls />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            className="lg:hidden text-foreground p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-background border-b border-border transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-mono text-lg tracking-widest text-foreground hover:text-lime transition-colors"
            >
              {t(link.label)}
            </Link>
          ))}
          <Link
            href="/services#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-mono text-sm tracking-widest text-lime hover:text-lime-hover transition-colors mt-4 pt-4 border-t border-border"
          >
            {t("nav.getQuote")}
          </Link>

          <div className="pt-4 border-t border-border">
            <SiteControls />
          </div>

          <div className="flex gap-4 pt-4 border-t border-border">
            <a
              href="https://github.com/Ezra5566"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://instagram.com/typical_ezy"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Instagram size={24} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
