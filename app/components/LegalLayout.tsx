import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

import Navigation from "./Navigation";
import Footer from "./Footer";
import { PERSONAL_EMAIL, STUDIO_EMAIL } from "../../lib/site";

export type LegalSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

/**
 * Shared shell for the legal documents: same chrome as the rest of the site,
 * but a single measured column so the text is the only thing asking for
 * attention.
 */
export default function LegalLayout({
  label,
  title,
  intro,
  updated,
  sections,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  children?: React.ReactNode;
}) {
  return (
    <main className="relative min-h-screen bg-background overflow-x-clip">
      <Navigation />

      <div className="relative z-10 pt-28 lg:pt-36">
        <header className="px-6 lg:px-12 border-b border-border">
          <div className="mx-auto max-w-[900px] pb-12 lg:pb-16">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:text-lime"
            >
              <ArrowLeft
                size={12}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
              BACK_TO_SITE( )
            </Link>

            <span className="mt-10 block font-mono text-[10px] tracking-widest text-lime">
              {label}
            </span>
            <h1 className="mt-4 font-mono text-[clamp(2.2rem,7vw,4.5rem)] font-bold leading-[0.9] tracking-tight text-foreground">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-sm lg:text-base font-light leading-relaxed text-foreground-soft">
              {intro}
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-widest text-muted-foreground">
              LAST_UPDATED: {updated}
            </p>
          </div>
        </header>

        <div className="px-6 lg:px-12">
          <div className="mx-auto max-w-[900px] py-12 lg:py-16">
            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={`s${index + 1}`}
                className="border-t border-border py-8 first:border-t-0 first:pt-0"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-mono text-sm tracking-widest text-foreground">
                    {section.heading.toUpperCase()}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 pl-0 sm:pl-10">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm font-light leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm font-light leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2 h-px w-3 shrink-0 bg-lime" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            {children}

            <div className="mt-12 border border-border bg-card p-6">
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                QUESTIONS( )
              </span>
              <p className="mt-3 text-sm font-light leading-relaxed text-muted-foreground">
                Write to the studio and a person will answer — not a form robot.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:gap-6">
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-lime transition-opacity hover:opacity-70"
                >
                  <Mail size={13} /> {STUDIO_EMAIL}
                </a>
                <a
                  href={`mailto:${PERSONAL_EMAIL}`}
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail size={13} /> {PERSONAL_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
}
