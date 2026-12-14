import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import PrintSpecButton from "@/components/PrintSpecButton";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { getMachine, machines } from "@/lib/machines";
import { getMachineFaqs } from "@/lib/faqs";
import { machinePageSchema } from "@/lib/schema";
import { COMPANY, absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return machines.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const machine = getMachine(params.slug);
  if (!machine) return {};

  const url = absoluteUrl(`/machines/${machine.slug}`);
  const desc = `${machine.tagline}. Custom-built in Peenya, Bangalore by Sedvik Industries with COPRA Germany roll tooling and in-house CNC machining.`;

  return {
    title: `${machine.name} Manufacturer in Bangalore, India`,
    description: desc.slice(0, 160),
    alternates: { canonical: url },
    openGraph: {
      title: `${machine.name} | Sedvik Industries Bangalore`,
      description: desc,
      url,
      type: "website",
      images: [
        {
          url: absoluteUrl(machine.image),
          alt: `${machine.name} - Sedvik Industries`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${machine.name} | Sedvik Industries`,
      description: machine.tagline,
      images: [absoluteUrl(machine.image)],
    },
  };
}

export default function MachinePage({ params }: { params: { slug: string } }) {
  const machine = getMachine(params.slug);
  if (!machine) notFound();

  const faqs = getMachineFaqs(machine);
  const relatedMachines = machines
    .filter((m) => m.slug !== machine.slug)
    .slice(0, 3);

  const isContainImage = [
    "greenhouse-roll-forming-machine",
    "upvc-reinforcement-machine",
    "air-ducts-roll-forming-machine",
  ].includes(machine.slug);

  return (
    <>
      <JsonLd data={machinePageSchema(machine, faqs)} />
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
            <Link
              href="/machines"
              className="hover:text-blue-600 dark:hover:text-white transition-colors"
            >
              Machines
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 dark:text-gray-200" aria-current="page">
              {machine.name}
            </span>
          </nav>
        </div>

        {/* Machine Hero */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Roll Forming Machines · Made in Bangalore
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
              {machine.name.toUpperCase()}
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-lg lg:text-xl max-w-2xl leading-relaxed">
              {machine.tagline}
            </p>
          </div>
        </section>

        {/* Machine Image */}
        <div className="border-b border-slate-200 dark:border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div
              className={`relative w-full h-64 sm:h-80 lg:h-[420px] overflow-hidden ${
                isContainImage ? "bg-white" : "bg-slate-100 dark:bg-[#111827]"
              }`}
            >
              <Image
                src={machine.image}
                alt={`${machine.name} manufactured by Sedvik Industries in Bangalore`}
                fill
                sizes="(max-width: 1024px) 100vw, 1216px"
                className={
                  isContainImage
                    ? "object-contain object-center"
                    : "object-cover object-center"
                }
                priority
                quality={85}
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Left - Description, Features, Applications */}
              <div className="lg:col-span-2 space-y-14">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="block w-6 h-px bg-blue-600" aria-hidden="true" />
                    <h2 className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                      Overview
                    </h2>
                  </div>
                  <p className="text-slate-700 dark:text-gray-300 leading-relaxed text-base lg:text-lg">
                    {machine.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="block w-6 h-px bg-blue-600" aria-hidden="true" />
                    <h2 className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                      Key Engineering Features
                    </h2>
                  </div>
                  <ul className="space-y-4" role="list">
                    {machine.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-4">
                        <span
                          className="mt-0.5 flex-shrink-0 w-5 h-5 bg-blue-600/10 border border-blue-600/30 flex items-center justify-center"
                          aria-hidden="true"
                        >
                          <svg
                            className="w-3 h-3 text-blue-600 dark:text-blue-400"
                            viewBox="0 0 12 12"
                            fill="currentColor"
                          >
                            <path d="M10.28 1.28L3.989 8.575 1.695 6.28A1 1 0 00.281 7.695l3 3a1 1 0 001.414 0l7-8a1 1 0 10-1.414-1.414z" />
                          </svg>
                        </span>
                        <span className="text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="block w-6 h-px bg-blue-600" aria-hidden="true" />
                    <h2 className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                      Industrial Applications
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {machine.applications.map((app) => (
                      <span
                        key={app}
                        className="text-xs font-mono text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#111827] px-4 py-2"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right - Specs + CTA */}
              <aside className="space-y-8 lg:sticky lg:top-24 self-start">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="block w-6 h-px bg-blue-600" aria-hidden="true" />
                    <h2 className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                      Technical Specifications
                    </h2>
                  </div>
                  <dl className="border border-slate-200 dark:border-[#1F2937]">
                    {machine.specs.map((spec, i) => (
                      <div
                        key={spec.label}
                        className={`flex ${
                          i < machine.specs.length - 1
                            ? "border-b border-slate-200 dark:border-[#1F2937]"
                            : ""
                        }`}
                      >
                        <dt className="w-2/5 px-4 py-3 text-xs text-slate-600 dark:text-gray-400 uppercase tracking-widest border-r border-slate-200 dark:border-[#1F2937] flex items-center">
                          {spec.label}
                        </dt>
                        <dd className="w-3/5 px-4 py-3 text-sm text-slate-900 dark:text-white font-mono">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="border border-slate-200 dark:border-[#1F2937] p-6 space-y-4">
                  <h2 className="font-display text-2xl text-slate-900 dark:text-white">
                    GET A CUSTOM QUOTE
                  </h2>
                  <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed">
                    Need custom specifications or a profile drawing reviewed? Our engineering team
                    in Peenya, Bangalore will respond with a detailed proposal.
                  </p>
                  <RequestQuoteButton
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-widest uppercase py-4 transition-colors duration-200 print:hidden"
                    label="Request a Quote"
                    trigger={`machine_${machine.slug}`}
                    interest={machine.name}
                  />
                  <PrintSpecButton itemName={machine.name} itemType="machine" />
                  <a
                    href={COMPANY.phoneMobileHref}
                    className="block w-full border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white font-bold text-sm tracking-widest uppercase py-3 transition-colors duration-200 text-center"
                  >
                    {COMPANY.phoneMobile}
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="block text-center text-xs text-slate-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Est. 1986", "COPRA Germany Tooling", "Made in India"].map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-[#1F2937] px-3 py-1.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Machine FAQs */}
        <div className="print:hidden">
          <FaqSection
            faqs={faqs}
            title={`${machine.name.toUpperCase()} - FAQ`}
            eyebrow="Machine Questions"
            id="machine-faq"
          />
        </div>

        {/* Related Machines */}
        <section className="print:hidden py-16 border-t border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#0D1117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white">
                OTHER ROLL FORMING MACHINES
              </h2>
              <Link
                href="/machines"
                className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase hover:underline"
              >
                All Machines →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedMachines.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/machines/${rel.slug}`}
                  className="bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-[#1F2937] p-6 hover:border-blue-600 transition-colors block"
                >
                  <h3 className="font-display text-2xl text-slate-900 dark:text-white mb-2">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-gray-400">{rel.tagline}</p>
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
