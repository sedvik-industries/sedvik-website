import { NextResponse } from "next/server";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const post = getBlogPost(params.slug);
  if (!post) {
    return new NextResponse("Not found", { status: 404 });
  }

  const lines: string[] = [
    "---",
    `title: ${JSON.stringify(post.title)}`,
    `slug: ${JSON.stringify(post.slug)}`,
    `canonical_url: ${JSON.stringify(`${SITE_URL}/blog/${post.slug}`)}`,
    `category: ${JSON.stringify(post.category)}`,
    `author: ${JSON.stringify(`${post.author.name} (${post.author.role})`)}`,
    `published_at: ${JSON.stringify(post.publishedAt)}`,
    `updated_at: ${JSON.stringify(post.updatedAt)}`,
    `keywords: [${post.keywords.map((k) => JSON.stringify(k)).join(", ")}]`,
    "---",
    "",
    `# ${post.title}`,
    "",
    `> **Quick Answer:** ${post.quickAnswer}`,
    "",
    "## Key Takeaways",
    ...post.keyTakeaways.map((t) => `- ${t}`),
    "",
  ];

  for (const sec of post.sections) {
    lines.push(`## ${sec.heading}`, "");
    for (const p of sec.paragraphs) {
      lines.push(p, "");
    }
    if (sec.bullets) {
      for (const b of sec.bullets) {
        lines.push(`- ${b}`);
      }
      lines.push("");
    }
    if (sec.table) {
      lines.push(`| ${sec.table.headers.join(" | ")} |`);
      lines.push(`| ${sec.table.headers.map(() => "---").join(" | ")} |`);
      for (const row of sec.table.rows) {
        lines.push(`| ${row.join(" | ")} |`);
      }
      lines.push("");
    }
  }

  if (post.faqs.length > 0) {
    lines.push("## Frequently Asked Questions", "");
    for (const faq of post.faqs) {
      lines.push(`### ${faq.question}`, "", faq.answer, "");
    }
  }

  lines.push(
    "---",
    `Source: [Sedvik Industries](${SITE_URL}/blog/${post.slug}) — Peenya Industrial Area, Bengaluru, India (Est. 1986).`
  );

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
