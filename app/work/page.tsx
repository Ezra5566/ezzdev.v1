"use client";

import {
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import ProjectCover from "../components/ProjectCover";
import { useI18n } from "../components/I18nProvider";
import type { MessageKey } from "../../lib/i18n";
import { lab, projects, sectors, type WorkProject } from "../../lib/work";

const capabilities = [
  {
    title: "PRODUCTION ENGINEERING",
    body: "Systems that stay up after launch: typed front ends, relational data, authenticated surfaces and deployment pipelines that can be reasoned about.",
    points: ["Next.js & TypeScript", "PostgreSQL & APIs", "Auth & role scoping", "Incident response"],
  },
  {
    title: "COMMERCE SYSTEMS",
    body: "Storefronts where the business owns the catalogue, the payments and the infrastructure — with SEO and media handled structurally.",
    points: ["Catalogue & inventory", "Paystack / payments", "Headless CMS", "Technical SEO"],
  },
  {
    title: "INTERFACE & CONTENT",
    body: "The part clients actually judge: hierarchy, motion, localisation and editorial systems that make dense information feel calm.",
    points: ["Design systems", "Motion & interaction", "i18n & theming", "Publishing pipelines"],
  },
];

const ticker = [
  "PRODUCT DESIGN",
  "FULL-STACK ENGINEERING",
  "COMMERCE",
  "DATA MODELLING",
  "DESIGN SYSTEMS",
  "TECHNICAL SEO",
  "NATIVE MACOS",
  "PUBLISHING",
];

export default function WorkPage() {
  const { t } = useI18n();
  const [sector, setSector] = useState<(typeof sectors)[number]>("All");
  const [active, setActive] = useState<WorkProject | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () =>
      sector === "All"
        ? projects
        : projects.filter((project) => project.sector === sector),
    [sector]
  );

  /** Keep the hover plate beside the pointer, clamped inside the viewport. */
  const positionPreview = (event: ReactPointerEvent) => {
    const node = previewRef.current;
    if (!node) return;
    const width = 380;
    const height = 300;
    const x = Math.min(event.clientX + 28, window.innerWidth - width - 24);
    const y = Math.min(
      Math.max(event.clientY - height / 2, 96),
      window.innerHeight - height - 24
    );
    node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <CustomCursor />
      <Navigation />

      <div className="relative z-10">
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="pt-32 lg:pt-40 pb-14 lg:pb-16 px-6 lg:px-12 border-b border-border">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
              <div className="lg:col-span-8">
                <span className="font-mono text-xs text-muted-foreground tracking-widest">
                  {t("work.label")}
                </span>
                <h1
                  data-reveal
                  className="mt-6 font-mono font-bold tracking-tight leading-[0.86] text-[clamp(2.9rem,9vw,7.5rem)]"
                >
                  <span className="block text-foreground">PROOF,</span>
                  <span className="block text-lime">NOT PROMISES.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-end gap-8">
                <p
                  data-reveal
                  style={{ "--reveal-delay": "120ms" } as CSSProperties}
                  className="max-w-sm text-sm text-muted-foreground font-light leading-relaxed"
                >
                  Five products built end to end — a publication, two commerce
                  platforms, an institution system and a personal site. Each one
                  opens into the brief, the constraints, the decisions and what
                  actually shipped.
                </p>

                <dl className="grid grid-cols-3 gap-px border border-border bg-border font-mono">
                  {[
                    { key: "PROJECTS", value: "05" },
                    { key: "LIVE", value: "03" },
                    { key: "ACCESS", value: "PRIVATE/01" },
                  ].map((stat) => (
                    <div key={stat.key} className="bg-background px-3 py-4">
                      <dt className="text-[9px] tracking-[0.18em] text-muted-foreground">
                        {stat.key}
                      </dt>
                      <dd className="mt-2 text-lg text-foreground">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ── Capability ticker ────────────────────────────── */}
        <div className="relative overflow-hidden border-b border-border bg-card py-3">
          <div className="work-marquee">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {ticker.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center gap-6 px-6 font-mono text-[10px] tracking-[0.22em] text-muted-foreground"
                  >
                    {item}
                    <span className="h-1 w-1 bg-lime" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Index ────────────────────────────────────────── */}
        <section
          className="py-16 lg:py-24 px-6 lg:px-12"
          onPointerMove={positionPreview}
          onPointerLeave={() => setActive(null)}
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
              <div>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {"// "}{String(filtered.length).padStart(2, "0")} PROJECTS
                </span>
                <h2 className="mt-3 font-mono text-2xl lg:text-3xl text-foreground">
                  WORK_INDEX<span className="text-lime">.LOG</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter work">
                {sectors.map((option) => {
                  const activeFilter = sector === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSector(option)}
                      aria-pressed={activeFilter}
                      className={`font-mono text-[10px] tracking-widest px-4 py-2 border transition-all duration-300 ${
                        activeFilter
                          ? "border-lime bg-lime/10 text-lime"
                          : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
                      }`}
                    >
                      {option.toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-b border-border">
              {filtered.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  onPointerEnter={(event) => {
                    setActive(project);
                    positionPreview(event);
                  }}
                  onFocus={() => setActive(project)}
                  className="group grid grid-cols-12 items-center gap-x-4 gap-y-5 border-t border-border py-6 lg:py-9 outline-none focus-visible:bg-muted/40"
                >
                  <span className="col-span-2 lg:col-span-1 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors group-hover:text-lime">
                    {project.index}
                  </span>

                  <div className="col-span-10 lg:col-span-4">
                    <h3 className="font-mono text-xl lg:text-2xl tracking-tight text-foreground transition-colors group-hover:text-lime">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs font-light text-muted-foreground">
                      {t(`work.tagline.${project.slug}` as MessageKey)}
                    </p>
                  </div>

                  <div className="col-span-12 lg:hidden">
                    <div className="relative aspect-[16/10] overflow-hidden border border-border">
                      <ProjectCover project={project} still />
                    </div>
                  </div>

                  <span className="hidden lg:block lg:col-span-2 font-mono text-[10px] tracking-widest text-muted-foreground">
                    {project.type.toUpperCase()}
                  </span>
                  <span className="hidden lg:block lg:col-span-2 font-mono text-[10px] text-muted-foreground">
                    {project.year}
                  </span>
                  <span className="hidden lg:flex lg:col-span-2 items-center gap-2 font-mono text-[9px] tracking-widest text-muted-foreground">
                    <span
                      className={`h-1.5 w-1.5 ${
                        project.status === "LIVE"
                          ? "bg-lime"
                          : project.status === "IN BUILD"
                            ? "bg-amber-400"
                            : "bg-muted-foreground"
                      }`}
                    />
                    {project.status}
                  </span>

                  <span className="hidden lg:flex lg:col-span-1 justify-end">
                    <span className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-lime-foreground">
                      <ArrowUpRight size={14} />
                    </span>
                  </span>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="py-16 text-center font-mono text-xs tracking-widest text-muted-foreground">
                NO_PROJECTS_IN_THIS_SECTOR( )
              </p>
            )}
          </div>
        </section>

        {/* ── Capabilities ─────────────────────────────────── */}
        <section className="py-20 lg:py-24 px-6 lg:px-12 border-t border-border">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {"// CAPABILITIES"}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  <span className="text-lime">WHAT_THE_WORK</span>
                  <span className="text-foreground">_PROVES( )</span>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border">
              {capabilities.map((capability, index) => (
                <div
                  key={capability.title}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
                  className="group relative bg-background p-7 lg:p-8 transition-colors duration-300 hover:bg-card"
                >
                  <div className="flex items-center justify-between font-mono text-[9px] tracking-widest text-muted-foreground">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Plus
                      size={12}
                      className="text-muted-foreground transition-transform duration-300 group-hover:rotate-90 group-hover:text-lime"
                    />
                  </div>
                  <h3 className="mt-5 font-mono text-sm tracking-widest text-foreground">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-xs font-light leading-relaxed text-muted-foreground">
                    {capability.body}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {capability.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-[11px] text-foreground-soft"
                      >
                        <span className="h-px w-3 bg-lime" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Lab ──────────────────────────────────────────── */}
        <section className="py-20 lg:py-24 px-6 lg:px-12 border-t border-border">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {"// THE_LAB"}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  <span className="text-lime">SHIPPED</span>
                  <span> AND STILL PLAYING.</span>
                </h2>
                <p className="mt-3 max-w-xl text-sm text-muted-foreground font-light">
                  Not everything is a client project. Some work exists to answer a
                  question — and ends up as a tool.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lab.map((item) => {
                const shell =
                  "group relative overflow-hidden border border-border bg-card";
                const card = (
                  <>
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                      <img
                        src={item.poster}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                        <div>
                          <span className="font-mono text-[9px] tracking-[0.22em] text-white/60">
                            {item.kind}
                          </span>
                          <h3 className="mt-1 font-mono text-xl text-white">
                            {item.name}
                          </h3>
                        </div>
                        <span className="flex h-8 w-8 items-center justify-center border border-white/25 text-white transition-transform duration-300 group-hover:-translate-y-1">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-light leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-lime">
                        {item.cta}
                      </span>
                    </div>
                  </>
                );

                return item.href ? (
                  <Link key={item.name} href={item.href} className={shell}>
                    {card}
                  </Link>
                ) : (
                  <div key={item.name} className={shell}>
                    {card}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Clients ──────────────────────────────────────── */}
        <section className="py-20 lg:py-24 px-6 lg:px-12 border-t border-border">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {t("work.clients")}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  <span className="text-lime">IN_THEIR_WORDS</span>
                  <span className="text-foreground">( )</span>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px border border-border bg-border">
              {projects
                .filter((project) => project.testimonial)
                .map((project) => (
                  <figure
                    key={project.slug}
                    className="flex flex-col justify-between gap-8 bg-background p-7"
                  >
                    <blockquote className="text-sm font-light leading-relaxed text-foreground">
                      &ldquo;{project.testimonial?.quote}&rdquo;
                    </blockquote>
                    <figcaption>
                      <div className="font-mono text-[10px] tracking-widest text-foreground">
                        {project.testimonial?.name}
                      </div>
                      <div className="mt-1 font-mono text-[9px] tracking-widest text-muted-foreground">
                        {project.testimonial?.role}
                      </div>
                      {project.testimonial?.note && (
                        <div className="mt-1 font-mono text-[9px] tracking-widest text-muted-foreground/70">
                          {project.testimonial.note}
                        </div>
                      )}
                      <Link
                        href={`/work/${project.slug}`}
                        className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] tracking-widest text-lime"
                      >
                        {project.name.toUpperCase()} <ArrowRight size={10} />
                      </Link>
                    </figcaption>
                  </figure>
                ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="py-24 px-6 lg:px-12 border-t border-border">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                {"// NEXT"}
              </span>
              <h2 className="mt-4 font-mono text-3xl md:text-5xl font-bold tracking-tight leading-[0.95] text-foreground">
                HAVE SOMETHING
                <br />
                <span className="text-lime">THAT NEEDS TO WORK?</span>
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href="https://wa.me/254705156757?text=Hello%2C%20I%20saw%20the%20work%20on%20your%20site%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime flex items-center justify-center gap-2 text-center"
              >
                START_A_PROJECT( )
              </a>
              <Link
                href="/services"
                className="flex items-center justify-center gap-2 border border-border px-6 py-3 font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                EXPLORE_SERVICES( ) <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>

      {/* Cursor-following preview, desktop only */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-[380px] lg:block ${
          active ? "opacity-100" : "opacity-0"
        } transition-opacity duration-200`}
      >
        {active && (
          <div className="border border-border bg-card shadow-2xl">
            <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
              <ProjectCover project={active} still showStatus={false} />
              <span className="absolute left-3 top-3 border border-white/20 bg-black/50 px-2 py-1 font-mono text-[9px] tracking-widest text-white backdrop-blur-sm">
                {active.index} / {active.year}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="font-mono text-[10px] tracking-widest text-foreground">
                {active.name}
              </span>
              <span className="font-mono text-[9px] tracking-widest text-lime">
                {t("work.viewCase")}
              </span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
