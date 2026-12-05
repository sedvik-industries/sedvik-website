import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import JsonLd from "@/components/JsonLd";
import { glossaryTerms } from "@/lib/glossary";
import { absoluteUrl } from "@/lib/site";
import { glossaryPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Cold Roll Forming Engineering Glossary — 20 Essential Terms",
  description:
    "Authoritative industrial engineering glossary by Sedvik Industries defining Cold Roll Forming, COPRA RF, Flower Pattern, Springback, Edge Wave, Oil Canning, W-Beam Guard Rail, Flying Cut-Off, K-Factor, and more.",
  alternates: { canonical: absoluteUrl("/glossary") },
  openGraph: {
    title: "Cold Roll Forming Engineering Glossary | Sedvik Industries",
    description:
      "Concise engineering definitions for roll forming machines, tooling software, strip defects, and metal section fabrication.",
    url: absoluteUrl("/glossary"),
    type: "website",
  },
};

export default function GlossaryPage() {
  const categories = Array.from(new Set(glossaryTerms.map((t) => t.category)));

  return (
    <>
      <JsonLd data={glossaryPageSchema(glossaryTerms)} />
      <Navbar lightBg />
      <QuoteModal />

      <main id="main-content" className="bg-white dark:bg-[#0A0A0A] min-h-screen">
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
              Engineering Glossary
            </span>
          </nav>
        </div>

        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Reference Dictionary · {glossaryTerms.length} Terms
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
              ROLL FORMING ENGINEERING GLOSSARY
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-lg max-w-2xl leading-relaxed mb-8">
              Clear, concise definitions of cold roll forming processes, COPRA tooling concepts,
              forming defects, and industrial section standards — compiled by Sedvik&apos;s Peenya,
              Bangalore engineering team.
            </p>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <a
                  key={cat}
                  href={`#cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-xs font-mono uppercase tracking-wider border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2 transition-colors"
                >
                  {cat}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {categories.map((cat) => (
              <div key={cat} id={`cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="scroll-mt-24">
                <h2 className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white mb-6 pb-3 border-b border-slate-200 dark:border-[#1F2937]">
                  {cat.toUpperCase()}
                </h2>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {glossaryTerms
                    .filter((t) => t.category === cat)
                    .map((item) => (
                      <div
                        key={item.slug}
                        id={item.slug}
                        className="border border-slate-200 dark:border-[#1F2937] p-6"
                      >
                        <dt className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white mb-2">
                          {item.term}
                        </dt>
                        <dd className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">
                          {item.definition}
                          {item.relatedPath && item.relatedLabel && (
                            <div className="mt-4">
                              <Link
                                href={item.relatedPath}
                                className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase hover:underline"
                              >
                                Learn more: {item.relatedLabel} →
                              </Link>
                            </div>
                          )}
                        </dd>
                      </div>
                    ))}
                </dl>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
