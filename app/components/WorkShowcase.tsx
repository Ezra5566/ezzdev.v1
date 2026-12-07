"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "../../lib/work";
import type { MessageKey } from "../../lib/i18n";
import { useI18n } from "./I18nProvider";
import ProjectCover from "./ProjectCover";

const spans = [
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-6",
];

/**
 * Homepage proof strip: five shipped products, each linkable straight to its
 * case study, plus the door to the full index.
 */
export default function WorkShowcase() {
  const { t } = useI18n();

  return (
    <section
      id="work"
      className="relative py-24 px-6 lg:px-12 border-t border-border"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs text-muted-foreground tracking-widest">
              {t("work.label")}
            </span>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-mono text-2xl md:text-3xl text-foreground">
              <span className="text-lime">EXPORT</span>
              <span className="text-foreground">
                {" { "}WORK{" }"}
              </span>
            </h2>
            <p className="mt-3 max-w-md text-xs text-muted-foreground font-light leading-relaxed">
              Products in production, not concepts in a folder. Every entry opens
              a full case study: the brief, the constraints, the build and the
              result.
            </p>
          </div>
          <div className="lg:col-span-3 flex lg:justify-end items-start">
            <Link
              href="/work"
              className="font-mono text-xs text-muted-foreground hover:text-lime transition-colors flex items-center gap-2"
            >
              {t("work.allCta")} <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              data-reveal
              style={
                {
                  "--reveal-delay": `${index * 70}ms`,
                  "--project-accent": project.accent,
                } as CSSProperties
              }
              className={`group relative flex h-full flex-col overflow-hidden border border-border bg-card transition-colors duration-300 hover:border-lime/40 ${spans[index] ?? "lg:col-span-6"}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                <ProjectCover project={project} still className="absolute inset-0" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-4 right-4 translate-y-2 font-mono text-[10px] tracking-widest text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {t("work.viewCase")}
                </span>
                <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-white/20 bg-black/40 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight size={14} />
                </span>
              </div>

              <div className="flex-1 p-5 lg:p-6">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-muted-foreground">
                  <span>{project.type.toUpperCase()}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-3 font-mono text-lg lg:text-xl text-foreground transition-colors group-hover:text-lime">
                  <span className="text-muted-foreground mr-2 font-mono text-[10px]">
                    {project.index}
                  </span>
                  {project.name}
                </h3>
                <p className="mt-2 text-xs font-light leading-relaxed text-muted-foreground">
                  {t(`work.tagline.${project.slug}` as MessageKey)}
                </p>
              </div>

              <span
                className="pointer-events-none absolute left-0 top-0 h-px w-0 bg-lime transition-all duration-500 group-hover:w-full"
                aria-hidden="true"
              />
            </Link>
          ))}

          <Link
            href="/work"
            className="group relative flex flex-col justify-between gap-8 overflow-hidden bg-lime p-6 text-lime-foreground lg:col-span-6 lg:p-8"
          >
            <div className="flex items-start justify-between gap-4 font-mono text-[10px] tracking-widest">
              <span>WORK_INDEX.LOG</span>
              <span>
                05 / {projects.filter((p) => p.status === "LIVE").length} LIVE
              </span>
            </div>
            <div>
              <div className="font-mono text-3xl md:text-4xl font-bold leading-[0.95] tracking-tight">
                OPEN THE
                <br />
                FULL INDEX
              </div>
              <p className="mt-4 max-w-xs text-xs font-light leading-relaxed opacity-80">
                Filter by commerce, platforms, publications and personal work —
                then read any project end to end.
              </p>
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] tracking-widest">
              <span>{t("work.allCta")}</span>
              <span className="flex h-10 w-10 items-center justify-center border border-lime-foreground/30 transition-transform duration-300 group-hover:translate-x-1">
                <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
