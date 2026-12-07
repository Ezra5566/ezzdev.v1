import type { Metadata } from "next";

const title = "Selected Work — Case Studies | Ezra Odyn";
const description =
  "Five products built end to end: a publication, two commerce platforms, an institution system and a personal site. Each case study covers the brief, the constraints, the build and what shipped.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    url: "/work",
    title,
    description,
    images: [
      {
        url: "/work/og/ezzdev.jpg",
        width: 1200,
        height: 630,
        alt: "Selected work — Ezra Odyn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/work/og/ezzdev.jpg"],
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
