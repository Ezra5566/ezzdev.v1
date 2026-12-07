import type { Metadata } from "next";

import LegalLayout, { type LegalSection } from "../components/LegalLayout";
import { PERSONAL_EMAIL, STUDIO_EMAIL } from "../../lib/site";

export const metadata: Metadata = {
  title: "Terms of Service | Ezra Odyn",
  description:
    "The terms that govern use of this site and the studio's services: quotes, payment, timelines, ownership, support and liability.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service",
    description:
      "The terms that govern use of this site and the studio's services: quotes, payment, timelines, ownership, support and liability.",
    url: "/terms",
  },
};

const sections: LegalSection[] = [
  {
    heading: "These terms",
    body: [
      "This site is operated by EzzDev, the studio of Ezra Odyn in Nairobi, Kenya. By using the site or commissioning work from the studio, you agree to these terms. If you are agreeing on behalf of a company or institution, you confirm you are authorised to do so.",
      "If a signed proposal or contract conflicts with these terms, the signed document wins for that engagement.",
    ],
  },
  {
    heading: "What this site is",
    body: [
      "This site is a publication, a portfolio and a services catalogue. Case studies describe work as it stood when written; systems evolve, and details such as figures, screens and timelines may have changed since.",
      "Prices shown on the site are starting points for scoping, not binding quotations.",
    ],
  },
  {
    heading: "Quotes and proposals",
    body: [
      "A quote becomes binding only when it is issued in writing — by email or a signed proposal — and accepted by you. Written quotes are valid for 30 days unless stated otherwise.",
      "The interactive quote builder on this site is a convenience: it helps you describe what you need and gives an indicative range. It is not an offer, and it does not create a contract.",
      "Anything not listed in the agreed scope is out of scope. Adding it is a change request, quoted and approved before the work starts.",
    ],
  },
  {
    heading: "Fees and payment",
    body: [
      "Unless the proposal says otherwise, work begins on a 50% deposit, with the balance invoiced at milestones or on delivery. Invoices are payable within 14 days. Prices are quoted in Kenyan shillings or US dollars and exclude taxes unless stated.",
      "Third-party costs — domains, hosting, payment-provider fees, stock imagery, app-store fees — are either billed at cost or paid directly by you.",
      "Work may be paused while an invoice is overdue. Ownership of deliverables passes only once the agreed fees are paid in full.",
    ],
  },
  {
    heading: "Your responsibilities",
    body: [
      "You agree to provide content, access, feedback and approvals when they are needed; to hold the rights to any material you send; to ensure that material is lawful; and to nominate one person who can give final approval.",
      "Delays in any of these shift the timeline by at least the length of the delay. You are responsible for keeping credentials to accounts you own secure.",
    ],
  },
  {
    heading: "Timelines and delivery",
    body: [
      "Dates in a proposal are estimates made in good faith, not guarantees, and depend on the assumptions listed there. If something outside our control changes the plan, we will tell you early and propose a new date.",
      "Delivery is deemed accepted 14 days after handover unless you raise specific defects in writing within that period.",
    ],
  },
  {
    heading: "Revisions and changes",
    body: [
      "Each proposal states how many rounds of revision are included. Further rounds, new features, new pages or a change of direction are quoted separately. Small fixes during the revision rounds are part of the work, not an extra.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "On full payment, you own the custom deliverables created for you: your content, your brand assets, and the bespoke code and design produced for the project.",
      "The studio keeps ownership of pre-existing tools, libraries, components, patterns and know-how used across projects, and grants you a perpetual licence to use them as part of your deliverables. Open-source and third-party components remain under their own licences.",
      "Unless you ask otherwise in writing, the studio may present the finished work in its portfolio and case studies. Where a client or institution needs to stay private, the work is described without identifying details.",
    ],
  },
  {
    heading: "Third-party services",
    body: [
      "Projects often depend on providers such as Vercel, Supabase, Cloudflare, Paystack or Spree. Those services are governed by their own terms, availability and pricing. The studio is not responsible for their outages, policy changes or price increases, though we will help you respond to them.",
    ],
  },
  {
    heading: "Support and warranty",
    body: [
      "For 30 days after delivery, the studio fixes defects in the delivered scope at no charge. This covers things that do not work as specified.",
      "It does not cover new features, content changes, third-party breakage, changes made by you or another developer, or a change in your requirements. Ongoing support and maintenance can be arranged separately.",
    ],
  },
  {
    heading: "Confidentiality",
    body: [
      "Each side will keep the other's non-public information confidential and use it only for the engagement. This does not apply to information that is public, independently developed, or that must be disclosed by law.",
      "Personal data is handled as described in the privacy policy.",
    ],
  },
  {
    heading: "Liability",
    body: [
      "To the extent permitted by law, the studio's total liability arising from an engagement is limited to the fees paid for that engagement, and neither party is liable for indirect or consequential loss, lost profits, or lost data that could have been avoided by keeping backups.",
      "Nothing in these terms limits liability for fraud, for death or personal injury caused by negligence, or for any right that cannot lawfully be excluded.",
    ],
  },
  {
    heading: "Termination",
    body: [
      "Either side may end an engagement in writing. If you terminate, you pay for work completed and for third-party costs already committed; the studio will hand over what has been paid for. If the studio terminates without cause, you receive a refund for work not yet done.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of Kenya, and the courts of Nairobi have jurisdiction. Before anything formal, both sides agree to try to resolve a dispute in good faith and in writing.",
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "These terms may be updated; the current version is always published here with its date. Changes do not apply retroactively to an engagement already under way, unless both sides agree in writing.",
      `Questions about any of this go to ${STUDIO_EMAIL} or ${PERSONAL_EMAIL}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalLayout
      label="// LEGAL — TERMS"
      title="TERMS_OF_SERVICE"
      intro="How working together is structured: what a quote means, when work starts, who owns what, and what happens when something goes wrong."
      updated="7 DECEMBER 2026"
      sections={sections}
    />
  );
}
