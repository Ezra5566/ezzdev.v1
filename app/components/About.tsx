"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useI18n } from "./I18nProvider";

gsap.registerPlugin(ScrollTrigger);

const topicKeys = [
  "about.topic1",
  "about.topic2",
  "about.topic3",
  "about.topic4",
  "about.topic5",
  "about.topic6",
  "about.topic7",
] as const;

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-content",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-content",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".topic-tag",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".topics-grid",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 px-6 lg:px-12 border-t border-border"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Label */}
        <div className="mb-12">
          <span className="font-mono text-xs text-muted-foreground tracking-widest">
            {t("about.label")}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Column - Bio */}
          <div className="about-content">
            <div className="font-mono text-sm md:text-base leading-relaxed mb-8">
              <span className="text-muted-foreground">{"/**"}</span>
              <br />
              <span className="text-lime">{" *"}</span>
              <span className="text-foreground">{` ${t("about.code1")}`}</span>
              <br />
              <span className="text-lime">{" *"}</span>
              <span className="text-foreground">{` ${t("about.code2")}`}</span>
              <br />
              <span className="text-lime">{" *"}</span>
              <span className="text-foreground">{` ${t("about.code3")}`}</span>
              <br />
              <span className="text-muted-foreground">{" */"}</span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed font-light mb-8">
              {t("about.p1")}
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed font-light mb-8">
              {t("about.p2")}
            </p>

            {/* Topics */}
            <div className="topics-grid">
              <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-4">
                {t("about.topicsLabel")}
              </span>
              <div className="flex flex-wrap gap-2">
                {topicKeys.map((key) => (
                  <span
                    key={key}
                    className="topic-tag font-mono text-[10px] text-muted-foreground px-3 py-1.5 border border-border hover:border-lime/30 hover:text-lime transition-all cursor-default"
                  >
                    {t(key)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="relative aspect-[4/3] bg-card border border-border overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-card">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-lime/10 to-transparent" />

                <svg className="absolute inset-0 w-full h-full opacity-20">
                  <defs>
                    <pattern
                      id="about-grid"
                      width="30"
                      height="30"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 30 0 L 0 0 0 30"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        className="text-lime"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#about-grid)" />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-mono text-6xl text-border mb-4">EZ</div>
                    <div className="font-mono text-xs text-muted-foreground">
                      &lt;EZRA.ODYN /&gt;
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
                  {t("about.author")}
                </span>
                <span className="font-mono text-[10px] text-lime">
                  {t("hero.selfTaught")}
                </span>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-lime text-lime-foreground font-mono text-[10px] px-3 py-1 tracking-widest">
              {t("about.building")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
