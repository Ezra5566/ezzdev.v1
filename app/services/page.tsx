import type { Metadata } from "next";

import { projects } from "../../lib/work";
import ServicesClient, { type ServicesPrefill } from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services — Web Development, Commerce & Design | Ezra Odyn",
  description:
    "Web development, commerce platforms, product design, technical SEO and media — priced in tiers and briefed through an interactive quote builder.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services — Web Development, Commerce & Design",
    description:
      "Web development, commerce platforms, product design, technical SEO and media — priced in tiers and briefed through an interactive quote builder.",
    url: "/services",
    images: [
      {
        url: "/work/og/ezzdev.jpg",
        width: 1200,
        height: 630,
        alt: "Ezra Odyn — services",
      },
    ],
  },
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{
    ref?: string;
    service?: string;
    complexity?: string;
  }>;
}) {
  const params = await searchParams;
  const project = params.ref
    ? projects.find((entry) => entry.slug === params.ref)
    : undefined;

  const prefill: ServicesPrefill = {
    reference: project ? { slug: project.slug, name: project.name } : null,
    service: params.service ?? "",
    complexity: params.complexity ?? "",
  };

  return <ServicesClient prefill={prefill} />;
}
