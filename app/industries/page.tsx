import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import JsonLd from "@/components/JsonLd";
import { industries } from "@/lib/industries";
import { absoluteUrl } from "@/lib/site";
import { collectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Industries Served — Construction, Highway, Automotive, Solar & Agriculture",
  description:
    "Explore how Sedvik Industries engineers custom cold roll forming machines and precision steel profiles for Construction & Roofing, Highway Infrastructure, Automotive OEMs, Solar PV & Racking, and Agriculture/HVAC.",
  alternates: { canonical: absoluteUrl("/industries") },
  openGraph: {
    title: "Industries Served | Sedvik Industries Roll Forming",
    description:
      "Sector-specific roll forming solutions from Peenya, Bangalore trusted by Volvo, JBM, Tata Marcopolo, and Kirby Kuwait.",
    url: absoluteUrl("/industries"),
    type: "website",
  },
};

export default function IndustriesIndexPage() {
  const schema = collectionPageSchema({
    name: "Industries Served",
    description:
      "Industrial sectors served by Sedvik Industries' cold roll forming machinery and custom steel profile manufacturing.",
    path: "/industries",
    items: industries.map((ind) => ({
      name: ind.name,
      path: `/industries/${ind.slug}`,
      description: ind.tagline,
    })),
  });

  return (
    <>
      <JsonLd data={schema} />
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
              Industries
            </span>
          </nav>
        </div>

        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Market Sectors
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
              INDUSTRIES WE SERVE
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-lg max-w-2xl leading-relaxed">
              Engineered cold roll forming lines and custom steel profiles tailored to Indian and
              global manufacturing standards across five core industrial verticals.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((ind) => (
              <article
                key={ind.slug}
                className="border border-slate-200 dark:border-[#1F2937] p-8 flex flex-col justify-between hover:border-blue-600/50 transition-colors"
              >
                <div>
                  <h2 className="font-display text-4xl text-slate-900 dark:text-white mb-3">
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {ind.name.toUpperCase()}
                    </Link>
                  </h2>
                  <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                    {ind.tagline}
                  </p>
                  <dl className="grid grid-cols-2 gap-3 text-xs border-t border-slate-200 dark:border-[#1F2937] pt-4 mb-6">
                    {ind.specs.slice(0, 2).map((s) => (
                      <div key={s.label}>
                        <dt className="text-slate-500 dark:text-gray-500 uppercase tracking-wider">
                          {s.label}
                        </dt>
                        <dd className="font-mono text-slate-800 dark:text-gray-200 mt-0.5">
                          {s.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase hover:underline"
                >
                  Explore {ind.name} Solutions →
                </Link>
              </article>
            ))}

            {/* 6th symmetrical card — Custom OEM Sectors */}
            <article className="bg-slate-900 dark:bg-[#111827] border border-blue-600/40 p-8 flex flex-col justify-between text-white">
              <div>
                <div className="text-blue-400 text-xs font-mono uppercase tracking-[0.25em] mb-3">
                  Bespoke Engineering
                </div>
                <h2 className="font-display text-4xl text-white mb-3">
                  CUSTOM OEM &amp; SPECIALIST PROFILES
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Have a unique cross-section for railways, defence, material handling, CNC machine
                  tools, or custom industrial frames? Our Bangalore engineers design COPRA-simulated
                  lines to any CAD drawing.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/15">
                <RequestQuoteButton
                  trigger="industries_custom_card"
                  label="Submit Your Drawing"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors"
                />
                <Link
                  href="/tools/roll-forming-estimator"
                  className="border border-white/30 hover:border-blue-400 text-white text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors"
                >
                  Line Estimator →
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
