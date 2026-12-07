import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";

import Navigation from "./Navigation";
import Footer from "./Footer";
import { STUDIO_EMAIL } from "../../lib/site";

/**
 * The studio's error screen: the same typographic language as the rest of the
 * site, but with the one job an error page has — tell the reader where they
 * are and give them a way out.
 */
export default function ErrorScreen({
  code,
  label,
  title,
  body,
  detail,
  status,
}: {
  code: "403" | "404";
  label: string;
  title: string;
  body: string;
  detail: string;
  status: string;
}) {
  const home = code === "404" ? "The page you asked for" : "This area";
  const words = title.split(" ");
  const lead = words.slice(0, -1).join(" ");
  const tail = words[words.length - 1];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      <Navigation />

      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pb-20 pt-32 lg:px-12">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <span className="font-mono text-[10px] tracking-[0.28em] text-lime">
                {`// ERR_${code} — ${label}`}
              </span>

              <div className="relative mt-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-4 top-2 hidden select-none font-mono text-[clamp(8rem,22vw,18rem)] font-bold leading-none tracking-tighter text-lime/10 lg:block"
                >
                  {code}
                </span>
                <h1 className="relative font-mono text-[clamp(2.6rem,8vw,6rem)] font-bold leading-[0.88] tracking-tight text-foreground">
                  {lead}
                  <br />
                  <span className="text-lime">{tail}</span>
                </h1>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-md text-sm font-light leading-relaxed text-foreground-soft lg:text-base">
                {body}
              </p>
              <p className="mt-4 max-w-md font-mono text-[10px] leading-relaxed tracking-widest text-muted-foreground">
                {detail}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/"
                  className="btn-lime flex items-center justify-center gap-2 text-center"
                >
                  <ArrowLeft size={14} /> BACK_TO_SITE( )
                </Link>
                <Link
                  href="/work"
                  className="flex items-center justify-center gap-2 border border-border px-5 py-3 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  SEE_THE_WORK <ArrowUpRight size={13} />
                </Link>
                <a
                  href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                    `${home} — ${code}`
                  )}`}
                  className="flex items-center justify-center gap-2 border border-border px-5 py-3 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <Mail size={13} /> REPORT_IT
                </a>
              </div>
            </div>
          </div>

          {/* Status ledger */}
          <div className="mt-16 grid grid-cols-1 gap-px border border-border bg-border font-mono text-[10px] tracking-widest sm:grid-cols-3">
            {[
              { key: "STATUS", value: status },
              { key: "ROUTE", value: code === "404" ? "UNRESOLVED" : "RESTRICTED" },
              { key: "NEXT", value: "RETURN_TO_KNOWN_GROUND" },
            ].map((entry) => (
              <div
                key={entry.key}
                className="flex items-baseline justify-between gap-4 bg-background px-4 py-3"
              >
                <span className="text-muted-foreground">{entry.key}</span>
                <span className={entry.key === "STATUS" ? "text-lime" : "text-foreground"}>
                  {entry.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[10px] tracking-widest text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-lime">
              INDEX
            </Link>
            <Link href="/work" className="transition-colors hover:text-lime">
              WORK
            </Link>
            <Link href="/services" className="transition-colors hover:text-lime">
              SERVICES
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-lime">
              PRIVACY
            </Link>
            <Link href="/terms" className="transition-colors hover:text-lime">
              TERMS
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
