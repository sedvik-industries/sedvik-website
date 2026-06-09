import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import { getMachine, machines } from "@/lib/machines";

export function generateStaticParams() {
  return machines.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const machine = getMachine(params.slug);
  if (!machine) return {};
  return {
    title: `${machine.name} | Sedvik Industries`,
    description: machine.tagline,
  };
}

export default function MachinePage({ params }: { params: { slug: string } }) {
  const machine = getMachine(params.slug);
  if (!machine) notFound();

  return (
    <>
      <Navbar />
      <QuoteModal />

      <main className="bg-white dark:bg-[#0A0A0A] min-h-screen">

        {/* ── Breadcrumb ── */}
        <div className="border-b border-slate-200 dark:border-[#1F2937] pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-slate-500 dark:text-gray-500 font-mono">
            <Link href="/" className="hover:text-blue-600 dark:hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/#machines" className="hover:text-blue-600 dark:hover:text-white transition-colors">Machines</Link>
            <span>/</span>
            <span className="text-slate-700 dark:text-gray-300">{machine.name}</span>
          </div>
        </div>

        {/* ── Machine Hero ── */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" />
              <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Roll Forming Machines</span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
              {machine.name.toUpperCase()}
            </h1>
            <p className="text-slate-500 dark:text-gray-400 text-lg lg:text-xl max-w-2xl leading-relaxed">
              {machine.tagline}
            </p>
          </div>
        </section>

        {/* ── Machine Image ── */}
        <div className="border-b border-slate-200 dark:border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className={`relative w-full h-64 sm:h-80 lg:h-[420px] overflow-hidden ${
              machine.slug === "greenhouse-roll-forming-machine" || machine.slug === "door-frame-roll-forming-machine"
                ? "bg-[#0A0A0A]"
                : "bg-slate-100 dark:bg-[#111827]"
            }`}>
              <Image
                src={machine.image}
                alt={machine.name}
                fill
                className={
                  machine.slug === "greenhouse-roll-forming-machine" || machine.slug === "door-frame-roll-forming-machine"
                    ? "object-contain object-center"
                    : "object-cover"
                }
                priority
              />
            </div>
          </div>
        </div>

        {/* ── Main Content ── */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

              {/* Left — Description, Features, Applications */}
              <div className="lg:col-span-2 space-y-14">

                {/* Overview */}
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="block w-6 h-px bg-blue-600" />
                    <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Overview</span>
                  </div>
                  <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-base lg:text-lg">
                    {machine.description}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="block w-6 h-px bg-blue-600" />
                    <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Key Features</span>
                  </div>
                  <ul className="space-y-4" role="list">
                    {machine.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-4">
                        <span className="mt-0.5 flex-shrink-0 w-5 h-5 bg-blue-600/10 border border-blue-600/30 flex items-center justify-center">
                          <svg className="w-3 h-3 text-blue-500" viewBox="0 0 12 12" fill="currentColor">
                            <path d="M10.28 1.28L3.989 8.575 1.695 6.28A1 1 0 00.281 7.695l3 3a1 1 0 001.414 0l7-8a1 1 0 10-1.414-1.414z" />
                          </svg>
                        </span>
                        <span className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applications */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="block w-6 h-px bg-blue-600" />
                    <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Applications</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {machine.applications.map((app) => (
                      <span
                        key={app}
                        className="text-xs font-mono text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#111827] px-4 py-2 hover:border-blue-600/40 hover:text-blue-600 dark:hover:text-gray-200 transition-colors"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right — Specs + CTA */}
              <div className="space-y-8 lg:sticky lg:top-24 self-start">

                {/* Specifications */}
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="block w-6 h-px bg-blue-600" />
                    <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Specifications</span>
                  </div>
                  <div className="border border-slate-200 dark:border-[#1F2937]">
                    {machine.specs.map((spec, i) => (
                      <div
                        key={spec.label}
                        className={`flex ${i < machine.specs.length - 1 ? "border-b border-slate-200 dark:border-[#1F2937]" : ""}`}
                      >
                        <span className="w-2/5 px-4 py-3 text-xs text-slate-500 dark:text-gray-500 uppercase tracking-widest border-r border-slate-200 dark:border-[#1F2937] flex items-center">
                          {spec.label}
                        </span>
                        <span className="w-3/5 px-4 py-3 text-sm text-slate-900 dark:text-white font-mono">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA panel */}
                <div className="border border-slate-200 dark:border-[#1F2937] p-6 space-y-4">
                  <h3 className="font-display text-xl text-slate-900 dark:text-white">GET A CUSTOM QUOTE</h3>
                  <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed">
                    Need custom specifications or a profile drawing reviewed? Our engineering team in Bangalore will respond with a detailed proposal.
                  </p>
                  <RequestQuoteButton
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-widest uppercase py-4 transition-colors duration-200"
                    label="Request a Quote"
                  />
                  <a
                    href="tel:+919880593093"
                    className="block w-full border border-slate-200 dark:border-[#1F2937] hover:border-blue-600/50 text-slate-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white font-bold text-sm tracking-widest uppercase py-3 transition-colors duration-200 text-center"
                  >
                    +91-9880593093
                  </a>
                  <a
                    href="mailto:sedvikind@gmail.com"
                    className="block text-center text-xs text-slate-400 dark:text-gray-600 hover:text-blue-500 transition-colors"
                  >
                    sedvikind@gmail.com
                  </a>
                </div>

                {/* Trust signals */}
                <div className="flex flex-wrap gap-2">
                  {["Est. 1986", "COPRA Certified", "Made in India"].map((t) => (
                    <span key={t} className="text-xs font-mono text-slate-500 dark:text-gray-500 border border-slate-200 dark:border-[#1F2937] px-3 py-1.5">
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ── Bottom back link ── */}
        <div className="border-t border-slate-200 dark:border-[#1F2937] py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/#machines"
              className="flex items-center gap-2 text-slate-500 dark:text-gray-500 hover:text-blue-600 dark:hover:text-white text-sm font-bold tracking-widest uppercase transition-colors"
            >
              <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor">
                <path d="M6 12L0 6l6-6 1.4 1.4L2.8 7H12V5H2.8l4.6-4.6L6 0 0 6l6 6z" />
              </svg>
              Back to Machines
            </Link>
          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}
