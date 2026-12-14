import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { COMPANY, SITE_URL, absoluteUrl } from "@/lib/site";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Global Roll Forming Machine Exports from India",
  description:
    "Over 20 years exporting custom cold roll forming machines from Bangalore, India to the Middle East, Africa, and Asia. Export-grade electricals (380V/415V/480V), pre-dispatch coil trials, and CNC-matched spare rolls.",
  alternates: { canonical: absoluteUrl("/exports") },
  openGraph: {
    title: "Global Roll Forming Machine Exports | Sedvik Industries India",
    description:
      "Turnkey cold roll forming lines designed in Bangalore with COPRA Germany tooling and shipped worldwide for over 20 years.",
    url: absoluteUrl("/exports"),
    type: "website",
  },
};

const exportFaqs = [
  {
    question: "Which regions does Sedvik Industries export roll forming machines to?",
    answer:
      "Sedvik Industries has exported roll forming machines and custom roll tooling for over 20 years, serving clients across the Middle East (including pre-engineered building suppliers such as Kirby in Kuwait), South and Southeast Asia, Africa, and international OEM plants.",
  },
  {
    question: "Can Sedvik supply machines wired for 380V, 415V, or 480V / 60Hz grids?",
    answer:
      "Yes. Electrical panels, PLC controls, and main drive motors are configured to the destination plant's local supply voltage and frequency (380V/50Hz, 415V/50Hz, or 480V/60Hz) and documented with full wiring schematics.",
  },
  {
    question: "How are machines tested before export shipment from Bangalore?",
    answer:
      "Every export line runs a full production trial on customer-grade steel coil at our Peenya, Bangalore factory before packing. Buyers can witness trials in person or via live video inspection and receive dimensional check sheets on first-article samples.",
  },
  {
    question: "How are replacement forming rolls supplied to overseas plants?",
    answer:
      "Because all roll profiles are stored digitally in COPRA RF and CNC-machined in-house, replacement rolls can be turned to identical original tolerances and air-freighted directly to your plant without shipping the old shaft or stand back.",
  },
];

const exportSpecs = [
  { label: "Export Track Record", value: "20+ Years Global Shipments" },
  { label: "Electrical Options", value: "380V / 415V / 480V (50Hz or 60Hz)" },
  { label: "Pre-Dispatch QA", value: "Live Coil Trial + Sample Inspection" },
  { label: "Tooling Standard", value: "COPRA RF (dataM, Germany) + CNC Rolls" },
];

export default function ExportsPage() {
  const url = absoluteUrl("/exports");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Global Roll Forming Machine Exports from India",
        description:
          "Custom cold roll forming lines engineered in Bangalore with COPRA Germany tooling, export electricals, sea-worthy crating, and international commissioning support.",
        url,
        serviceType: "Industrial Roll Forming Machine Export & Commissioning",
        provider: {
          "@id": `${SITE_URL}/#organization`,
          "@type": "Organization",
          name: COMPANY.name,
          url: SITE_URL,
        },
        areaServed: [
          { "@type": "Place", name: "Middle East" },
          { "@type": "Place", name: "Africa" },
          { "@type": "Place", name: "Asia" },
          { "@type": "Place", name: "Worldwide" },
        ],
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Global Exports", path: "/exports" },
      ]),
      faqSchema(exportFaqs),
    ],
  };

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
              Global Exports
            </span>
          </nav>
        </div>

        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                20+ Years International Delivery · Made in Bangalore
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-6">
              GLOBAL ROLL FORMING MACHINE EXPORTS
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-lg lg:text-xl max-w-3xl leading-relaxed mb-8">
              Sedvik Industries has exported custom cold roll forming lines from Peenya, Bangalore
              for over 20 years, supplying PEB manufacturers, roofing plants, and industrial
              fabricators across the Middle East (including Kirby in Kuwait), Asia, and Africa.
            </p>
            <div className="flex flex-wrap gap-4">
              <RequestQuoteButton
                trigger="exports_hero_cta"
                label="Request an Export Quotation"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
              />
              <Link
                href="/machines"
                className="border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-800 dark:text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
              >
                Browse All 12 Machines
              </Link>
            </div>
          </div>
        </section>

        {/* Export Operating Envelope */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#0D1117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-[#1F2937]">
            {exportSpecs.map((s) => (
              <div key={s.label} className="p-6">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-gray-400">
                  {s.label}
                </div>
                <div className="text-sm lg:text-base font-semibold text-slate-900 dark:text-white mt-2">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Export Process */}
        <section className="py-16 lg:py-20 border-b border-slate-200 dark:border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14">
            <div className="space-y-5">
              <h2 className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white">
                BUILT FOR OVERSEAS UPTIME
              </h2>
              <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                When a roll forming line ships thousands of kilometres from the builder&apos;s plant,
                installation cannot depend on on-site roll re-grinding or undocumented electrical
                panels. Every export machine from Sedvik goes through four mandatory checks in
                Bangalore before container loading:
              </p>
              <ul className="space-y-3 text-sm lg:text-base text-slate-700 dark:text-gray-300">
                <li className="border-l-2 border-blue-600 pl-4">
                  <strong className="text-slate-900 dark:text-white">
                    COPRA RF Tooling Sign-Off:
                  </strong>{" "}
                  Flower patterns, strip width, and springback margins are verified digitally before
                  tool steel is cut.
                </li>
                <li className="border-l-2 border-blue-600 pl-4">
                  <strong className="text-slate-900 dark:text-white">
                    Full-Speed Factory Coil Trials:
                  </strong>{" "}
                  We run your target coil gauge and grade in Peenya, record dimensional inspection
                  sheets, and host live video or on-site acceptance trials.
                </li>
                <li className="border-l-2 border-blue-600 pl-4">
                  <strong className="text-slate-900 dark:text-white">
                    Export Electrical &amp; Mechanical Standards:
                  </strong>{" "}
                  Destination voltage (380V/415V/480V, 50/60Hz), internationally available PLC and
                  bearing components, and complete English manuals.
                </li>
                <li className="border-l-2 border-blue-600 pl-4">
                  <strong className="text-slate-900 dark:text-white">
                    Sea-Worthy Packing &amp; Spare Rolls:
                  </strong>{" "}
                  Anti-rust oil coating on hardened rolls, moisture-barrier wrapping, container
                  lashing, and digital CNC records for exact drop-in spare rolls later.
                </li>
              </ul>
            </div>

            <div className="border border-slate-200 dark:border-[#1F2937] p-8 space-y-6 self-start">
              <h2 className="font-display text-3xl text-slate-900 dark:text-white">
                MOST EXPORTED MACHINE LINES
              </h2>
              <ul className="divide-y divide-slate-200 dark:divide-[#1F2937] text-sm">
                {[
                  {
                    name: "Roofing & Corrugated Sheet Lines",
                    href: "/machines/roofing-roll-forming-machine",
                    note: "GI & PPGI cladding for industrial warehouses",
                  },
                  {
                    name: "Highway Guard Rail Machines",
                    href: "/machines/guard-rail-roll-forming-machine",
                    note: "W-beam & Thrie-beam barriers (2.5–4.0 mm HSS)",
                  },
                  {
                    name: "Rolling Shutter Roll Formers",
                    href: "/machines/rolling-shutter-roll-forming-machine",
                    note: "Curved, flat, perforated, and embossed slats",
                  },
                  {
                    name: "Storage Rack & Solar C/Z Lines",
                    href: "/machines/storage-rack-roll-forming-machine",
                    note: "PLC lines with synchronized in-line punching",
                  },
                  {
                    name: "Greenhouse & HVAC Duct Lines",
                    href: "/machines/greenhouse-roll-forming-machine",
                    note: "Galvanized polyhouse channels & lock-seam ducts",
                  },
                ].map((item) => (
                  <li key={item.href} className="py-3.5 flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={item.href}
                        className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {item.name}
                      </Link>
                      <div className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                        {item.note}
                      </div>
                    </div>
                    <span className="text-blue-600 dark:text-blue-400 text-xs font-mono">→</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 text-xs text-slate-600 dark:text-gray-400">
                Export enquiries:{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {COMPANY.email}
                </a>{" "}
                · WhatsApp / Phone:{" "}
                <a
                  href={COMPANY.phoneMobileHref}
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {COMPANY.phoneMobile}
                </a>
              </div>
            </div>
          </div>
        </section>

        <FaqSection
          faqs={exportFaqs}
          title="EXPORT & SHIPPING FAQ"
          eyebrow="International Buyers"
          id="export-faq"
        />
      </main>

      <Footer />
    </>
  );
}
