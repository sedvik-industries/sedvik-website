import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import JsonLd from "@/components/JsonLd";
import { blogPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";
import { collectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Roll Forming Engineering Guides, Rankings & Buyer's Comparisons",
  description:
    "In-depth technical comparisons, manufacturer buyer's guides, and cold roll forming engineering articles by Sedvik Industries (Bangalore) — covering COPRA tooling, highway guard rails, roofing, solar mounting, and press brake comparisons.",
  alternates: {
    canonical: absoluteUrl("/blog"),
    types: {
      "application/rss+xml": absoluteUrl("/feed.xml"),
    },
  },
  openGraph: {
    title: "Engineering Guides & Roll Forming Comparisons | Sedvik Industries",
    description:
      "Data-backed buyer's guides and technical comparisons for industrial roll forming machinery and custom cold-formed metal profiles in India.",
    url: absoluteUrl("/blog"),
    type: "website",
  },
};

export default function BlogIndexPage() {
  const schema = collectionPageSchema({
    name: "Engineering Guides & Comparisons",
    description:
      "Technical comparison articles and buyer's guides on roll forming machines, COPRA roll tooling, and cold-formed metal sections by Sedvik Industries.",
    path: "/blog",
    items: blogPosts.map((p) => ({
      name: p.title,
      path: `/blog/${p.slug}`,
      description: p.description,
    })),
  });

  return (
    <>
      <JsonLd data={schema} />
      <Navbar lightBg />
      <QuoteModal />

      <main id="main-content" className="bg-white dark:bg-[#0A0A0A] min-h-screen">
        {/* Breadcrumb */}
        <div className="border-b border-slate-200 dark:border-[#1F2937] pt-20">
          <nav
            aria-label="Breadcrumb"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400 font-mono"
          >
            <Link href="/" className="hover:text-blue-600 dark:hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 dark:text-gray-200" aria-current="page">
              Engineering Guides
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
                <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                  Technical Knowledge Hub
                </span>
              </div>
              <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
                ENGINEERING GUIDES &amp; COMPARISONS
              </h1>
              <p className="text-slate-600 dark:text-gray-300 text-lg max-w-2xl leading-relaxed">
                Objective engineering comparisons, Indian manufacturer buyer&apos;s guides, and
                technical deep-dives written by Sedvik&apos;s rollforming specialists in Bangalore.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-mono">
              <a
                href="/feed.xml"
                className="border border-slate-200 dark:border-[#1F2937] px-3 py-2 text-slate-600 dark:text-gray-400 hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                RSS Feed
              </a>
              <a
                href="/llms.txt"
                className="border border-slate-200 dark:border-[#1F2937] px-3 py-2 text-slate-600 dark:text-gray-400 hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                llms.txt
              </a>
              <a
                href="/site-index.yaml"
                className="border border-slate-200 dark:border-[#1F2937] px-3 py-2 text-slate-600 dark:text-gray-400 hover:border-blue-600 hover:text-blue-600 transition-colors"
              >
                site-index.yaml
              </a>
            </div>
          </div>
        </section>

        {/* Article List */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="group border border-slate-200 dark:border-[#1F2937] p-8 flex flex-col justify-between hover:border-blue-600/50 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-gray-400 mb-4">
                    <span className="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.updatedAt}>Updated {post.updatedAt}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight mb-4">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                    {post.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-200 dark:border-[#1F2937] flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 dark:text-gray-400">
                    By <span className="text-slate-800 dark:text-gray-200 font-medium">{post.author.name}</span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase hover:underline"
                  >
                    Read Guide →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
