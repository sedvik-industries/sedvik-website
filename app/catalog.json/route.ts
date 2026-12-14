import { NextResponse } from "next/server";
import { COMPANY, SITE_URL } from "@/lib/site";
import { machines } from "@/lib/machines";
import { products } from "@/lib/products";
import { industries } from "@/lib/industries";
import { blogPosts } from "@/lib/blog";
import { glossaryTerms } from "@/lib/glossary";
import { globalFaqs } from "@/lib/faqs";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(
    {
      schema_version: "1.1",
      generated_for: SITE_URL,
      last_updated: "2026-12-05",
      organization: COMPANY,
      endpoints: {
        sitemap: `${SITE_URL}/sitemap.xml`,
        robots: `${SITE_URL}/robots.txt`,
        llms_txt: `${SITE_URL}/llms.txt`,
        llms_full_txt: `${SITE_URL}/llms-full.txt`,
        site_index_yaml: `${SITE_URL}/site-index.yaml`,
        rss_feed: `${SITE_URL}/feed.xml`,
        blog_json: `${SITE_URL}/blog/index.json`,
        estimator_tool: `${SITE_URL}/tools/roll-forming-estimator`,
        exports: `${SITE_URL}/exports`,
      },
      machines: machines.map((m) => ({
        ...m,
        url: `${SITE_URL}/machines/${m.slug}`,
        markdown_url: `${SITE_URL}/machines/${m.slug}.md`,
        image_url: `${SITE_URL}${m.image}`,
      })),
      products: products.map((p) => ({
        ...p,
        url: `${SITE_URL}/products/${p.slug}`,
        markdown_url: `${SITE_URL}/products/${p.slug}.md`,
        image_url: p.image ? `${SITE_URL}${p.image}` : null,
      })),
      industries: industries.map((i) => ({
        slug: i.slug,
        name: i.name,
        url: `${SITE_URL}/industries/${i.slug}`,
        tagline: i.tagline,
        specs: i.specs,
      })),
      guides: blogPosts.map((b) => ({
        slug: b.slug,
        title: b.title,
        category: b.category,
        url: `${SITE_URL}/blog/${b.slug}`,
        markdown_url: `${SITE_URL}/blog/${b.slug}.md`,
        updated_at: b.updatedAt,
        quick_answer: b.quickAnswer,
      })),
      glossary: glossaryTerms.map((g) => ({
        term: g.term,
        category: g.category,
        url: `${SITE_URL}/glossary#${g.slug}`,
        definition: g.definition,
      })),
      faqs: globalFaqs,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    }
  );
}
