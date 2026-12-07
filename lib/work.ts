/**
 * Selected work — the case-study library behind /work.
 *
 * Everything a prospective client needs to judge the work lives here: the
 * brief, the constraints, how it was built, what shipped, and the measured
 * outcome. Media points at the pre-optimised files in /public/work.
 */

export type WorkStatus = "LIVE" | "PRIVATE" | "IN BUILD";

export type WorkMedia = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption?: string;
};

export type WorkProject = {
  slug: string;
  index: string;
  name: string;
  /** Short line under the name in indexes. */
  tagline: string;
  /** What kind of product it is. */
  type: string;
  sector: "Commerce" | "Platform" | "Publication" | "Personal";
  year: string;
  status: WorkStatus;
  statusNote: string;
  url?: string;
  accent: string;
  /** Brand plate: the cover fallback, the loading state and the index motif. */
  plate: {
    lines: string[];
    /** Index of the line rendered in the project accent. */
    accentLine: number;
    kicker: string;
    metaLeft: string;
    metaRight: string;
    footLeft: string;
    footRight: string;
  };
  /** Prefill for the quote builder when a client starts from this case study. */
  enquiry: { service: string; complexity: string };
  testimonial?: { quote: string; name: string; role: string; note?: string };
  /** One-paragraph pitch, used on cards and as the case-study opening. */
  summary: string;
  meta: { label: string; value: string }[];
  cover: WorkMedia | null;
  brief: string;
  constraints: string[];
  approach: { title: string; body: string }[];
  features: { title: string; body: string }[];
  stack: { group: string; items: string[] }[];
  outcomes: { value: string; label: string; note?: string }[];
  gallery: WorkMedia[];
  subProject?: {
    label: string;
    title: string;
    body: string;
    points: string[];
    media: WorkMedia[];
  };
};

export const projects: WorkProject[] = [
  {
    slug: "ezzdev",
    index: "01",
    name: "EzzDev",
    tagline: "A publication that is also the proof.",
    type: "Publication platform",
    sector: "Publication",
    year: "2025 — Present",
    status: "LIVE",
    statusNote: "Public site, private authoring",
    url: "https://ezzdev.vercel.app",
    accent: "#a3e635",
    plate: {
      lines: ["EZZ", "DEV"],
      accentLine: 1,
      kicker: "PUBLICATION / 2025",
      metaLeft: "EZZDEV",
      metaRight: "WEB / GLOBAL",
      footLeft: "PUBLICATION · CODE · EDITORIAL",
      footRight: "LIVE",
    },
    enquiry: { service: "Web Application", complexity: "Advanced" },
    summary:
      "The platform you are reading. A full publication — authored articles, a code-backed editorial pipeline, premium sections, three languages and two themes — built so that every claim about capability can be clicked, read and inspected rather than taken on trust.",
    meta: [
      { label: "CLIENT", value: "EzzDev / self-initiated" },
      { label: "ROLE", value: "Design, architecture, full-stack build, editorial" },
      { label: "TIMELINE", value: "2025 — ongoing" },
      { label: "SURFACE", value: "Public publication + private admin" },
    ],
    cover: {
      type: "video",
      src: "/work/ezzdev.mp4",
      poster: "/work/ezzdev-poster.webp",
      alt: "EzzDev publication homepage walkthrough",
      caption: "The publication homepage, dark theme. Articles load from the same API the admin writes to.",
    },
    brief:
      "A developer's portfolio has a credibility problem: anyone can write \"full-stack\" on a page. EzzDev inverts that. Instead of a static list of skills, the site is a working publishing system — real articles with real metadata, an authenticated authoring flow, search and filtering, premium gating, localisation and a theme engine. The proof is the product.",
    constraints: [
      "Articles must be authored without redeploying the site.",
      "Every surface has to work in English, Chinese and French.",
      "Light and dark themes must resolve before first paint — no flash.",
      "Motion has to feel alive without getting in the way of reading.",
    ],
    approach: [
      {
        title: "Content as data, not markup",
        body: "Articles live as structured documents — slug, summary, category, tags, reading time, premium flag and body — served through typed API routes. The index, search, category filters and article pages all read from that one contract, so adding a piece never means touching a layout.",
      },
      {
        title: "An editorial pipeline behind a gate",
        body: "An admin surface writes into the same store the public site reads from, protected by an authenticated gate. Drafts, published states and premium sections are properties of the record rather than separate builds.",
      },
      {
        title: "One design system, two registers",
        body: "Space Grotesk and Space Mono, a single lime accent, hairline borders and a 50px grid. Light mode is paper; dark mode is terminal. Both are driven by the same token set, and a tiny inline bootstrap script applies the stored choice before the first paint.",
      },
      {
        title: "Typed localisation",
        body: "Every interface string is a typed message key with English, Chinese and French values, so a missing translation fails at compile time. The chosen locale is persisted, the document language is kept in sync, and article bodies stay in their authored language.",
      },
      {
        title: "Motion with a job",
        body: "GSAP timelines reveal the hero, ScrollTrigger brings sections in as they enter, and a custom cursor and pixel field give the site a signature. All of it is decorative, so it degrades cleanly on touch and under prefers-reduced-motion.",
      },
    ],
    features: [
      {
        title: "Article API",
        body: "Typed routes for listing, filtering and reading articles, with publish state and premium content handled server-side.",
      },
      {
        title: "Search & categories",
        body: "Client-side search across titles, descriptions and tags, with category chips derived from the live dataset.",
      },
      {
        title: "Premium sections",
        body: "Locked bodies, an unlock flow and a paywall surface for the technical breakdowns behind each premium piece.",
      },
      {
        title: "Trilingual interface",
        body: "English, Chinese and French across navigation, forms, headings and labels, with a persisted preference.",
      },
      {
        title: "Theme engine",
        body: "System-aware light and dark palettes applied before paint, switchable from the navigation on every page.",
      },
      {
        title: "Service catalogue",
        body: "A full services surface with categories, pricing tiers, a five-step quote builder and WhatsApp handoff.",
      },
      {
        title: "Interactive figures",
        body: "Self-contained hairline visualisations embedded in long-form articles as sandboxed, theme-aware frames.",
      },
      {
        title: "Admin gate",
        body: "A guarded writing surface for creating and publishing articles without a rebuild.",
      },
    ],
    stack: [
      { group: "Application", items: ["Next.js 16", "React 19", "TypeScript", "App Router"] },
      { group: "Interface", items: ["Tailwind CSS v4", "GSAP + ScrollTrigger", "Space Grotesk / Mono", "Lucide"] },
      { group: "Content", items: ["React Markdown", "rehype-highlight", "Filesystem article store", "Route handlers"] },
      { group: "Delivery", items: ["Vercel", "Static pre-render", "Typed i18n dictionary"] },
    ],
    outcomes: [
      { value: "9", label: "Articles published", note: "Long-form technical pieces, not filler" },
      { value: "3", label: "Interface languages", note: "EN · 中文 · FR, fully typed" },
      { value: "2", label: "Themes", note: "Paper and terminal, no flash on load" },
      { value: "0", label: "Redeploys to publish", note: "Authoring runs through the admin surface" },
    ],
    gallery: [],
    subProject: {
      label: "INSIDE_THE_BUILD",
      title: "ezzdev.keys",
      body: "Not every experiment belongs in the publication, so some become tools. ezzdev.keys is a native macOS control surface for an IROK FE87 RGB keyboard — a theme editor, a lighting-effects stack, a per-key calibration studio and a profile system, written in Swift and SwiftUI. It is the same discipline applied one layer lower: read the real device state, model it honestly, then let the interface stay out of the way.",
      points: [
        "Per-key theme editor with palettes, selection tools and a live 87-key preview",
        "Lighting effects, brightness control and profiles with import / export",
        "Calibration studio that compares observed LED colour against the target value",
        "Diagnostics, HID reports and a settings surface with a custom token palette",
      ],
      media: [
        { type: "image", src: "/work/keys-01.webp", alt: "ezzdev.keys overview window", caption: "Overview — device state, active effect, theme and recent activity." },
        { type: "image", src: "/work/keys-02.webp", alt: "ezzdev.keys theme editor", caption: "Theme editor — select keys, paint colour, apply across the board." },
        { type: "image", src: "/work/keys-03.webp", alt: "ezzdev.keys theme studio", caption: "Theme Studio — palettes, per-key observation and calibration." },
        { type: "image", src: "/work/keys-04.webp", alt: "ezzdev.keys settings and about panel", caption: "Settings — interface tokens kept separate from keyboard lighting." },
      ],
    },
  },
  {
    slug: "redappleke",
    index: "02",
    name: "RedAppleKE",
    tagline: "A storefront the business actually owns.",
    type: "E-commerce platform",
    sector: "Commerce",
    year: "2024 — Present",
    status: "LIVE",
    statusNote: "Trading at redappleke.com",
    url: "https://www.redappleke.com",
    accent: "#e11d2e",
    plate: {
      lines: ["RED", "APPLE", "KE"],
      accentLine: 2,
      kicker: "COMMERCE / 2024",
      metaLeft: "REDAPPLEKE",
      metaRight: "NBO / KE",
      footLeft: "GENUINE APPLE & SAMSUNG",
      footRight: "LIVE",
    },
    enquiry: { service: "E-Commerce", complexity: "Advanced" },
    testimonial: {
      quote:
        "Ezra took over a storefront that was fighting us and turned it into something we can actually run. The catalogue, the stock and the content are ours now — and when something breaks it gets fixed, not explained away.",
      name: "Sir Mwenda",
      role: "CEO, RedAppleKE · Partner, EzzDev",
    },
    summary:
      "A production Apple and Samsung storefront for the Kenyan market: catalogue, inventory, Paystack checkout, media delivery and complete technical SEO — self-hosted and owned end to end by the business, with no platform rent and no ceiling on what can be added next.",
    meta: [
      { label: "CLIENT", value: "RedAppleKE, Nairobi" },
      { label: "ROLE", value: "Full-stack developer & systems architect" },
      { label: "TIMELINE", value: "2024 — present" },
      { label: "SURFACE", value: "Storefront, checkout, CMS, admin" },
    ],
    cover: {
      type: "video",
      src: "/work/redappleke.mp4",
      poster: "/work/redappleke-poster.webp",
      alt: "RedAppleKE storefront walkthrough",
      caption:
        "A walkthrough of the live storefront — catalogue, product storytelling and WhatsApp handoff, all served from the business's own stack.",
    },
    brief:
      "Selling imported Apple hardware in Kenya means competing on trust as much as price. Buyers need to know a device is genuine, in stock, covered and shippable; the business needs to change prices, stock and content without a developer. Off-the-shelf storefronts solved the first problem badly and the second not at all, so the platform was built to be owned: the shopfront, the catalogue, the payments and the infrastructure.",
    constraints: [
      "Payments had to run through Paystack and settle in Kenya.",
      "Product media is heavy; delivery had to stay fast on mobile networks.",
      "The business must edit catalogue and content without a deploy.",
      "SEO had to be structural — metadata, sitemap and structured data — not an afterthought.",
    ],
    approach: [
      {
        title: "A storefront decoupled from the engine",
        body: "A fast Next.js front end talks to a Spree/Rails commerce API on Render, with PostgreSQL on Supabase holding catalogue, inventory and orders. Each layer can scale, restart or be replaced without taking the shop down.",
      },
      {
        title: "Payments treated as a first-class flow",
        body: "Paystack is wired through the order lifecycle with explicit success, pending and failure states, so a dropped callback never leaves a customer or an order in limbo.",
      },
      {
        title: "Media that does not cost conversion",
        body: "Product imagery is processed into modern formats and served from Cloudflare R2 behind a CDN, keeping pages light on the connections most customers actually use.",
      },
      {
        title: "SEO built into the architecture",
        body: "Canonical metadata, per-product structured data, sitemaps and semantic markup are generated from the catalogue itself, so every product the business adds is indexable the moment it goes live.",
      },
      {
        title: "Operating it after launch",
        body: "The engagement did not end at handover. Production incidents — image pipeline failures, database connection mismatches, container filesystem resets, CORS and policy misconfigurations — were traced through the full stack and fixed at the cause.",
      },
    ],
    features: [
      {
        title: "Catalogue & variants",
        body: "Products, storage tiers, colours and pricing held in a relational model with a CMS on top for editing.",
      },
      {
        title: "Inventory & availability",
        body: "Stock state per variant, with the storefront reflecting availability rather than promising what cannot ship.",
      },
      {
        title: "Paystack checkout",
        body: "Card and mobile-money payments with server-verified transactions and an explicit order state machine.",
      },
      {
        title: "Order management",
        body: "Orders, fulfilment states and customer details available to the business without touching the database.",
      },
      {
        title: "Headless CMS",
        body: "Payload-backed content for pages, banners and merchandising, decoupled from the storefront build.",
      },
      {
        title: "Technical SEO",
        body: "Generated metadata, Open Graph, structured product data, canonical URLs and sitemaps.",
      },
      {
        title: "Media pipeline",
        body: "Optimised image derivatives stored in R2 and delivered through Cloudflare's edge.",
      },
      {
        title: "Self-hosted ownership",
        body: "Domain, infrastructure and data belong to the business; nothing is locked behind a marketplace.",
      },
    ],
    stack: [
      { group: "Storefront", items: ["Next.js", "TypeScript", "Vercel", "Tailwind CSS"] },
      { group: "Commerce", items: ["Spree", "Ruby on Rails", "Paystack", "Render"] },
      { group: "Data", items: ["PostgreSQL", "Supabase", "Cloudflare R2", "Payload CMS"] },
      { group: "Discovery", items: ["Structured data", "Sitemaps", "Canonical metadata", "Core Web Vitals"] },
    ],
    outcomes: [
      { value: "Live", label: "Trading storefront", note: "redappleke.com, publicly indexed" },
      { value: "100%", label: "Owned infrastructure", note: "Domain, data and stack held by the business" },
      { value: "Full", label: "Checkout coverage", note: "Card and mobile money through Paystack" },
      { value: "0", label: "Platform rent", note: "No marketplace fees or template ceiling" },
    ],
    gallery: [
      {
        type: "image",
        src: "/work/redappleke-01.webp",
        alt: "RedAppleKE storefront hero",
        caption:
          "Storefront hero — a product-first dark composition drawn from the catalogue, with WhatsApp pre-order as the primary action.",
      },
      {
        type: "image",
        src: "/work/redappleke-02.webp",
        alt: "RedAppleKE product storytelling page",
        caption:
          "Product storytelling — editorial tiles, availability copy and a per-product WhatsApp handoff on every device.",
      },
    ],
  },
  {
    slug: "sycuportal",
    index: "03",
    name: "SYCU Portal",
    tagline: "An operations room for a university.",
    type: "Institution system",
    sector: "Platform",
    year: "2026",
    status: "PRIVATE",
    statusNote: "Institution access only",
    accent: "#c8a24a",
    plate: {
      lines: ["SYCU", "PORTAL"],
      accentLine: 1,
      kicker: "INSTITUTION / 2026",
      metaLeft: "SYCU PORTAL",
      metaRight: "SY / CN",
      footLeft: "STUDENT OPERATIONS",
      footRight: "PRIVATE",
    },
    enquiry: { service: "Web Application", complexity: "Custom" },
    testimonial: {
      quote:
        "The register, the visas and the housing used to live in three different places and one person's memory. Now the system tells us what needs attention before the deadline does — and staff only ever see the students they are responsible for.",
      name: "Administration lead",
      role: "Shenyang City University",
      note: "Name withheld at the institution's request.",
    },
    summary:
      "A complete administration system for a university: student records, academics, housing, immigration compliance, announcements and reporting, in one role-scoped command centre. Private by design — staff see exactly the cohort their role permits, and nothing else.",
    meta: [
      { label: "CLIENT", value: "Shenyang City University" },
      { label: "ROLE", value: "Product design, data model, full-stack build" },
      { label: "TIMELINE", value: "2026" },
      { label: "SURFACE", value: "Private web application" },
    ],
    cover: {
      type: "video",
      src: "/work/sycuportal.mp4",
      poster: "/work/sycuportal-poster.webp",
      alt: "SYCU Portal dashboard walkthrough",
      caption: "The operational overview: cohort status, immigration runway and the priority queue on one screen.",
    },
    brief:
      "A university administration runs on deadlines that do not forgive: visa expiry, residency renewals, housing allocation, academic delivery. When that lives across spreadsheets and inboxes, the first sign of trouble is usually a missed date. The portal replaces the spreadsheets with a single operational picture — and, just as importantly, makes sure each staff member only ever sees the slice of student data their role covers.",
    constraints: [
      "Student data is personal and regulated; access must be scoped by role.",
      "Immigration deadlines are the highest-stakes field in the system.",
      "Staff work in it daily, so density and scanability beat decoration.",
      "It has to hold up in both light and dark offices, in English and Chinese.",
    ],
    approach: [
      {
        title: "Scope before features",
        body: "Every query is bounded by the signed-in staff member's scope, so the dashboard, lists, exports and reports all inherit the same access rules. Privacy is a property of the data layer, not a hidden button.",
      },
      {
        title: "Deadlines as the primary object",
        body: "Immigration is modelled as a runway: expired, within thirty days, within ninety days, valid. The overview surfaces pressure before it becomes an incident, and the priority queue lists the decisions that need a human.",
      },
      {
        title: "Aggregates, not exposure",
        body: "Cohort distribution is reported by country and status without names, addresses or documents. The screen that helps leadership plan never becomes a directory leak.",
      },
      {
        title: "Density with a calm surface",
        body: "A dark operational shell, a restrained gold accent, tabular numerals and generous grouping. The interface is quiet so the exceptions stand out.",
      },
      {
        title: "One record, every department",
        body: "Academics, housing, announcements and reports all read from the same student record, which removes the reconciliation work that used to happen between departments.",
      },
    ],
    features: [
      {
        title: "Student records",
        body: "A single profile per student spanning status, programme, intake, housing and documents.",
      },
      {
        title: "Cohort portfolio",
        body: "Live counts for total students, active cohort, upcoming arrivals and housing occupancy.",
      },
      {
        title: "Immigration runway",
        body: "Expiry pressure grouped into actionable windows, with a queue for records that need intervention.",
      },
      {
        title: "Housing management",
        body: "Allocation, availability and occupancy across residences, tied to the student record.",
      },
      {
        title: "Academic tracking",
        body: "Programmes, periods and delivery status for the active cohort.",
      },
      {
        title: "Announcements",
        body: "Institution-wide and scoped notices delivered inside the portal.",
      },
      {
        title: "Reporting",
        body: "Operational reports and cohort distributions for leadership, generated from live data.",
      },
      {
        title: "Role-based access",
        body: "Administrators, staff and scoped roles, each seeing only what their remit allows.",
      },
    ],
    stack: [
      { group: "Application", items: ["Next.js App Router", "React", "TypeScript", "Server components"] },
      { group: "Data", items: ["PostgreSQL", "Scoped queries", "Server-side aggregates", "Audit fields"] },
      { group: "Interface", items: ["Tailwind CSS", "Custom data visualisation", "Light & dark themes", "EN / 中文"] },
      { group: "Security", items: ["Session auth", "Role-scoped APIs", "PII minimisation", "Private deployment"] },
    ],
    outcomes: [
      { value: "31", label: "Students on record", note: "One source of truth for the institution" },
      { value: "26", label: "Active cohort", note: "84% of the register, tracked live" },
      { value: "17", label: "Countries represented", note: "Reported as aggregates only" },
      { value: "90d", label: "Deadline horizon", note: "Expiry pressure surfaced before it bites" },
    ],
    gallery: [
      {
        type: "image",
        src: "/work/sycuportal-01.webp",
        alt: "SYCU Portal operational overview in dark theme",
        caption: "Operational overview — cohort health, immigration runway and priority queue.",
      },
      {
        type: "image",
        src: "/work/sycuportal-02.webp",
        alt: "SYCU Portal cohort distribution by country",
        caption: "Cohort distribution — nationality counts and document status, with no personal data exposed.",
      },
    ],
  },
  {
    slug: "itraders",
    index: "04",
    name: "iTraders",
    tagline: "Genuine tech. In stock today.",
    type: "Commerce platform",
    sector: "Commerce",
    year: "2025 — In build",
    status: "IN BUILD",
    statusNote: "Landing live, store in progress",
    url: "https://itraderslanding.vercel.app/",
    accent: "#d6ff3f",
    plate: {
      lines: ["i", "TRADERS"],
      accentLine: 0,
      kicker: "COMMERCE / 2025",
      metaLeft: "ITRADERS",
      metaRight: "NBO / KE",
      footLeft: "GENUINE TECH · WHOLESALE",
      footRight: "IN BUILD",
    },
    enquiry: { service: "E-Commerce", complexity: "Business" },
    testimonial: {
      quote:
        "He understood what a reseller needs to see before they commit — stock, warranty, the price ladder — and put it on the first screen. The landing already sells for us while the store is being finished.",
      name: "Sir Erick",
      role: "CEO, iTraders",
    },
    summary:
      "A high-trust storefront for genuine Apple and Samsung hardware in Nairobi, with wholesale tiers for resellers. The landing page is live; the full commerce build — catalogue, trade accounts, stock and checkout — is the next platform in the workshop.",
    meta: [
      { label: "CLIENT", value: "iTraders, Nairobi" },
      { label: "ROLE", value: "Brand direction, design, front-end build" },
      { label: "TIMELINE", value: "2025 — in progress" },
      { label: "SURFACE", value: "Landing live, commerce build ongoing" },
    ],
    cover: {
      type: "video",
      src: "/work/itraders.mp4",
      poster: "/work/itraders-poster.webp",
      alt: "iTraders landing page walkthrough",
      caption: "Landing page — stock state, product stage and wholesale rail, built to read premium at a glance.",
    },
    brief:
      "Resellers buy differently from consumers: they need certainty of stock, clarity on warranty, and a visible price ladder from ten units upward. iTraders needed a storefront that signalled genuine, sealed, warrantied hardware without looking like every other electronics reseller — and a structure that could grow into a full commerce platform without a redesign.",
    constraints: [
      "The brand had to read premium, not marketplace.",
      "Stock state must be visible before a buyer commits.",
      "Wholesale pricing needs its own path alongside retail.",
      "The landing had to ship before the store was finished.",
    ],
    approach: [
      {
        title: "One product, staged properly",
        body: "The hero is a single device on a lit stage — not a grid of thumbnails. Scarcity of product communicates confidence; a wall of stock communicates a warehouse.",
      },
      {
        title: "Stock as a design element",
        body: "Availability runs as a ticker across the page and as a badge on the product card, so \"in stock today\" is a claim the interface keeps making, not a headline it forgets.",
      },
      {
        title: "Two audiences, two doors",
        body: "Retail buyers get the store; resellers get a trade login and a wholesale rail with a minimum quantity. The same catalogue serves both without duplicating the build.",
      },
      {
        title: "A design system ready for the store",
        body: "Type scale, spacing, product card and motion rules were fixed at landing stage, so catalogue, product and checkout pages inherit the brand instead of inventing it.",
      },
    ],
    features: [
      {
        title: "Editorial hero",
        body: "A dark, product-first composition with a single staged device and a clear primary action.",
      },
      {
        title: "Stock ticker",
        body: "A continuous availability rail naming models and quantities currently in stock.",
      },
      {
        title: "Product card",
        body: "Device, grade, storage, warranty and price states in one reusable component.",
      },
      {
        title: "Wholesale path",
        body: "A trade login and a ten-unit minimum tier for resellers, distinct from retail.",
      },
      {
        title: "FAQ & trust",
        body: "Warranty, sourcing and shipping answers placed before the objection, not after it.",
      },
      {
        title: "Commerce-ready structure",
        body: "Catalogue, product and checkout routes designed and ready for the full build.",
      },
    ],
    stack: [
      { group: "Front end", items: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"] },
      { group: "Commerce", items: ["Catalogue model", "Trade accounts", "Stock state", "Checkout (in build)"] },
      { group: "Delivery", items: ["Vercel", "Landing live", "SEO metadata", "Responsive system"] },
    ],
    outcomes: [
      { value: "Live", label: "Landing page", note: "Shipped ahead of the store" },
      { value: "2", label: "Buyer paths", note: "Retail and wholesale in one catalogue" },
      { value: "10+", label: "Trade minimum", note: "Reseller pricing band defined" },
      { value: "Next", label: "Full storefront", note: "Catalogue, accounts and checkout" },
    ],
    gallery: [
      {
        type: "image",
        src: "/work/itraders-01.webp",
        alt: "iTraders landing page and product stage",
        caption: "The landing page at rest — stock rail, staged device and wholesale entry point.",
      },
    ],
  },
  {
    slug: "portfolio",
    index: "05",
    name: "Ezra Odyn",
    tagline: "A CV you can use, not just read.",
    type: "Personal site & booking",
    sector: "Personal",
    year: "2025",
    status: "LIVE",
    statusNote: "Live at ezraodyn.runs-on.dev",
    url: "https://ezraodyn.runs-on.dev/",
    accent: "#e0643f",
    plate: {
      lines: ["EZRA", "ODYN"],
      accentLine: 1,
      kicker: "PERSONAL / 2025",
      metaLeft: "EZRA ODYN",
      metaRight: "REMOTE",
      footLeft: "WORK · WRITING · BOOKING",
      footRight: "LIVE",
    },
    enquiry: { service: "Website", complexity: "Business" },
    summary:
      "A personal site built like a product: experience, studies and skills as structured content, a technical blog and gallery alongside them, three languages, two themes, and a booking link that turns a reader into a conversation.",
    meta: [
      { label: "CLIENT", value: "Personal" },
      { label: "ROLE", value: "Design, build, writing" },
      { label: "TIMELINE", value: "2025" },
      { label: "SURFACE", value: "Personal site, blog, booking" },
    ],
    cover: {
      type: "video",
      src: "/work/portfolio.mp4",
      poster: "/work/portfolio-poster.webp",
      alt: "Personal portfolio site walkthrough",
      caption: "The site in light mode — a quiet frame around the work, with scheduling one click away.",
    },
    brief:
      "Most developer portfolios are a template with a name swapped in. This one had to do three jobs at once: present the work with enough depth to be credible, host writing that would otherwise live nowhere, and make it trivial for a recruiter or client to book time. It also had to survive being read in three languages and two themes.",
    constraints: [
      "Content had to be editable as data, not baked into the layout.",
      "Three languages and two themes without duplicating components.",
      "Booking had to be one click from anywhere on the page.",
      "The frame had to stay quiet enough for the work to lead.",
    ],
    approach: [
      {
        title: "Work experience as the spine",
        body: "Roles, dates, stacks and outcomes are structured records. The page reads like a document and updates like a database, with each role carrying the systems it actually shipped.",
      },
      {
        title: "A frame that behaves like an OS window",
        body: "A thin chrome, a timezone clock and a floating nav give the site a desktop-app calm. The furniture is consistent, so the content can change without the page feeling different.",
      },
      {
        title: "Theme and language as tokens",
        body: "One palette expressed twice — warm paper and near-black — with the same components and type scale. Locale is a switch on a typed dictionary, not a second codebase.",
      },
      {
        title: "Make the next step obvious",
        body: "Schedule a call sits at the top of the page, and every section ends near a way to start a conversation.",
      },
    ],
    features: [
      {
        title: "Experience & studies",
        body: "Roles, dates, stacks and outcomes presented as a readable, structured record.",
      },
      {
        title: "Technical blog",
        body: "Long-form writing on the systems and problems behind the work.",
      },
      {
        title: "Gallery",
        body: "A visual index of interfaces and experiments, separate from the written case studies.",
      },
      {
        title: "Skills map",
        body: "Technical skills grouped by domain rather than listed as a wall of logos.",
      },
      {
        title: "Meeting scheduler",
        body: "A booking path at the top of the page, with timezone-aware context.",
      },
      {
        title: "Trilingual & themed",
        body: "English, Chinese and French across light and dark presentations.",
      },
    ],
    stack: [
      { group: "Front end", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { group: "Content", items: ["Structured data", "Blog", "Gallery", "i18n dictionary"] },
      { group: "Delivery", items: ["Vercel", "Custom domain", "Scheduling integration", "Theme tokens"] },
    ],
    outcomes: [
      { value: "3", label: "Languages", note: "English, Chinese, French" },
      { value: "2", label: "Themes", note: "Warm light and near-black" },
      { value: "1", label: "Click to book", note: "Scheduling from the first screen" },
      { value: "Live", label: "Custom domain", note: "ezraodyn.runs-on.dev" },
    ],
    gallery: [
      {
        type: "image",
        src: "/work/portfolio-light.webp",
        alt: "Portfolio site in light theme",
        caption: "Light theme — warm paper, thin chrome, work experience as the spine.",
      },
      {
        type: "image",
        src: "/work/portfolio-dark.webp",
        alt: "Portfolio site in dark theme",
        caption: "Dark theme — the same components and type scale, a different register.",
      },
    ],
  },
];

export const lab: {
  name: string;
  kind: string;
  body: string;
  poster: string;
  cta: string;
  href?: string;
}[] = [
  {
    name: "ezzdev.keys",
    kind: "NATIVE MACOS / SWIFTUI",
    body: "A control surface for an IROK FE87 RGB keyboard — theme editor, lighting effects, calibration studio and profiles, built natively because the device deserved a real tool.",
    href: "/work/ezzdev#inside-the-build",
    poster: "/work/keys-03.webp",
    cta: "READ_THE_BUILD( )",
  },
  {
    name: "vvay.",
    kind: "COMMERCE CONCEPT / WEB",
    body: "A single-scroll product page for a flagship phone: dark editorial composition, one device, one argument. An exploration in how little a storefront needs to say.",
    poster: "/work/vvay-poster.webp",
    cta: "CONCEPT_STUDY( )",
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getNextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
};

export const sectors = ["All", "Commerce", "Platform", "Publication", "Personal"] as const;
