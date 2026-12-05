import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { globalFaqs } from "@/lib/faqs";
import { absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Roll Forming Machines & Metal Sections",
  description:
    "Answers to technical and commercial questions about Sedvik Industries' roll forming machines, COPRA Germany roll tooling, material gauges (0.3–4.0 mm), job work profiles, export deliveries, and quotation process.",
  alternates: {
    canonical: absoluteUrl("/faq"),
  },
  openGraph: {
    title: "FAQ | Sedvik Industries Roll Forming Machines",
    description:
      "Technical Q&A covering roll forming tolerances, COPRA tooling, machine specifications, and international exports from Bangalore.",
    url: absoluteUrl("/faq"),
    type: "website",
  },
};

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      faqSchema(globalFaqs),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
      ]),
    ],
  };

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
              FAQ
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Knowledge Base
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
              ROLL FORMING FAQ
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-lg max-w-2xl leading-relaxed">
              Direct engineering answers on Sedvik roll forming machinery, COPRA roll tooling, steel
              gauges, custom section tolerances, job work, and global export logistics.
            </p>
          </div>
        </section>

        <FaqSection faqs={globalFaqs} title="ALL QUESTIONS & ANSWERS" eyebrow="Complete Reference" id="all-faq" />

        <section className="py-16 bg-slate-50 dark:bg-[#111827] border-t border-slate-200 dark:border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white">
                HAVE A SPECIFIC PROFILE DRAWING?
              </h2>
              <p className="text-slate-600 dark:text-gray-300 text-sm mt-1">
                Send your CAD or PDF section drawing to our Peenya, Bangalore engineers for a free
                feasibility review.
              </p>
            </div>
            <RequestQuoteButton
              trigger="faq_page_cta"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
