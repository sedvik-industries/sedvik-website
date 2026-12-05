import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Capabilities from "@/components/Capabilities";
import Products from "@/components/Products";
import Machines from "@/components/Machines";
import Industries from "@/components/Industries";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import FaqSection from "@/components/FaqSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import JsonLd from "@/components/JsonLd";
import { globalFaqs } from "@/lib/faqs";
import { blogPosts } from "@/lib/blog";
import { homepageGraphSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={homepageGraphSchema(globalFaqs)} />
      <Navbar />
      <QuoteModal />
      <main id="main-content">
        <Hero />
        <Clients />
        <Products />
        <Machines />
        <Capabilities />
        <Industries />
        <Gallery />
        <WhyUs />
        <Process />

        {/* Engineering Guides & Comparisons Preview (GEO/AEO Internal Linking Hub) */}
        <section
          id="guides"
          className="bg-slate-50 dark:bg-[#080808] py-20 lg:py-24 border-t border-slate-200 dark:border-[#1F2937]"
          aria-labelledby="guides-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
                  <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                    Engineering Insights
                  </span>
                </div>
                <h2
                  id="guides-heading"
                  className="font-display text-4xl lg:text-6xl text-slate-900 dark:text-white leading-none"
                >
                  BUYER&apos;S GUIDES &amp; COMPARISONS
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-xs font-bold tracking-widest uppercase transition-colors"
              >
                All Engineering Guides →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.slice(0, 3).map((post) => (
                <article
                  key={post.slug}
                  className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-[#1F2937] p-6 flex flex-col justify-between hover:border-blue-600/50 transition-colors"
                >
                  <div>
                    <div className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-3">
                      {post.category} · {post.readTime}
                    </div>
                    <h3 className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white leading-tight mb-3">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        {post.shortTitle}
                      </Link>
                    </h3>
                    <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                      {post.description}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase hover:underline"
                  >
                    Read Comparison →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FaqSection faqs={globalFaqs.slice(0, 6)} showViewAll />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
