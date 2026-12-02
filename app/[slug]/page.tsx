"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Tag,
  Lock,
  ChevronRight,
} from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import { useI18n } from "../components/I18nProvider";
import { translateLabel } from "../../lib/i18n";
import { useTheme } from "../components/ThemeProvider";

interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
  coverImage?: string;
  content: string;
  premiumContent?: string;
  isPremium: boolean;
  isLocked?: boolean;
  price?: number;
  status: string;
}

/** An interactive hairline figure cover: the bench page sized so the whole plate shows. */
function HairlineCover({ src, title }: { src: string; title: string }) {
  const { t } = useI18n();
  const { resolvedTheme } = useTheme();
  const frameRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(640);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => setHeight(Math.round(el.clientWidth * 0.8 + 180));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="mb-6">
      <div
        ref={frameRef}
        className="border border-border overflow-hidden bg-background"
      >
        <iframe
          src={`${src}?theme=${resolvedTheme}`}
          title={`Interactive figure: ${title}`}
          className="w-full block"
          style={{ height, border: 0 }}
          loading="lazy"
          sandbox="allow-scripts"
        />
      </div>
      <div className="flex justify-end mt-2">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] text-muted-foreground hover:text-lime transition-colors tracking-widest flex items-center gap-2"
        >
          {t("article.openFigure")} ↗
        </a>
      </div>
    </div>
  );
}

export default function ArticlePage() {
  const params = useParams();
  const { t, locale } = useI18n();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    if (params.slug) {
      fetch(`/api/articles/${params.slug}`)
        .then((res) => res.json())
        .then((data) => {
          setArticle(data);
          if (data.isPremium && data.isLocked) {
            setShowPaywall(true);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [params.slug]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(locale === "zh" ? "zh-CN" : locale === "fr" ? "fr-FR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <main className="relative min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-24 px-6 lg:px-12">
          <div className="max-w-[800px] mx-auto text-center">
            <span className="font-mono text-xs text-muted-foreground tracking-widest animate-pulse">
              {t("article.loading")}
            </span>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  if (!article) {
    return (
      <main className="relative min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-24 px-6 lg:px-12">
          <div className="max-w-[800px] mx-auto text-center">
            <span className="font-mono text-xs text-muted-foreground tracking-widest">
              {t("article.notFound")}
            </span>
            <div className="mt-8">
              <Link
                href="/"
                className="font-mono text-xs text-lime hover:text-lime-hover transition-colors flex items-center gap-2 justify-center"
              >
                <ArrowLeft size={14} />
                {t("article.backToArticles")}
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <CustomCursor />
      <Navigation />

      <article className="relative z-10 pt-24 pb-24 px-6 lg:px-12">
        <div className="max-w-[800px] mx-auto">
          {/* Back Link */}
          <div className="mb-12">
            <Link
              href="/"
              className="font-mono text-[10px] text-muted-foreground hover:text-lime transition-colors tracking-widest flex items-center gap-2"
            >
              <ArrowLeft size={12} />
              {t("article.back")}
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-12">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono text-[10px] text-lime tracking-widest px-2 py-1 border border-lime/30">
                {translateLabel(locale, article.category).toUpperCase()}
              </span>
              {article.isPremium && (
                <span className="font-mono text-[10px] text-lime tracking-widest flex items-center gap-1">
                  <Lock size={10} />
                  {t("article.premium")}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Description */}
            <p className="text-base text-muted-foreground leading-relaxed font-light mb-8">
              {article.description}
            </p>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-border">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar size={14} />
                <span className="font-mono text-[10px] tracking-widest">
                  {formatDate(article.date)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock size={14} />
                <span className="font-mono text-[10px] tracking-widest">
                  {article.readingTime}
                </span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] text-muted-foreground px-3 py-1 border border-border flex items-center gap-1"
                >
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Cover Image / Interactive Figure */}
          {article.coverImage &&
            (article.coverImage.endsWith(".html") ? (
              <HairlineCover src={article.coverImage} title={article.title} />
            ) : (
              <div className="mb-12 border border-border overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-auto"
                />
              </div>
            ))}

          {/* Article Content */}
          <div className="prose-custom">
            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
              {article.content}
            </ReactMarkdown>
          </div>

          {/* Premium Content / Paywall */}
          {article.isPremium && showPaywall && (
            <div className="mt-12 relative">
              {/* Gradient fade */}
              <div className="absolute -top-24 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />

              {/* Paywall Card */}
              <div className="border border-border bg-card p-8 lg:p-12">
                <div className="flex items-center gap-3 mb-6">
                  <Lock size={16} className="text-lime" />
                  <span className="font-mono text-xs text-lime tracking-widest">
                    {t("article.premiumContent")}
                  </span>
                </div>

                <h3 className="font-mono text-xl text-foreground mb-4">
                  {t("article.paywallTitle")}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed font-light mb-8">
                  {t("article.paywallBody")}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    t("article.p1"),
                    t("article.p2"),
                    t("article.p3"),
                    t("article.p4"),
                    t("article.p5"),
                    t("article.p6"),
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs text-foreground-soft"
                    >
                      <ChevronRight size={12} className="text-lime" />
                      <span className="font-light">{item}</span>
                    </div>
                  ))}
                </div>

                {article.price && (
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-mono text-3xl text-foreground">
                      ${article.price}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
                      {t("article.oneTime")}
                    </span>
                  </div>
                )}

                <button className="w-full sm:w-auto bg-lime text-lime-foreground font-mono text-xs tracking-widest px-8 py-4 hover:bg-lime-hover transition-all duration-300">
                  {t("article.unlock")}
                </button>
              </div>
            </div>
          )}

          {/* Unlocked Premium Content */}
          {article.isPremium && !showPaywall && article.premiumContent && (
            <div className="mt-12 pt-12 border-t border-lime/20">
              <div className="flex items-center gap-3 mb-8">
                <Lock size={16} className="text-lime" />
                <span className="font-mono text-xs text-lime tracking-widest">
                  {t("article.premiumContent")}
                </span>
              </div>

              <div className="prose-custom">
                <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                  {article.premiumContent}
                </ReactMarkdown>
              </div>
            </div>
          )}

          {/* Article Footer */}
          <div className="mt-16 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <Link
                href="/"
                className="font-mono text-xs text-muted-foreground hover:text-lime transition-colors flex items-center gap-2"
              >
                <ArrowLeft size={14} />
                {t("article.allArticles")}
              </Link>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
                  {t("article.share")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
