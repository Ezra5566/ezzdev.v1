import type { Metadata } from "next";

import LegalLayout, { type LegalSection } from "../components/LegalLayout";
import { PERSONAL_EMAIL, SITE_URL, STUDIO_EMAIL } from "../../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Ezra Odyn",
  description:
    "What this site collects, why it collects it, who it is shared with, how long it is kept and how to exercise your data rights.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy",
    description:
      "What this site collects, why, who it is shared with, and how to exercise your data rights.",
    url: "/privacy",
  },
};

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      "This site is run by EzzDev — the independent software and design studio of Ezra Odyn, based in Nairobi, Kenya. For the purposes of data protection law, EzzDev is the controller of the personal data described here.",
      `You can reach the studio at ${STUDIO_EMAIL}, or Ezra directly at ${PERSONAL_EMAIL}. A person reads both inboxes.`,
    ],
  },
  {
    heading: "What this policy covers",
    body: [
      "This policy covers this website and the enquiries, quotes and correspondence that come through it. Work delivered for a client is also governed by the agreement for that engagement, which may contain additional confidentiality and data-processing terms.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "We try to collect as little as possible. In practice that is:",
    ],
    bullets: [
      "Information you give us: your name, email address, phone or WhatsApp number, company or institution, project description, budget range, and any files or links you choose to send.",
      "Correspondence: messages you send by email, WhatsApp or the contact form, and our replies.",
      "Technical information: IP address, browser and device type, the page requested and timestamps, recorded by our hosting provider when your browser requests a page.",
    ],
  },
  {
    heading: "What we do not collect",
    body: [
      "There are no advertising trackers, no third-party analytics profiles, no session recording and no cross-site pixels on this site. We do not sell personal data, and we do not share it for anyone else's marketing.",
      "Card and mobile-money details are never entered on this site. Where a project involves payments, they are handled by the payment provider and we only see the transaction reference and status.",
    ],
  },
  {
    heading: "Cookies and local storage",
    body: [
      "This site does not set advertising or analytics cookies. It stores three small preferences in your browser: your chosen theme, your chosen language, and — only on the admin page — a session flag that keeps you signed in until the tab is closed. These stay on your device and are not sent to us.",
    ],
  },
  {
    heading: "Why we use your information",
    body: [
      "We rely on the following legal bases, depending on the context:",
    ],
    bullets: [
      "To answer an enquiry or prepare a quote — your consent, and the steps needed before entering a contract.",
      "To deliver and support work you have commissioned — performance of our contract with you.",
      "To keep the site secure, prevent abuse and fix faults — our legitimate interest in running a safe service.",
      "To meet tax, accounting and other legal obligations — compliance with the law.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "We share personal data only with service providers that help us run the studio, and only as far as needed:",
    ],
    bullets: [
      "Vercel — website hosting and delivery.",
      "Microsoft Outlook — email correspondence.",
      "Meta / WhatsApp — only when you choose to contact us there, subject to WhatsApp's own terms.",
      "Payment and accounting providers — for invoices and receipts.",
      "Professional advisers, or authorities where the law requires it.",
    ],
  },
  {
    heading: "International transfers",
    body: [
      "Some providers process data outside Kenya, including in the European Union and the United States. Where that happens we rely on the provider's contractual safeguards and standard data-protection clauses.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "Enquiries that do not become projects are kept for up to 24 months so we can pick the conversation back up. Client records, invoices and contracts are kept for seven years to satisfy tax and accounting rules. Hosting logs are retained for a short period, typically no more than 30 days.",
      "When data is no longer needed, it is deleted or anonymised.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Subject to applicable law, you can ask to see the personal data we hold about you, have it corrected or deleted, restrict or object to how it is used, receive a portable copy, or withdraw consent you previously gave. Withdrawing consent does not affect processing that already happened.",
      "Write to either address above and we will respond within 30 days. If you are not satisfied, you can complain to the Office of the Data Protection Commissioner in Kenya, or to your local supervisory authority.",
    ],
  },
  {
    heading: "Security",
    body: [
      "Traffic to this site is encrypted in transit. Access to studio systems is limited to the people who need it, protected by strong authentication and kept up to date. No system is perfectly secure, but if a breach affects your data we will notify you and the relevant authority as the law requires.",
    ],
  },
  {
    heading: "Children",
    body: [
      "This site and the studio's services are aimed at adults and organisations. We do not knowingly collect data from anyone under 18. If you believe a child has sent us personal data, contact us and we will delete it.",
    ],
  },
  {
    heading: "Automated decisions",
    body: [
      "We do not make decisions about you by automated means, and we do not profile visitors for advertising.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      `If this policy changes, the new version will be published here with a new date. Material changes affecting work in progress will also be communicated directly. This version was published on 7 December 2026 and applies to ${SITE_URL.replace(
        /^https?:\/\//,
        ""
      )}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      label="// LEGAL — PRIVACY"
      title="PRIVACY_POLICY"
      intro="A short, honest account of what this site knows about you, why it knows it, and how to make it forget."
      updated="7 DECEMBER 2026"
      sections={sections}
    />
  );
}
