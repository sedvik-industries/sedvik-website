import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { getMachine } from "@/lib/machines";
import { getProduct } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";
import { blogPostSchema } from "@/lib/schema";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};

  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: post.shortTitle,
      description: post.description,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const relatedMachines = post.relatedMachineSlugs
    .map((slug) => getMachine(slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const relatedProducts = post.relatedProductSlugs
    .map((slug) => getProduct(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={blogPostSchema(post)} />
      <Navbar lightBg />
      <QuoteModal />

      <main id="main-content" className="bg-white dark:bg-[#0A0A0A] min-h-screen">
        {/* Breadcrumb */}
        <div className="border-b border-slate-200 dark:border-[#1F2937] pt-20">
          <nav
            aria-label="Breadcrumb"
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-gray-400 font-mono"
          >
            <Link href="/" className="hover:text-blue-600 dark:hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-blue-600 dark:hover:text-white transition-colors">
              Engineering Guides
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 dark:text-gray-200" aria-current="page">
              {post.shortTitle}
            </span>
          </nav>
        </div>

        <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          {/* Header */}
          <header className="border-b border-slate-200 dark:border-[#1F2937] pb-10 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-gray-400 mb-4">
              <span className="text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider">
                {post.category}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>Published {post.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <time dateTime={post.updatedAt}>Last Updated {post.updatedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`/blog/${post.slug}.md`}
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Markdown View
              </a>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl text-slate-900 dark:text-white leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              {post.description}
            </p>

            {/* Author Box (E-E-A-T) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937] p-4">
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {post.author.name} - {post.author.role}
                </div>
                <div className="text-xs text-slate-600 dark:text-gray-400 mt-0.5">
                  {post.author.credentials}
                </div>
              </div>
              <RequestQuoteButton
                trigger={`blog_header_${post.slug}`}
                label="Consult an Engineer"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors whitespace-nowrap"
              />
            </div>
          </header>

          {/* Direct Answer Block (Optimized for AI Overviews & LLM Extraction) */}
          <section
            aria-label="Executive Summary"
            className="mb-12 border-l-4 border-blue-600 bg-blue-50/60 dark:bg-blue-950/20 p-6 lg:p-8"
          >
            <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-blue-700 dark:text-blue-400 mb-3">
              Direct Engineering Answer
            </h2>
            <p className="text-slate-800 dark:text-gray-100 text-base lg:text-lg leading-relaxed">
              {post.quickAnswer}
            </p>
          </section>

          {/* Key Takeaways */}
          <section className="mb-14 border border-slate-200 dark:border-[#1F2937] p-6 lg:p-8">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white mb-4">
              KEY TAKEAWAYS
            </h2>
            <ul className="space-y-3 text-slate-700 dark:text-gray-300 text-sm lg:text-base">
              {post.keyTakeaways.map((tk) => (
                <li key={tk} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 bg-blue-600 flex-shrink-0" aria-hidden="true" />
                  <span>{tk}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Body Sections */}
          <div className="space-y-14">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-5">
                <h2 className="font-display text-3xl lg:text-5xl text-slate-900 dark:text-white leading-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p
                    key={para.slice(0, 40)}
                    className="text-slate-700 dark:text-gray-300 text-base leading-relaxed"
                  >
                    {para}
                  </p>
                ))}

                {sec.bullets && (
                  <ul className="space-y-3 pt-2">
                    {sec.bullets.map((b) => (
                      <li
                        key={b.slice(0, 35)}
                        className="flex items-start gap-3 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed"
                      >
                        <span
                          className="mt-2 w-2 h-2 bg-blue-600 flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="my-6">
                    <p className="md:hidden text-[11px] font-mono text-slate-500 dark:text-gray-400 mb-1.5">
                      Swipe table horizontally →
                    </p>
                    <div className="overflow-x-auto border border-slate-200 dark:border-[#1F2937]">
                    <table className="w-full text-left text-sm border-collapse">
                      <caption className="text-left px-4 py-3 text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-gray-400 bg-slate-50 dark:bg-[#111827] border-b border-slate-200 dark:border-[#1F2937]">
                        {sec.table.caption}
                      </caption>
                      <thead className="bg-slate-100 dark:bg-[#111827] border-b border-slate-200 dark:border-[#1F2937]">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th
                              key={h}
                              scope="col"
                              className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-gray-200"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-[#1F2937]">
                        {sec.table.rows.map((row, idx) => (
                          <tr
                            key={idx}
                            className="hover:bg-slate-50 dark:hover:bg-[#111827]/40 align-top"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-relaxed ${
                                  cIdx === 0
                                    ? "font-semibold text-slate-900 dark:text-white"
                                    : "text-slate-700 dark:text-gray-300"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Related Machines & Products */}
          {(relatedMachines.length > 0 || relatedProducts.length > 0) && (
            <section className="mt-16 pt-12 border-t border-slate-200 dark:border-[#1F2937]">
              <h2 className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white mb-6">
                RELATED SEDVIK MACHINES &amp; SECTIONS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedMachines.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/machines/${m.slug}`}
                    className="border border-slate-200 dark:border-[#1F2937] p-5 hover:border-blue-600 transition-colors block"
                  >
                    <div className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                      Roll Forming Machine
                    </div>
                    <div className="font-display text-2xl text-slate-900 dark:text-white">
                      {m.name}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-gray-400 mt-1">
                      {m.tagline}
                    </div>
                  </Link>
                ))}
                {relatedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className="border border-slate-200 dark:border-[#1F2937] p-5 hover:border-blue-600 transition-colors block"
                  >
                    <div className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                      Roll Formed Product
                    </div>
                    <div className="font-display text-2xl text-slate-900 dark:text-white">
                      {p.name}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-gray-400 mt-1">
                      {p.tagline}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Article FAQs */}
        {post.faqs.length > 0 && (
          <FaqSection
            faqs={post.faqs}
            title="ARTICLE FREQUENTLY ASKED QUESTIONS"
            eyebrow="Quick Answers"
            id="article-faq"
          />
        )}

        {/* More Guides */}
        <section className="py-16 border-t border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#111827]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white mb-8">
              MORE ENGINEERING GUIDES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-[#1F2937] p-6 hover:border-blue-600 transition-colors block"
                >
                  <span className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    {other.category}
                  </span>
                  <h3 className="font-display text-2xl text-slate-900 dark:text-white mt-2 mb-2">
                    {other.shortTitle}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-gray-400 line-clamp-3">
                    {other.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
