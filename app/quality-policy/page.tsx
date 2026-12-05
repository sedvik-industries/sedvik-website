import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { COMPANY, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quality Policy — COPRA Engineering & Dimensional Inspection",
  description:
    "Sedvik Industries' manufacturing quality policy: COPRA Germany roll tooling simulation, in-house CNC turning, 100% dimensional inspection, and pre-dispatch coil trials in Bangalore.",
  alternates: { canonical: absoluteUrl("/quality-policy") },
};

export default function QualityPolicyPage() {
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
              QUALITY POLICY
            </h1>
            <p className="text-xs font-mono text-slate-500 dark:text-gray-400 mt-2">
              {COMPANY.name} · Peenya Industrial Area, Phase IV, Bengaluru · Est. 1986
            </p>
          </div>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <p>
              Since 1986, {COMPANY.name} has been committed to delivering cold roll forming
              machines and roll-formed steel profiles that meet demanding dimensional, structural,
              and reliability benchmarks for Indian and international OEMs.
            </p>
            <ul className="space-y-4 pt-2">
              <li className="border-l-2 border-blue-600 pl-4">
                <strong className="text-slate-900 dark:text-white">
                  Digital Tooling Verification (COPRA RF, dataM Germany):
                </strong>{" "}
                Every roll tooling design is digitally simulated for flower progression, strip edge
                strain, and springback compensation before raw steel is machined.
              </li>
              <li className="border-l-2 border-blue-600 pl-4">
                <strong className="text-slate-900 dark:text-white">
                  In-House CNC Manufacturing:
                </strong>{" "}
                Forming rolls and precision mechanical components are machined on in-house CNC
                turning centers to hold tolerances down to ±0.1 mm.
              </li>
              <li className="border-l-2 border-blue-600 pl-4">
                <strong className="text-slate-900 dark:text-white">
                  Pre-Dispatch Full Coil Trials &amp; First-Article Approval:
                </strong>{" "}
                Every machine undergoes live production trials using customer-grade steel coil at
                our Peenya, Bangalore plant with dimensional inspection reports before dispatch.
              </li>
              <li className="border-l-2 border-blue-600 pl-4">
                <strong className="text-slate-900 dark:text-white">
                  Continuous Lifecycle Support:
                </strong>{" "}
                Because all tooling is retained digitally in COPRA/CNC records, replacement rolls
                and spare parts match original tolerances years after commissioning.
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
