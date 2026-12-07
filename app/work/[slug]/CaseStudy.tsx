"use client";

import { type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import CustomCursor from "../../components/CustomCursor";
import WorkMedia from "../../components/WorkMedia";
import ProjectCover from "../../components/ProjectCover";
import { useI18n } from "../../components/I18nProvider";
import type { MessageKey } from "../../../lib/i18n";
import type { WorkProject } from "../../../lib/work";

const statusDot = (status: WorkProject["status"]) =>
  status === "LIVE"
    ? "bg-lime"
    : status === "IN BUILD"
      ? "bg-amber-400"
      : "bg-muted-foreground";

const WHATSAPP = "254705156757";

export default function CaseStudy({
  project,
  nextProject,
}: {
  project: WorkProject;
  nextProject: WorkProject;
}) {
  const { t, locale } = useI18n();

  const tagline = t(`work.tagline.${project.slug}` as MessageKey);
  const nextTagline = t(`work.tagline.${nextProject.slug}` as MessageKey);

  const similarHref = `/services?ref=${project.slug}&service=${encodeURIComponent(
    project.enquiry.service
  )}&complexity=${encodeURIComponent(project.enquiry.complexity)}#quote`;

  const whatsappHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hello, I read the ${project.name} case study on your site and would like to discuss something similar. Service: ${project.enquiry.service}, complexity: ${project.enquiry.complexity}.`
  )}`;

  const anchors = [
    { id: "brief", label: t("work.case.brief") },
    { id: "build", label: t("work.case.build") },
    { id: "features", label: t("work.case.features") },
    { id: "stack", label: t("work.case.stack") },
    { id: "outcome", label: t("work.case.outcome") },
    ...(project.testimonial
      ? [{ id: "client", label: t("work.case.client") }]
      : []),
    ...(project.gallery.length > 0
      ? [{ id: "gallery", label: t("work.case.evidence") }]
      : []),
    ...(project.subProject
      ? [{ id: "inside-the-build", label: project.subProject.title.toUpperCase() }]
      : []),
  ];

  return (
    <main
      className="relative min-h-screen bg-background overflow-x-clip"
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <CustomCursor />
      <Navigation />

      <div className="relative z-10">
        {/* ── Header ───────────────────────────────────────── */}
        <header className="px-6 lg:px-12 pt-28 lg:pt-36 border-b border-border">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/work"
                className="group flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:text-lime"
              >
                <ArrowLeft
                  size={12}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                {t("work.backToWork")}
              </Link>
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                {project.index} / 05
              </span>
            </div>

            <div className="mt-10 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-widest text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 ${statusDot(project.status)}`} />
                    {project.status}
                  </span>
                  <span className="text-border">|</span>
                  <span>{project.type.toUpperCase()}</span>
                  <span className="text-border">|</span>
                  <span>{project.year}</span>
                </div>

                <h1 className="mt-5 font-mono font-bold tracking-tight leading-[0.88] text-[clamp(2.6rem,8vw,6.5rem)] text-foreground">
                  {project.name}
                </h1>

                <p className="mt-6 max-w-2xl text-base lg:text-lg font-light leading-relaxed text-foreground-soft">
                  {tagline}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-col justify-end gap-3">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lime flex items-center justify-center gap-2 text-center"
                  >
                    {t("work.visit")}
                    <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span className="flex items-center justify-center gap-2 border border-border px-4 py-3 text-center font-mono text-[10px] tracking-widest text-muted-foreground">
                    {project.statusNote}
                  </span>
                )}
                <Link
                  href={similarHref}
                  className="flex items-center justify-center gap-2 border border-border px-4 py-3 text-center font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {t("work.case.startSimilar")}
                </Link>
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px border border-border bg-border">
              {project.meta.map((entry) => (
                <div key={entry.label} className="bg-background p-5">
                  <dt className="font-mono text-[9px] tracking-[0.18em] text-muted-foreground">
                    {entry.label}
                  </dt>
                  <dd className="mt-2 text-xs font-light leading-relaxed text-foreground">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="h-10 lg:h-14" />
          </div>
        </header>

        {/* ── Cover ────────────────────────────────────────── */}
        <section className="px-6 lg:px-12 py-8 lg:py-10">
          <div className="max-w-[1400px] mx-auto">
            <figure>
              <div className="flex flex-wrap items-center justify-between gap-3 border border-b-0 border-border bg-[#0b0b0b] px-4 py-2.5 font-mono text-[9px] tracking-[0.22em] text-white/45">
                <span>{project.plate.metaLeft}</span>
                <span style={{ color: project.accent }}>
                  {project.plate.kicker}
                </span>
                <span>{project.plate.metaRight}</span>
              </div>
              <div className="relative aspect-[16/10] lg:aspect-[16/8] overflow-hidden border border-border bg-black">
                <ProjectCover
                  project={project}
                  showStatus={false}
                  large
                  eager
                  className="absolute inset-0"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-3 font-mono text-[10px] tracking-widest text-muted-foreground">
                <span className="max-w-2xl leading-relaxed">
                  {project.cover?.caption ?? `${project.name} — ${project.type}.`}
                </span>
                <span className="shrink-0">
                  FIG. 01 / 0{project.gallery.length + 1}
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Section nav ──────────────────────────────────── */}
        <nav
          aria-label={t("work.case.sections")}
          className="sticky top-16 lg:top-20 z-30 border-y border-border bg-background/90 backdrop-blur-md"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center gap-6 overflow-x-auto py-3">
            {anchors.map((anchor, index) => (
              <a
                key={anchor.id}
                href={`#${anchor.id}`}
                className="group flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:text-lime"
              >
                <span className="text-[9px] text-border transition-colors group-hover:text-lime/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {anchor.label}
              </a>
            ))}
            <span className="ml-auto hidden shrink-0 font-mono text-[10px] tracking-widest text-muted-foreground md:block">
              {project.name.toUpperCase()}
            </span>
          </div>
        </nav>

        {/* ── Brief ────────────────────────────────────────── */}
        <section
          id="brief"
          className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border"
        >
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <span className="font-mono text-[10px] tracking-widest text-project">
                {`// 01 — ${t("work.case.brief")}`}
              </span>
              <div className="work-rule mt-6 hidden h-px w-12 lg:block" />
            </div>

            <div className="lg:col-span-8 lg:col-start-5">
              {locale !== "en" && (
                <p className="mb-6 inline-flex items-center gap-2 border border-border px-3 py-2 font-mono text-[10px] tracking-widest text-muted-foreground">
                  <span className="h-1 w-1 bg-project" aria-hidden="true" />
                  {t("work.case.authored")}
                </p>
              )}

              <p
                data-reveal
                className="text-lg lg:text-2xl font-light leading-[1.55] text-foreground"
              >
                {project.brief}
              </p>

              <div className="mt-10 lg:mt-12">
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {`// ${t("work.case.constraints")}`}
                </span>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.constraints.map((constraint, index) => (
                    <li
                      key={constraint}
                      data-reveal
                      style={
                        { "--reveal-delay": `${index * 60}ms` } as CSSProperties
                      }
                      className="flex gap-3 border border-border p-4 transition-colors hover:border-project"
                    >
                      <span className="font-mono text-[10px] text-project">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-light leading-relaxed text-foreground-soft">
                        {constraint}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Build ────────────────────────────────────────── */}
        <section
          id="build"
          className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] tracking-widest text-project">
                  {`// 02 — ${t("work.case.build")}`}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  {t("work.case.buildTitle")}
                  <span className="text-project">.</span>
                </h2>
              </div>
            </div>

            <div className="border-t border-border">
              {project.approach.map((step, index) => (
                <div
                  key={step.title}
                  data-reveal
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 border-b border-border py-8 transition-colors hover:bg-card/40"
                >
                  <span className="lg:col-span-1 font-mono text-[10px] tracking-widest text-project">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="lg:col-span-3 font-mono text-sm tracking-widest text-foreground">
                    {step.title.toUpperCase()}
                  </h3>
                  <p className="lg:col-span-8 text-sm font-light leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ─────────────────────────────────────── */}
        <section
          id="features"
          className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] tracking-widest text-project">
                  {`// 03 — ${t("work.case.features")}`}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  {t("work.case.featuresTitle")}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px border border-border bg-border">
              {project.features.map((feature, index) => (
                <div
                  key={feature.title}
                  data-reveal
                  style={{ "--reveal-delay": `${(index % 4) * 60}ms` } as CSSProperties}
                  className="group bg-background p-5 transition-colors duration-300 hover:bg-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] tracking-widest text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Check
                      size={12}
                      className="text-project opacity-40 transition-opacity group-hover:opacity-100"
                    />
                  </div>
                  <h3 className="mt-4 font-mono text-xs tracking-widest text-foreground">
                    {feature.title.toUpperCase()}
                  </h3>
                  <p className="mt-2 text-[11px] font-light leading-relaxed text-muted-foreground">
                    {feature.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stack ────────────────────────────────────────── */}
        <section
          id="stack"
          className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border"
        >
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <span className="font-mono text-[10px] tracking-widest text-project">
                {`// 04 — ${t("work.case.stack")}`}
              </span>
            </div>

            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                {project.stack.map((group) => (
                  <div key={group.group}>
                    <h3 className="font-mono text-[10px] tracking-widest text-muted-foreground">
                      {group.group.toUpperCase()}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="border border-border px-2.5 py-1.5 font-mono text-[10px] text-foreground-soft transition-colors hover:border-project"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Outcomes ─────────────────────────────────────── */}
        <section
          id="outcome"
          className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] tracking-widest text-project">
                  {`// 05 — ${t("work.case.outcome")}`}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  {t("work.case.outcomeTitle")}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px border border-border bg-border">
              {project.outcomes.map((outcome) => (
                <div key={outcome.label} className="bg-background p-6 lg:p-8">
                  <div className="font-mono text-3xl lg:text-5xl font-bold tracking-tight text-project">
                    {outcome.value}
                  </div>
                  <div className="mt-3 font-mono text-[10px] tracking-widest text-foreground">
                    {outcome.label.toUpperCase()}
                  </div>
                  {outcome.note && (
                    <p className="mt-2 text-[11px] font-light leading-relaxed text-muted-foreground">
                      {outcome.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Testimonial ──────────────────────────────────── */}
        {project.testimonial && (
          <section
            id="client"
            className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border"
          >
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-3">
                <span className="font-mono text-[10px] tracking-widest text-project">
                  {`// 06 — ${t("work.case.client")}`}
                </span>
              </div>

              <div className="lg:col-span-9">
                <h2 className="font-mono text-[10px] tracking-widest text-muted-foreground">
                  {t("work.case.clientTitle")}
                </h2>
                <blockquote className="mt-6 border-l-2 border-project pl-6 lg:pl-10">
                  <p className="text-lg lg:text-3xl font-light leading-[1.4] text-foreground">
                    &ldquo;{project.testimonial.quote}&rdquo;
                  </p>
                  <footer className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-mono text-xs tracking-widest text-foreground">
                      {project.testimonial.name}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                      {project.testimonial.role}
                    </span>
                    {project.testimonial.note && (
                      <span className="font-mono text-[9px] tracking-widest text-muted-foreground/70">
                        {project.testimonial.note}
                      </span>
                    )}
                  </footer>
                </blockquote>
                <Link
                  href={similarHref}
                  className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-project transition-opacity hover:opacity-70"
                >
                  {t("work.case.startSimilar")} <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* ── Gallery ──────────────────────────────────────── */}
        {project.gallery.length > 0 && (
          <section
            id="gallery"
            className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border"
          >
            <div className="max-w-[1400px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                <div className="lg:col-span-3">
                  <span className="font-mono text-[10px] tracking-widest text-project">
                    {`// 07 — ${t("work.case.evidence")}`}
                  </span>
                </div>
                <div className="lg:col-span-9">
                  <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                    {t("work.case.evidenceTitle")}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                {project.gallery.map((media, index) => (
                  <figure
                    key={media.src}
                    data-reveal
                    className={index % 3 === 0 ? "md:col-span-2" : undefined}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border border-border bg-card">
                      <WorkMedia
                        media={media}
                        mediaClassName="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 flex items-start justify-between gap-3 font-mono text-[10px] tracking-widest text-muted-foreground">
                      <span className="leading-relaxed">{media.caption}</span>
                      <span className="shrink-0">
                        FIG. {String(index + 2).padStart(2, "0")}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Sub-project ──────────────────────────────────── */}
        {project.subProject && (
          <section
            id="inside-the-build"
            className="scroll-mt-32 px-6 lg:px-12 py-16 lg:py-24 border-b border-border bg-[#08080a] text-white"
          >
            <div className="max-w-[1400px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[10px] tracking-widest text-white/40">
                    {"// "}
                    {t("work.case.inside")}
                  </span>
                  <h2 className="mt-4 font-mono text-3xl md:text-4xl font-bold tracking-tight leading-[0.95] text-white">
                    A case study
                    <br />
                    <span className="text-project">
                      {t("work.case.insideTitle")}
                    </span>
                  </h2>
                  <h3 className="mt-6 font-mono text-sm tracking-widest text-white/80">
                    {project.subProject.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-white/55">
                    {project.subProject.body}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {project.subProject.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-[11px] font-light leading-relaxed text-white/65"
                      >
                        <span className="mt-0.5 font-mono text-[10px] text-project">
                          +
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.subProject.media.map((media, index) => (
                    <figure
                      key={media.src}
                      className={index === 0 ? "sm:col-span-2" : undefined}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-black">
                        <WorkMedia
                          media={media}
                          mediaClassName="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="mt-1.5 font-mono text-[9px] tracking-widest text-white/35">
                        {media.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Next project ─────────────────────────────────── */}
        <section className="px-6 lg:px-12 border-b border-border">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group block max-w-[1400px] mx-auto py-16 lg:py-20"
          >
            <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-muted-foreground">
              <span>{t("work.nextProject")}</span>
              <span>{nextProject.index} / 05</span>
            </div>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-mono text-[clamp(2.2rem,6vw,5rem)] font-bold leading-[0.9] tracking-tight text-foreground transition-colors group-hover:text-lime">
                {nextProject.name}
              </h2>
              <span className="flex h-14 w-14 items-center justify-center border border-border text-muted-foreground transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-lime-foreground">
                <ArrowRight size={20} />
              </span>
            </div>
            <p className="mt-3 text-sm font-light text-muted-foreground">
              {nextTagline}
            </p>
          </Link>
        </section>

        {/* ── CTA ──────────────────────────────────────────── */}
        <section className="py-20 lg:py-24 px-6 lg:px-12">
          <div className="max-w-[1400px] mx-auto flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                {`// ${t("work.case.yourTurn")}`}
              </span>
              <h2 className="mt-4 font-mono text-2xl md:text-4xl font-bold tracking-tight leading-[0.98] text-foreground">
                {t("work.case.cta1")}
                <br />
                <span className="text-lime">{t("work.case.cta2")}</span>
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lime flex items-center justify-center gap-2"
              >
                {t("work.case.startProject")}
              </a>
              <Link
                href="/work"
                className="flex items-center justify-center gap-2 border border-border px-6 py-3 font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
              >
                {t("work.allCta")} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
