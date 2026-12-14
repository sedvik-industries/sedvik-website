import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import JsonLd from "@/components/JsonLd";
import { machines } from "@/lib/machines";
import { absoluteUrl } from "@/lib/site";
import { collectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Roll Forming Machines Catalog - Custom & Heavy-Duty Lines",
  description:
    "Explore all 12 custom cold roll forming machine lines engineered in Bangalore by Sedvik Industries: Standard, Roofing, Corrugated, Guard Rail (W/Thrie-beam), Door Frame, Automotive, UPVC, Greenhouse, HVAC Ducts, Rolling Shutter, Noise Barrier & Storage Rack lines.",
  alternates: {
    canonical: absoluteUrl("/machines"),
  },
  openGraph: {
    title: "Roll Forming Machines Catalog | Sedvik Industries Bangalore",
    description:
      "COPRA-designed, PLC-automated cold roll forming machines manufactured in Peenya, Bangalore for India and global exports.",
    url: absoluteUrl("/machines"),
    type: "website",
  },
};

export default function MachinesIndexPage() {
  const schema = collectionPageSchema({
    name: "Roll Forming Machines",
    description:
      `Complete catalog of ${machines.length} precision cold roll forming machine lines engineered by Sedvik Industries in Bangalore, India.`,
    path: "/machines",
    items: machines.map((m) => ({
      name: m.name,
      path: `/machines/${m.slug}`,
      description: m.tagline,
    })),
  });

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
              Roll Forming Machines
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
                <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                  {machines.length} Machine Lines · COPRA Germany Tooling
                </span>
              </div>
              <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
                ROLL FORMING MACHINES
              </h1>
              <p className="text-slate-600 dark:text-gray-300 text-lg max-w-2xl leading-relaxed">
                Fully automatic PLC-controlled cold roll forming machines engineered in Peenya,
                Bangalore for mild steel, GI, stainless steel, colour-coated coil, and high-strength
                steel (0.3 mm to 4.0 mm).
              </p>
            </div>
            <RequestQuoteButton
              trigger="machines_hub_hero"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors whitespace-nowrap"
            />
          </div>
        </section>

        {/* Machine Grid */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-[#1F2937] border border-slate-200 dark:border-[#1F2937]">
              {machines.map((machine) => (
                <article
                  key={machine.slug}
                  className="group bg-white dark:bg-[#0A0A0A] hover:bg-slate-50 dark:hover:bg-[#0d1117] transition-colors flex flex-col"
                >
                  <Link href={`/machines/${machine.slug}`} className="flex flex-col h-full">
                    <div
                      className={`relative w-full h-56 overflow-hidden ${
                        [
                          "greenhouse-roll-forming-machine",
                          "upvc-reinforcement-machine",
                          "air-ducts-roll-forming-machine",
                        ].includes(machine.slug)
                          ? "bg-white"
                          : "bg-slate-100 dark:bg-[#111827]"
                      }`}
                    >
                      <Image
                        src={machine.image}
                        alt={`${machine.name} manufactured by Sedvik Industries Bangalore`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`${
                          [
                            "greenhouse-roll-forming-machine",
                            "upvc-reinforcement-machine",
                            "air-ducts-roll-forming-machine",
                          ].includes(machine.slug)
                            ? "object-contain object-center p-2"
                            : "object-cover object-center"
                        } group-hover:scale-105 transition-transform duration-500`}
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h2 className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                        {machine.name}
                      </h2>
                      <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                        {machine.tagline}
                      </p>
                      <dl className="mt-auto pt-4 border-t border-slate-200 dark:border-[#1F2937] grid grid-cols-2 gap-2 text-xs mb-5">
                        {machine.specs.slice(0, 4).map((s) => (
                          <div key={s.label}>
                            <dt className="text-slate-500 dark:text-gray-500 uppercase tracking-wider">
                              {s.label}
                            </dt>
                            <dd className="font-mono text-slate-800 dark:text-gray-200">
                              {s.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase">
                        View Full Specifications →
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Machine Comparison Table for AEO/GEO */}
        <section className="py-16 border-t border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#0D1117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white mb-6">
              QUICK SPECIFICATION COMPARISON MATRIX
            </h2>
            <p className="md:hidden text-[11px] font-mono text-slate-500 dark:text-gray-400 mb-2">
              Swipe table horizontally →
            </p>
            <div className="overflow-x-auto border border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#0A0A0A]">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 dark:bg-[#111827] border-b border-slate-200 dark:border-[#1F2937]">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                      Machine Line
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                      Material
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                      Key Spec / Gauge
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                      Profile / Output
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#1F2937]">
                  {machines.map((m) => {
                    const mat = m.specs.find((s) => s.label === "Material")?.value || "Steel Coil";
                    const specEntry = m.specs.find((s) =>
                      ["Gauge", "Tolerance", "Stations", "Power"].includes(s.label)
                    );
                    const keySpec = specEntry
                      ? `${specEntry.label}: ${specEntry.value}`
                      : "Custom Engineered";
                    const profileEntry = m.specs.find((s) =>
                      ["Profile", "Sections"].includes(s.label)
                    );
                    const rawProfile = profileEntry
                      ? profileEntry.value
                      : m.tagline.replace(/^(High-speed|Heavy-duty|Dedicated|Precision)\s+/i, "");
                    const profile =
                      rawProfile.charAt(0).toUpperCase() + rawProfile.slice(1);
                    return (
                      <tr key={m.slug} className="hover:bg-slate-50 dark:hover:bg-[#111827]/50">
                        <td className="px-4 py-3 font-medium">
                          <Link
                            href={`/machines/${m.slug}`}
                            className="text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            {m.name}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-gray-300">{mat}</td>
                        <td className="px-4 py-3 font-mono text-slate-700 dark:text-gray-300">
                          {keySpec}
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-gray-300">{profile}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
