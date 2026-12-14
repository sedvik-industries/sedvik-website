import { NextResponse } from "next/server";
import { blogPosts } from "@/lib/blog";
import { COMPANY, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(
    {
      version: "https://jsonfeed.org/version/1.1",
      title: `${COMPANY.name} - Engineering Guides & Comparisons`,
      home_page_url: `${SITE_URL}/blog`,
      feed_url: `${SITE_URL}/blog/index.json`,
      language: "en-IN",
      items: blogPosts.map((post) => ({
        id: `${SITE_URL}/blog/${post.slug}`,
        url: `${SITE_URL}/blog/${post.slug}`,
        markdown_url: `${SITE_URL}/blog/${post.slug}.md`,
        title: post.title,
        summary: post.description,
        quick_answer: post.quickAnswer,
        date_published: post.publishedAt,
        date_modified: post.updatedAt,
        tags: [post.category, ...post.keywords],
        authors: [{ name: post.author.name, role: post.author.role }],
      })),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  );
}
