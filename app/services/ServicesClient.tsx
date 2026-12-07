"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code,
  TrendingUp,
  Palette,
  Video,
  Cpu,
  ArrowRight,
  MessageCircle,
  Phone,
  Send,
  ChevronRight,
  Check,
  Mail,

} from "lucide-react";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import {
  serviceCategories,
  services,
  teamMembers,
} from "../../data/services";
import { useI18n } from "../components/I18nProvider";
import { translateLabel } from "../../lib/i18n";
import { PERSONAL_EMAIL, STUDIO_EMAIL } from "../../lib/site";
import { localizeService } from "../../data/services.i18n";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ReactNode> = {
  code: <Code size={24} />,
  "trending-up": <TrendingUp size={24} />,
  palette: <Palette size={24} />,
  video: <Video size={24} />,
  cpu: <Cpu size={24} />,
};

const quoteSteps = [
  {
    id: "service",
    question: "What do you need?",
    options: [
      "Website",
      "Web Application",
      "E-Commerce",
      "Marketing",
      "Graphics & Design",
      "Video & Media",
      "Software & AI",
      "Other",
    ],
  },
  {
    id: "complexity",
    question: "What level of complexity?",
    options: ["Simple", "Business", "Advanced", "Custom"],
  },
  {
    id: "features",
    question: "What features do you need?",
    options: [] as string[],
  },
];

const featureOptions: Record<string, string[]> = {
  Website: [
    "Landing page",
    "Multi-page site",
    "Blog/CMS",
    "Contact forms",
    "SEO",
    "Analytics",
    "Mobile responsive",
    "Custom design",
  ],
  "Web Application": [
    "User authentication",
    "Database",
    "Dashboard",
    "Real-time features",
    "API integration",
    "Admin panel",
    "File uploads",
    "Notifications",
  ],
  "E-Commerce": [
    "Product catalog",
    "Shopping cart",
    "Payment processing",
    "Inventory management",
    "Order tracking",
    "Customer accounts",
    "Multi-vendor",
    "Subscriptions",
  ],
  Marketing: [
    "Social media management",
    "SEO",
    "Google Ads",
    "Content creation",
    "Email marketing",
    "Analytics",
    "Brand strategy",
    "Influencer campaigns",
  ],
  "Graphics & Design": [
    "Logo design",
    "Brand identity",
    "Business cards",
    "Social media graphics",
    "Posters/Flyers",
    "UI/UX design",
    "Marketing materials",
    "Presentations",
  ],
  "Video & Media": [
    "Video editing",
    "Motion graphics",
    "Social media videos",
    "Promotional videos",
    "Product videos",
    "Subtitles/captions",
    "Animation",
    "Live action",
  ],
  "Software & AI": [
    "AI chatbot",
    "Automation",
    "API development",
    "Data analysis",
    "Custom software",
    "System integration",
    "Cloud deployment",
    "Security",
  ],
  Other: [
    "Custom project",
    "Consultation",
    "Technical audit",
    "Not sure yet",
    "Need guidance",
    "Other",
  ],
};

export type ServicesPrefill = {
  reference: { slug: string; name: string } | null;
  service: string;
  complexity: string;
};

export default function ServicesClient({ prefill }: { prefill: ServicesPrefill }) {
  const { t, locale } = useI18n();
  const heroRef = useRef<HTMLDivElement>(null);
  const [quoteStep, setQuoteStep] = useState(
    prefill.complexity ? 2 : prefill.service ? 1 : 0
  );
  const [quoteData, setQuoteData] = useState({
    service: prefill.service,
    complexity: prefill.complexity,
    features: [] as string[],
    description: "",
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
    contactMethod: "whatsapp",
  });
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const reference = prefill.reference;
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    description: "",
    budget: "",
    contactMethod: "whatsapp",
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-hero-title",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.3,
        }
      );
      gsap.fromTo(
        ".services-hero-sub",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.6,
        }
      );
      gsap.fromTo(
        ".category-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".categories-grid",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.fromTo(
        ".team-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".team-grid",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleQuoteSelect = (value: string) => {
    if (quoteStep === 0) {
      setQuoteData({ ...quoteData, service: value, features: [] });
      setQuoteStep(1);
    } else if (quoteStep === 1) {
      setQuoteData({ ...quoteData, complexity: value });
      setQuoteStep(2);
    }
  };

  const handleFeatureToggle = (feature: string) => {
    const features = quoteData.features.includes(feature)
      ? quoteData.features.filter((f) => f !== feature)
      : [...quoteData.features, feature];
    setQuoteData({ ...quoteData, features });
  };

  const handleQuoteSubmit = () => {
    setQuoteSubmitted(true);
  };

  const handleContactSubmit = () => {
    setContactSubmitted(true);
  };

  const getWhatsAppLink = (
    phone: string,
    message?: string
  ) => {
    const base = `https://wa.me/${phone.replace(/[^0-9]/g, "")}`;
    return message
      ? `${base}?text=${encodeURIComponent(message)}`
      : base;
  };

  const getServicesByCategory = (catId: string) => {
    return services.filter((s) => s.category === catId);
  };

  return (
    <main
      ref={heroRef}
      className="relative min-h-screen bg-background overflow-x-hidden"
    >
      <CustomCursor />
      <Navigation />

      <div className="relative z-10">
        {/* ═══════════════ HERO ═══════════════ */}
        <section className="pt-32 pb-20 px-6 lg:px-12">
          <div className="max-w-[1400px] mx-auto">
            <div className="mb-8">
              <span className="font-mono text-xs text-muted-foreground tracking-widest">
                {t("services.label")}
              </span>
            </div>
            <h1 className="services-hero-title font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8">
              <span className="text-foreground">{t("services.b1")}</span>{" "}
              <span className="text-lime">{t("services.b2")}</span>{" "}
              <span className="text-foreground">{t("services.b3")}</span>
            </h1>
            <p className="services-hero-sub max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed font-light mb-12">
              {t("services.subtitle")}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#quote"
                className="bg-lime text-lime-foreground font-mono text-xs tracking-widest px-6 py-3 hover:bg-lime-hover transition-all duration-300 flex items-center gap-2"
              >
                {t("services.quoteCta")}
                <ArrowRight size={14} />
              </a>
              <a
                href="#categories"
                className="border border-border text-muted-foreground font-mono text-xs tracking-widest px-6 py-3 hover:text-foreground hover:border-border-strong transition-colors"
              >
                {t("services.exploreCta")}
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════════ CATEGORIES ═══════════════ */}
        <section
          id="categories"
          className="py-24 px-6 lg:px-12 border-t border-border"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <div className="lg:col-span-3">
                <span className="font-mono text-xs text-muted-foreground tracking-widest">
                  {t("services.sectionLabel")}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  <span className="text-lime">EXPORT</span>
                  <span className="text-foreground"> { "{ " }{t("services.word")}{ " }" }</span>
                </h2>
              </div>
            </div>

            <div className="categories-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="category-card group border border-border bg-card p-8 hover:border-[color:var(--cat-color)] transition-all duration-300 relative overflow-hidden"
                  style={{ ["--cat-color" as string]: cat.color }}
                >
                  {/* Background glow */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                    style={{ backgroundColor: cat.color }}
                  />

                  <div className="relative">
                    <div
                      className="w-12 h-12 border flex items-center justify-center mb-6 transition-colors duration-300"
                      style={{
                        borderColor: `color-mix(in srgb, ${cat.color} 20%, transparent)`,
                        color: cat.color,
                      }}
                    >
                      {iconMap[cat.icon]}
                    </div>

                    <h3
                      className="font-mono text-xl font-bold mb-2 transition-colors"
                      style={{ color: cat.color }}
                    >
                      {translateLabel(locale, cat.name)}
                    </h3>
                    <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-4">
                      {translateLabel(locale, cat.tagline)}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed font-light mb-6">
                      {translateLabel(locale, cat.description)}
                    </p>

                    {/* Services in this category */}
                    <div className="space-y-2 mb-6">
                      {getServicesByCategory(cat.id)
                        .slice(0, 4)
                        .map((svc) => (
                          <Link
                            key={svc.slug}
                            href={`/services/${svc.slug}`}
                            className="flex items-center justify-between text-xs text-foreground-soft hover:text-foreground transition-colors group/link"
                          >
                            <span className="font-light">
                              {localizeService(svc, locale).title}
                            </span>
                            <ChevronRight
                              size={12}
                              className="opacity-0 group-hover/link:opacity-100 transition-opacity"
                              style={{ color: cat.color }}
                            />
                          </Link>
                        ))}
                    </div>

                    <Link
                      href={`/services/${getServicesByCategory(cat.id)[0]?.slug}`}
                      className="font-mono text-[10px] tracking-widest flex items-center gap-2 transition-colors"
                      style={{ color: cat.color }}
                    >
                      {t("services.exploreLink")} <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ WEB DEV PRICING ═══════════════ */}
        <section className="py-24 px-6 lg:px-12 border-t border-border">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <div className="lg:col-span-3">
                <span className="font-mono text-xs text-muted-foreground tracking-widest">
                  {t("services.pricingLabel")}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground mb-4">
                  <span className="text-lime">{t("services.pricingPrefix")}</span>
                  <span className="text-foreground"> {t("services.pricingWord")}{ "{"} </span>
                </h2>
                <p className="text-sm text-muted-foreground font-light max-w-xl">
                  {t("services.pricingNote")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
              {[
                {
                  tier: "STARTER",
                  desc: "Simple informational website",
                  examples: [
                    "Personal website",
                    "Small business site",
                    "Landing page",
                    "Basic company site",
                  ],
                  color: "var(--cat-build)",
                },
                {
                  tier: "BUSINESS",
                  desc: "More pages and functionality",
                  examples: [
                    "Business website",
                    "Booking functionality",
                    "Forms & CMS",
                    "Advanced design",
                  ],
                  color: "var(--cat-grow)",
                },
                {
                  tier: "ADVANCED",
                  desc: "Complex applications",
                  examples: [
                    "E-commerce",
                    "Dashboards",
                    "Membership systems",
                    "Custom databases",
                  ],
                  color: "var(--cat-technology)",
                },
                {
                  tier: "CUSTOM",
                  desc: "Individual quotation required",
                  examples: [
                    "Custom web apps",
                    "Enterprise systems",
                    "AI-powered apps",
                    "Complex platforms",
                  ],
                  color: "var(--cat-create)",
                },
              ].map((tier) => (
                <div
                  key={tier.tier}
                  className="bg-background p-8 hover:bg-card transition-colors group"
                >
                  <div
                    className="font-mono text-2xl font-bold mb-2"
                    style={{ color: tier.color }}
                  >
                    {translateLabel(locale, tier.tier)}
                  </div>
                  <p className="text-xs text-muted-foreground font-light mb-6">
                    {translateLabel(locale, tier.desc)}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {tier.examples.map((ex) => (
                      <li
                        key={ex}
                        className="flex items-center gap-2 text-xs text-foreground-soft"
                      >
                        <Check size={12} style={{ color: tier.color }} />
                        <span className="font-light">{translateLabel(locale, ex)}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#quote"
                    className="font-mono text-[10px] tracking-widest flex items-center gap-2 transition-colors"
                    style={{ color: tier.color }}
                  >
                    {t("services.quoteLink")} <ArrowRight size={12} />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-4 font-mono text-xs text-muted-foreground tracking-widest">
              {t("services.pricingFootnote")}
            </div>
          </div>
        </section>

        {/* ═══════════════ INTERACTIVE QUOTE ═══════════════ */}
        <section
          id="quote"
          className="py-24 px-6 lg:px-12 border-t border-border"
        >
          <div className="max-w-[800px] mx-auto">
            <div className="mb-12">
              <span className="font-mono text-xs text-muted-foreground tracking-widest">
                {t("services.quoteLabel")}
              </span>
            </div>

            {quoteSubmitted ? (
              <div className="border border-lime/30 bg-card p-12 text-center">
                <div className="w-16 h-16 border border-lime flex items-center justify-center mx-auto mb-6">
                  <Check size={24} className="text-lime" />
                </div>
                <h3 className="font-mono text-xl text-foreground mb-4">
                  {t("services.received")}
                </h3>
                <p className="text-sm text-muted-foreground font-light mb-6">
                  {t("services.receivedBody")}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href={getWhatsAppLink(
                      "+254705156757",
                      `Hi, I just submitted a quote request. Service: ${quoteData.service}, Complexity: ${quoteData.complexity}${
                        reference
                          ? ` (Ref: ${reference.name} case study)`
                          : ""
                      }`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-whatsapp text-foreground font-mono text-xs tracking-widest px-6 py-3 hover:bg-whatsapp-strong transition-colors flex items-center gap-2"
                  >
                    <MessageCircle size={14} />
                    {t("services.quoteWhatsApp")}
                  </a>
                  <button
                    onClick={() => {
                      setQuoteSubmitted(false);
                      setQuoteStep(0);
                      setQuoteData({
                        service: "",
                        complexity: "",
                        features: [],
                        description: "",
                        name: "",
                        email: "",
                        phone: "",
                        whatsapp: "",
                        contactMethod: "whatsapp",
                      });
                    }}
                    className="border border-border text-muted-foreground font-mono text-xs tracking-widest px-6 py-3 hover:text-foreground hover:border-border-strong transition-colors"
                  >
                    {t("services.newQuote")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-border bg-card p-8 lg:p-12">
                {reference && (
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border border-lime/30 bg-lime/5 px-4 py-3">
                    <span className="font-mono text-[10px] tracking-widest text-lime">
                      {t("work.case.ref", { name: reference.name })}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                      {t("work.case.refNote")}
                    </span>
                  </div>
                )}

                {/* Progress */}
                <div className="flex items-center gap-2 mb-8">
                  {[0, 1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1 flex-1 transition-colors duration-300 ${
                        step <= quoteStep
                          ? "bg-lime"
                          : "bg-border"
                      }`}
                    />
                  ))}
                </div>

                <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                  {t("services.quoteStep", { n: quoteStep + 1 })}
                </span>

                {/* Step 0: Service */}
                {quoteStep === 0 && (
                  <div>
                    <h3 className="font-mono text-lg text-foreground mb-6">
                      {t("services.qService")}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {quoteSteps[0].options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleQuoteSelect(opt)}
                          className={`p-4 border text-left font-mono text-xs tracking-wider transition-all duration-200 hover:border-lime/50 hover:bg-lime/5 ${
                            quoteData.service === opt
                              ? "border-lime bg-lime/10 text-lime"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          {translateLabel(locale, opt)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 1: Complexity */}
                {quoteStep === 1 && (
                  <div>
                    <h3 className="font-mono text-lg text-foreground mb-6">
                      {t("services.qComplexity")}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {quoteSteps[1].options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleQuoteSelect(opt)}
                          className={`p-4 border text-left font-mono text-xs tracking-wider transition-all duration-200 hover:border-lime/50 hover:bg-lime/5 ${
                            quoteData.complexity === opt
                              ? "border-lime bg-lime/10 text-lime"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          {translateLabel(locale, opt)}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setQuoteStep(0)}
                      className="mt-4 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                    >
                      &lt; BACK( )
                    </button>
                  </div>
                )}

                {/* Step 2: Features */}
                {quoteStep === 2 && (
                  <div>
                    <h3 className="font-mono text-lg text-foreground mb-2">
                      {t("services.qFeatures")}
                    </h3>
                    <p className="font-mono text-[10px] text-muted-foreground tracking-widest mb-6">
                      {t("services.selectAll")}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                      {(featureOptions[quoteData.service] || featureOptions["Other"]).map(
                        (feat) => (
                          <button
                            key={feat}
                            onClick={() => handleFeatureToggle(feat)}
                            className={`p-3 border text-left font-mono text-[10px] tracking-wider transition-all duration-200 ${
                              quoteData.features.includes(feat)
                                ? "border-lime bg-lime/10 text-lime"
                                : "border-border text-muted-foreground hover:border-border-strong"
                            }`}
                          >
                            {translateLabel(locale, feat)}
                          </button>
                        )
                      )}
                    </div>
                    <div className="flex gap-4">
                      <button
                        onClick={() => setQuoteStep(3)}
                        className="bg-lime text-lime-foreground font-mono text-xs tracking-widest px-6 py-3 hover:bg-lime-hover transition-colors flex items-center gap-2"
                      >
                        {t("services.next")} <ArrowRight size={14} />
                      </button>
                      <button
                        onClick={() => setQuoteStep(1)}
                        className="font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {t("services.back")}
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Description */}
                {quoteStep === 3 && (
                  <div>
                    <h3 className="font-mono text-lg text-foreground mb-6">
                      {t("services.qDesc")}
                    </h3>
                    <textarea
                      value={quoteData.description}
                      onChange={(e) =>
                        setQuoteData({
                          ...quoteData,
                          description: e.target.value,
                        })
                      }
                      rows={6}
                      className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors resize-none leading-relaxed mb-6"
                      placeholder={t("services.descPlaceholder")}
                    />
                    <div className="flex gap-4">
                      <button
                        onClick={() => setQuoteStep(4)}
                        className="bg-lime text-lime-foreground font-mono text-xs tracking-widest px-6 py-3 hover:bg-lime-hover transition-colors flex items-center gap-2"
                      >
                        {t("services.next")} <ArrowRight size={14} />
                      </button>
                      <button
                        onClick={() => setQuoteStep(2)}
                        className="font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {t("services.back")}
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Contact Details */}
                {quoteStep === 4 && (
                  <div>
                    <h3 className="font-mono text-lg text-foreground mb-6">
                      {t("services.qContact")}
                    </h3>
                    <div className="space-y-4 mb-6">
                      <input
                        type="text"
                        value={quoteData.name}
                        onChange={(e) =>
                          setQuoteData({ ...quoteData, name: e.target.value })
                        }
                        className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                        placeholder={t("services.name")}
                      />
                      <input
                        type="email"
                        value={quoteData.email}
                        onChange={(e) =>
                          setQuoteData({ ...quoteData, email: e.target.value })
                        }
                        className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                        placeholder={t("services.email")}
                      />
                      <input
                        type="tel"
                        value={quoteData.phone}
                        onChange={(e) =>
                          setQuoteData({ ...quoteData, phone: e.target.value })
                        }
                        className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                        placeholder={t("services.phone")}
                      />
                      <input
                        type="tel"
                        value={quoteData.whatsapp}
                        onChange={(e) =>
                          setQuoteData({
                            ...quoteData,
                            whatsapp: e.target.value,
                          })
                        }
                        className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                        placeholder={t("services.whatsappField")}
                      />

                      {/* Preferred contact method */}
                      <div>
                        <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                          {t("services.preferred")}
                        </span>
                        <div className="flex gap-3">
                          {["whatsapp", "email", "phone"].map((m) => (
                            <button
                              key={m}
                              onClick={() =>
                                setQuoteData({
                                  ...quoteData,
                                  contactMethod: m,
                                })
                              }
                              className={`font-mono text-[10px] tracking-widest px-4 py-2 border transition-all ${
                                quoteData.contactMethod === m
                                  ? "bg-lime/10 border-lime text-lime"
                                  : "border-border text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              {translateLabel(locale, m).toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={handleQuoteSubmit}
                        className="bg-lime text-lime-foreground font-mono text-xs tracking-widest px-6 py-3 hover:bg-lime-hover transition-colors flex items-center gap-2"
                      >
                        <Send size={14} />
                        {t("services.submit")}
                      </button>
                      <button
                        onClick={() => setQuoteStep(3)}
                        className="font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {t("services.back")}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════ TEAM ═══════════════ */}
        <section
          id="team"
          className="py-24 px-6 lg:px-12 border-t border-border"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <div className="lg:col-span-3">
                <span className="font-mono text-xs text-muted-foreground tracking-widest">
                  {t("services.teamLabel")}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground">
                  <span className="text-lime">{t("services.teamPrefix")}</span>
                  <span className="text-foreground">{t("services.teamWord")}</span>
                </h2>
              </div>
            </div>

            <div className="team-grid grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px]">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="team-card border border-border bg-card p-8 hover:border-lime/20 transition-all duration-300"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 border border-border flex items-center justify-center flex-shrink-0">
                      <span className="font-mono text-lg text-lime">
                        {member.initials}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-mono text-sm text-foreground mb-1">
                        {member.name}
                      </h3>
                      <p className="font-mono text-[10px] text-lime tracking-widest mb-3">
                        {translateLabel(locale, member.role)}
                      </p>
                      <p className="text-xs text-muted-foreground font-light leading-relaxed">
                        {translateLabel(locale, member.description)}
                      </p>
                      {member.link && (
                        <a
                          href={member.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10px] text-lime hover:text-lime-hover tracking-widest mt-3 inline-flex items-center gap-1 transition-colors"
                        >
                          {translateLabel(locale, member.linkLabel ?? "Learn more")} →
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ CONTACT ═══════════════ */}
        <section
          id="contact"
          className="py-24 px-6 lg:px-12 border-t border-border"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <div className="lg:col-span-3">
                <span className="font-mono text-xs text-muted-foreground tracking-widest">
                  {t("services.contactLabel")}
                </span>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-mono text-2xl md:text-3xl text-foreground mb-4">
                  <span className="text-lime">{t("services.contactPrefix")}</span>
                  <span className="text-foreground">{t("services.contactWord")}</span>
                </h2>
                <p className="text-sm text-muted-foreground font-light">
                  {t("services.contactSub")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Quick Contact */}
              <div>
                <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-6">
                  {t("services.quickContact")}
                </span>

                <div className="space-y-4 mb-8">
                  <a
                    href={getWhatsAppLink(
                      "+254705156757",
                      "Hello, I found your website and would like to discuss a project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 border border-border hover:border-whatsapp/30 hover:bg-whatsapp/5 transition-all group"
                  >
                    <div className="w-10 h-10 bg-whatsapp/10 border border-whatsapp/30 flex items-center justify-center">
                      <MessageCircle
                        size={18}
                        className="text-whatsapp"
                      />
                    </div>
                    <div className="flex-1">
                      <span className="font-mono text-xs text-foreground block">
                        {t("services.whatsappEzra")}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        +254 705 156 757
                      </span>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-muted-foreground group-hover:text-whatsapp transition-colors"
                    />
                  </a>

                  <a
                    href={getWhatsAppLink(
                      "+254780142171",
                      "Hello, I found your website and would like to discuss a project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 border border-border hover:border-whatsapp/30 hover:bg-whatsapp/5 transition-all group"
                  >
                    <div className="w-10 h-10 bg-whatsapp/10 border border-whatsapp/30 flex items-center justify-center">
                      <MessageCircle
                        size={18}
                        className="text-whatsapp"
                      />
                    </div>
                    <div className="flex-1">
                      <span className="font-mono text-xs text-foreground block">
                        {t("services.whatsappMwenda")}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        CEO, RedAppleKE — +254 780 142 171
                      </span>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-muted-foreground group-hover:text-whatsapp transition-colors"
                    />
                  </a>

                  <a
                    href={`tel:+254705156757`}
                    className="flex items-center gap-4 p-4 border border-border hover:border-lime/30 hover:bg-lime/5 transition-all group"
                  >
                    <div className="w-10 h-10 bg-lime/10 border border-lime/30 flex items-center justify-center">
                      <Phone size={18} className="text-lime" />
                    </div>
                    <div className="flex-1">
                      <span className="font-mono text-xs text-foreground block">
                        {t("services.callEzra")}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        +254 705 156 757
                      </span>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-muted-foreground group-hover:text-lime transition-colors"
                    />
                  </a>

                  <a
                    href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                      "Project enquiry"
                    )}`}
                    className="flex items-center gap-4 p-4 border border-border hover:border-lime/30 hover:bg-lime/5 transition-all group"
                  >
                    <div className="w-10 h-10 bg-lime/10 border border-lime/30 flex items-center justify-center">
                      <Mail size={18} className="text-lime" />
                    </div>
                    <div className="flex-1">
                      <span className="font-mono text-xs text-foreground block">
                        {t("services.emailStudio")}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {STUDIO_EMAIL}
                      </span>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-muted-foreground group-hover:text-lime transition-colors"
                    />
                  </a>

                  <a
                    href={`mailto:${PERSONAL_EMAIL}?subject=${encodeURIComponent(
                      "Hello Ezra"
                    )}`}
                    className="flex items-center gap-4 p-4 border border-border hover:border-lime/30 hover:bg-lime/5 transition-all group"
                  >
                    <div className="w-10 h-10 bg-lime/10 border border-lime/30 flex items-center justify-center">
                      <Mail size={18} className="text-lime" />
                    </div>
                    <div className="flex-1">
                      <span className="font-mono text-xs text-foreground block">
                        {t("services.emailEzra")}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {PERSONAL_EMAIL}
                      </span>
                    </div>
                    <ArrowRight
                      size={14}
                      className="text-muted-foreground group-hover:text-lime transition-colors"
                    />
                  </a>
                </div>

                {/* Process */}
                <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-4">
                  {t("services.howItWorks")}
                </span>
                <div className="space-y-3">
                  {[
                    t("services.works1"),
                    t("services.works2"),
                    t("services.works3"),
                    t("services.works4"),
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="font-mono text-[10px] text-lime mt-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-muted-foreground font-light">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-6">
                  {t("services.sendMessage")}
                </span>

                {contactSubmitted ? (
                  <div className="border border-lime/30 bg-card p-8 text-center">
                    <Check size={24} className="text-lime mx-auto mb-4" />
                    <h4 className="font-mono text-sm text-foreground mb-2">
                      {t("services.thanksTitle")}
                    </h4>
                    <p className="text-xs text-muted-foreground font-light mb-4">
                      {t("services.thanksBody")}
                    </p>
                    <button
                      onClick={() => {
                        setContactSubmitted(false);
                        setContactForm({
                          name: "",
                          email: "",
                          phone: "",
                          service: "",
                          description: "",
                          budget: "",
                          contactMethod: "whatsapp",
                        });
                      }}
                      className="font-mono text-[10px] text-lime hover:text-lime-hover transition-colors"
                    >
                      {t("services.sendAnother")}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            name: e.target.value,
                          })
                        }
                        className="bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                        placeholder={t("services.name")}
                      />
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            email: e.target.value,
                          })
                        }
                        className="bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                        placeholder={t("services.email")}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            phone: e.target.value,
                          })
                        }
                        className="bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                        placeholder={t("services.phone")}
                      />
                      <select
                        value={contactForm.service}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            service: e.target.value,
                          })
                        }
                        className="bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                      >
                        <option value="">{t("services.serviceNeeded")}</option>
                        <option value="web-development">
                          {translateLabel(locale, "Web Development")}
                        </option>
                        <option value="web-applications">
                          {translateLabel(locale, "Web Applications")}
                        </option>
                        <option value="e-commerce">
                          {translateLabel(locale, "E-Commerce")}
                        </option>
                        <option value="marketing">
                          {translateLabel(locale, "Marketing")}
                        </option>
                        <option value="social-media">
                          {translateLabel(locale, "Social Media")}
                        </option>
                        <option value="graphics">
                          {translateLabel(locale, "Graphics & Design")}
                        </option>
                        <option value="video">
                          {translateLabel(locale, "Video & Media")}
                        </option>
                        <option value="ai">
                          {translateLabel(locale, "AI Integration")}
                        </option>
                        <option value="software">
                          {translateLabel(locale, "Software")}
                        </option>
                        <option value="other">
                          {translateLabel(locale, "Other")}
                        </option>
                      </select>
                    </div>
                    <textarea
                      value={contactForm.description}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          description: e.target.value,
                        })
                      }
                      rows={4}
                      className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors resize-none"
                      placeholder={t("services.projectPlaceholder")}
                    />
                    <input
                      type="text"
                      value={contactForm.budget}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          budget: e.target.value,
                        })
                      }
                      className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                      placeholder={t("services.budget")}
                    />

                    <div>
                      <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                        {t("services.preferred")}
                      </span>
                      <div className="flex gap-3">
                        {["whatsapp", "email", "phone"].map((m) => (
                          <button
                            key={m}
                            onClick={() =>
                              setContactForm({
                                ...contactForm,
                                contactMethod: m,
                              })
                            }
                            className={`font-mono text-[10px] tracking-widest px-4 py-2 border transition-all ${
                              contactForm.contactMethod === m
                                ? "bg-lime/10 border-lime text-lime"
                                : "border-border text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {translateLabel(locale, m).toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={handleContactSubmit}
                      className="w-full bg-lime text-lime-foreground font-mono text-xs tracking-widest px-6 py-3 hover:bg-lime-hover transition-colors flex items-center justify-center gap-2"
                    >
                      <Send size={14} />
                      {t("services.sendMessageCta")}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
