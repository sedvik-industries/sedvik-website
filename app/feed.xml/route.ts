import { NextResponse } from "next/server";
import { blogPosts } from "@/lib/blog";
import { COMPANY, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function xmlEscape(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const items = blogPosts
    .map(
      (post) => `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${SITE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <category>${xmlEscape(post.category)}</category>
      <description>${xmlEscape(post.description)}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(COMPANY.name)} — Engineering Guides &amp; Roll Forming Insights</title>
    <link>${SITE_URL}/blog</link>
    <description>Technical comparisons, buyer's guides, and rollforming engineering insights from Sedvik Industries (Bangalore, India — Est. 1986).</description>
    <language>en-in</language>
    <lastBuildDate>${new Date("2026-12-05T00:00:00Z").toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
