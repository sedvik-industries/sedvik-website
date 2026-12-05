import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import JsonLd from "@/components/JsonLd";
import RollFormingEstimator from "@/components/RollFormingEstimator";
import { absoluteUrl } from "@/lib/site";
import { estimatorToolSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Roll Forming Machine & Coil Weight Calculator (Free Engineering Tool)",
  description:
    "Free online roll forming estimator by Sedvik Industries: calculate coil weight per metre (kg/m), annual steel tonnage, required forming stations, and recommended motor HP for MS, GI, SS, and High-Strength Steel profiles.",
  alternates: { canonical: absoluteUrl("/tools/roll-forming-estimator") },
  openGraph: {
    title: "Roll Forming Line & Coil Calculator | Sedvik Industries",
    description:
      "Instantly estimate roll forming stations, drive horsepower, and coil weight per metre for your custom metal section.",
    url: absoluteUrl("/tools/roll-forming-estimator"),
    type: "website",
  },
};

export default function EstimatorToolPage() {
  return (
    <>
      <JsonLd data={estimatorToolSchema()} />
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
              Roll Forming Estimator
            </span>
          </nav>
        </div>

        <section className="border-b border-slate-200 dark:border-[#1F2937] py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Free Engineering Calculator
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white leading-none mb-4">
              ROLL FORMING LINE &amp; COIL WEIGHT ESTIMATOR
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-base lg:text-lg max-w-3xl leading-relaxed">
              Calculate strip weight per metre (kg/m), annual steel tonnage, estimated forming
              station count, and recommended drive horsepower for Mild Steel, GI, Stainless Steel,
              High-Strength Steel, and Aluminium profiles.
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RollFormingEstimator />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
