import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { COMPANY, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for sedvik.com - Sedvik Industries, Peenya Industrial Area, Bangalore.",
  alternates: { canonical: absoluteUrl("/terms-of-service") },
};

export default function TermsOfServicePage() {
  return (
    <>
      <Navbar lightBg />
      <QuoteModal />
      <main id="main-content" className="bg-white dark:bg-[#0A0A0A] min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-slate-200 dark:border-[#1F2937] pb-6">
            <Link
              href="/"
              className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← Back to Home
            </Link>
            <h1 className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white mt-4">
              TERMS OF SERVICE
            </h1>
            <p className="text-xs font-mono text-slate-500 dark:text-gray-400 mt-2">
              Effective Date: December 5, 2026 · {COMPANY.name}
            </p>
          </div>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">
              1. TECHNICAL SPECIFICATIONS &amp; QUOTATIONS
            </h2>
            <p>
              All roll forming machine specifications, motor ratings, station counts, and product
              profile details published on sedvik.com are provided for engineering reference. Because
              Sedvik Industries builds custom machinery tailored to customer coil material, yield
              strength, and profile drawings, final binding specifications, pricing, and delivery
              schedules are governed exclusively by our formal written commercial quotation and
              purchase order acceptance.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">
              2. INTELLECTUAL PROPERTY
            </h2>
            <p>
              All photographs, engineering descriptions, CAD illustrations, and brand marks on this
              website belong to {COMPANY.name} unless otherwise credited. Unauthorized commercial
              reproduction is prohibited without prior written consent.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">
              3. GOVERNING LAW
            </h2>
            <p>
              These terms are governed by the laws of India, with jurisdiction in Bengaluru
              (Bangalore), Karnataka. For questions, email{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                {COMPANY.email}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
