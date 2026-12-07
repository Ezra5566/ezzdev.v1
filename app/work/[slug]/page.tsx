import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getNextProject, getProject, projects } from "../../../lib/work";
import { SITE_URL } from "../../../lib/site";
import CaseStudy from "./CaseStudy";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Work — Ezra Odyn" };

  const description = `${project.tagline} ${project.summary}`;
  const image = `/work/og/${project.slug}.jpg`;

  return {
    title: `${project.name} — Case Study | Ezra Odyn`,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/work/${project.slug}`,
      title: `${project.name} — Case Study`,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${project.type}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Case Study`,
      description: project.tagline,
      images: [image],
    },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — ${project.type}`,
    description: project.summary,
    url: `${SITE_URL}/work/${project.slug}`,
    image: `${SITE_URL}/work/og/${project.slug}.jpg`,
    genre: project.sector,
    inLanguage: "en",
    keywords: project.stack.flatMap((group) => group.items).join(", "),
    creator: {
      "@type": "Person",
      name: "Ezra Odyn",
      url: SITE_URL,
      jobTitle: "Software engineer & product designer",
    },
    ...(project.testimonial
      ? {
          review: {
            "@type": "Review",
            reviewBody: project.testimonial.quote,
            author: {
              "@type": "Person",
              name: project.testimonial.name,
            },
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudy project={project} nextProject={getNextProject(slug)} />
    </>
  );
}
