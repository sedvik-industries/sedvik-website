import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import JsonLd from "@/components/JsonLd";
import { COMPANY, absoluteUrl } from "@/lib/site";
import { aboutPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Sedvik Industries — Roll Forming Pioneers in Bangalore Since 1986",
  description:
    "Founded in 1986 in Peenya Industrial Area, Bangalore by A.S. Shetty (formerly DEMAG AG, Germany) and led by CEO Vivek Shetty (formerly Chicago Roll & Shape Corp, USA). 300+ custom roll forming machines delivered worldwide.",
  alternates: {
    canonical: absoluteUrl("/about"),
  },
  openGraph: {
    title: "About Sedvik Industries | Precision Roll Forming Since 1986",
    description:
      "40+ years of precision roll forming machine manufacturing in Peenya, Bangalore using COPRA Germany roll tooling and in-house CNC turning centers.",
    url: absoluteUrl("/about"),
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutPageSchema()} />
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
              About Us
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Peenya, Bangalore · Est. 1986
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-6">
              ENGINEERING ROLL FORMING EXCELLENCE SINCE 1986
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-lg lg:text-xl max-w-3xl leading-relaxed">
              Sedvik Industries designs and manufactures custom cold roll forming machines,
              COPRA-engineered roll tooling, and precision cold-formed steel sections from our
              facility in Peenya Industrial Area, Bengaluru — trusted by Volvo, JBM, Tata
              Marcopolo, Kirby (Kuwait), and global industrial manufacturers for over{" "}
              {COMPANY.stats.yearsExperience} years.
            </p>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#0D1117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-slate-200 dark:divide-[#1F2937]">
              {[
                { value: COMPANY.stats.yearsExperience, label: "Years Experience" },
                { value: COMPANY.stats.machinesDelivered, label: "Machines Delivered" },
                { value: COMPANY.stats.machineTypesBuilt, label: "Machine Types Built" },
                { value: COMPANY.stats.yearsGlobalExport, label: "Years Global Exports" },
              ].map((stat) => (
                <div key={stat.label} className="p-8">
                  <div className="font-display text-4xl lg:text-5xl text-blue-600 dark:text-blue-400">
                    {stat.value}
                  </div>
                  <div className="text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Heritage & Engineering */}
        <section className="py-16 lg:py-24 border-b border-slate-200 dark:border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white">
                GERMAN &amp; US ROLLFORMING LINEAGE, BUILT IN INDIA
              </h2>
              <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                Founded in 1986 by <strong>A.S. Shetty</strong> — who brought 18+ years of
                heavy industrial rollforming and tube-mill engineering experience from{" "}
                <strong>DEMAG AG (Germany)</strong>, <strong>Tube Products of India</strong>, and{" "}
                <strong>TI Metal Sections Ltd.</strong> — Sedvik Industries pioneered precision
                custom roll forming machinery in South India, including India&apos;s first embossed
                rolling shutter roll forming machines.
              </p>
              <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                Today, under CEO <strong>Vivek Shetty</strong> — whose international rollforming
                career includes <strong>Chicago Roll Company (USA)</strong> and{" "}
                <strong>Shape Corporation (USA)</strong> — Sedvik pairs global automotive-grade
                tooling methodology with in-house CNC turning centers and{" "}
                <strong>COPRA RF roll tooling design software (dataM, Germany)</strong>.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white">
                IN-HOUSE FACILITY &amp; CAPABILITIES
              </h2>
              <ul className="space-y-4 text-slate-600 dark:text-gray-300 text-sm lg:text-base">
                <li className="border-b border-slate-200 dark:border-[#1F2937] pb-4">
                  <strong className="text-slate-900 dark:text-white">COPRA RF Tooling Design:</strong>{" "}
                  Full flower-pattern and strip edge-strain simulation before CNC machining,
                  delivering ±0.1 mm precision on automotive and CNC wiper profiles.
                </li>
                <li className="border-b border-slate-200 dark:border-[#1F2937] pb-4">
                  <strong className="text-slate-900 dark:text-white">In-House CNC Turning Centers:</strong>{" "}
                  Complete vertical control over hardened roll concentricity, shaft tolerances, and
                  rapid spare-roll manufacturing.
                </li>
                <li className="border-b border-slate-200 dark:border-[#1F2937] pb-4">
                  <strong className="text-slate-900 dark:text-white">Full Coil-to-Part Automation:</strong>{" "}
                  Integrated decoilers, PLC/CNC servo length control, hydraulic pre/post-punching,
                  notching, embossing, and flying cut-off systems.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Pre-Dispatch Coil Trials:</strong>{" "}
                  Every machine is tested on customer-grade MS, GI, SS, or High-Strength Steel coil
                  at Peenya, Bangalore prior to domestic or export dispatch.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-16 lg:py-24 border-b border-slate-200 dark:border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-4xl lg:text-6xl text-slate-900 dark:text-white mb-12">
              LEADERSHIP TEAM
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {COMPANY.leadership.map((leader) => (
                <article
                  key={leader.name}
                  className="border border-slate-200 dark:border-[#1F2937] p-8 space-y-4"
                >
                  <div>
                    <h3 className="font-display text-4xl text-slate-900 dark:text-white">
                      {leader.name}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.2em] uppercase mt-1">
                      {leader.role}
                    </p>
                  </div>
                  <p className="text-slate-600 dark:text-gray-300 text-sm leading-relaxed">
                    {leader.bio}
                  </p>
                  <div>
                    <div className="text-xs font-bold tracking-widest uppercase text-slate-500 dark:text-gray-400 mb-2">
                      Prior Industry Experience
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {leader.credentials.map((cred) => (
                        <li
                          key={cred}
                          className="text-xs font-mono border border-slate-200 dark:border-[#1F2937] px-3 py-1.5 text-slate-700 dark:text-gray-300"
                        >
                          {cred}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA & Internal Links */}
        <section className="py-16 lg:py-20 bg-slate-50 dark:bg-[#111827]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white mb-2">
                VISIT OUR PEENYA, BANGALORE FACILITY
              </h2>
              <p className="text-slate-600 dark:text-gray-300 text-sm lg:text-base">
                {COMPANY.address.streetAddress}, {COMPANY.address.addressLocality}{" "}
                {COMPANY.address.postalCode} · {COMPANY.phoneMobile}
              </p>
            </div>
            <div className="flex flex-wrap lg:flex-nowrap gap-3 shrink-0">
              <RequestQuoteButton
                trigger="about_cta"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-6 py-4 transition-colors whitespace-nowrap"
              />
              <Link
                href="/machines"
                className="border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-800 dark:text-white text-xs font-bold tracking-widest uppercase px-6 py-4 transition-colors whitespace-nowrap"
              >
                Explore Machines
              </Link>
              <Link
                href="/products"
                className="border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-800 dark:text-white text-xs font-bold tracking-widest uppercase px-6 py-4 transition-colors whitespace-nowrap"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
