import { getPublishedArticles } from "../../lib/articles";
import { SITE_URL, STUDIO_EMAIL } from "../../lib/site";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export function GET() {
  const articles = [...getPublishedArticles()].sort((a, b) =>
    a.date < b.date ? 1 : -1
  );

  const items = articles
    .map((article) => {
      const url = `${SITE_URL}/${article.slug}`;
      return [
        "<item>",
        `<title>${escape(article.title)}</title>`,
        `<link>${url}</link>`,
        `<guid isPermaLink="true">${url}</guid>`,
        `<description>${escape(article.description)}</description>`,
        `<category>${escape(article.category)}</category>`,
        `<pubDate>${new Date(`${article.date}T00:00:00Z`).toUTCString()}</pubDate>`,
        "</item>",
      ].join("");
    })
    .join("");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    "<title>EzzDev — articles</title>",
    `<link>${SITE_URL}</link>`,
    "<description>Long-form writing on software architecture, AI systems, security and the work behind them.</description>",
    "<language>en</language>",
    `<managingEditor>${STUDIO_EMAIL} (Ezra Odyn)</managingEditor>`,
    `<atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    `<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    items,
    "</channel>",
    "</rss>",
  ].join("");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
