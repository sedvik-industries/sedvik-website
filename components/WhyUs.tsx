"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { COMPANY } from "@/lib/site";

const stats = [
  { value: COMPANY.stats.yearsExperience, label: "Years Experience" },
  { value: COMPANY.stats.machinesDelivered, label: "Machines Delivered" },
  { value: COMPANY.stats.yearsGlobalExport, label: "Years Global Export" },
  { value: COMPANY.stats.machineTypesBuilt, label: "Machine Types Built" },
];

const capabilities = [
  "COPRA software (dataM, Germany) for roll tooling design",
  "In-house CNC turning centers for precision manufacturing",
  "Experienced CAD designers using current computer technology",
  "Simple to highly sophisticated rollforming machine design",
  "Greenhouse channels with 15+ year color-coated life",
  "Embossed rolling shutters — first of its kind in India",
  "Guard rail machines to international highway standards",
  "Lock joint sections, crimping and roofing machines",
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why-us"
      className="bg-white dark:bg-[#0A0A0A] py-24 lg:py-32"
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left column */}
          <div className="lg:pr-16 lg:border-r border-slate-200 dark:border-[#1F2937]">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Why Sedvik
              </span>
            </div>

            <h2
              id="why-us-heading"
              className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white mb-12 leading-none"
            >
              THE SEDVIK ADVANTAGE
            </h2>

            {/* Stats grid — renders real values in SSR HTML for SEO & AI crawlers */}
            <div ref={ref} className="grid grid-cols-2 gap-px bg-slate-200 dark:bg-[#1F2937]">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0.9 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-[#0A0A0A] p-6"
                >
                  <div className="font-display text-4xl lg:text-5xl text-blue-600 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-slate-600 dark:text-gray-400 text-xs tracking-widest uppercase">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-slate-600 dark:text-gray-400 mt-8 leading-relaxed">
              Established in 1986, Sedvik Industries has been designing and manufacturing precision
              rollforming machines for India&apos;s most demanding industrial applications. Our
              founder brings 18+ years of experience from DEMAG AG and Tube Products of India —
              engineering excellence built into every machine we produce.
            </p>

            <div className="mt-6">
              <Link
                href="/about"
                className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase hover:underline"
              >
                Read Our Full Story &amp; Leadership Credentials →
              </Link>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:pl-16 mt-12 lg:mt-0">
            <div className="sticky top-24">
              <h3 className="font-display text-3xl text-slate-900 dark:text-white mb-8">
                TECHNICAL CAPABILITIES
              </h3>
              <ul className="space-y-0" role="list">
                {capabilities.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0.9, x: 10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.1 + i * 0.04 }}
                    className="flex items-start gap-4 py-4 border-b border-slate-200 dark:border-[#1F2937] last:border-0"
                  >
                    <span
                      className="mt-1 flex-shrink-0 w-5 h-5 bg-blue-600/10 border border-blue-600/30 flex items-center justify-center"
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
                    <span className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex gap-3 flex-wrap">
                {["Est. 1986", "COPRA Germany Tooling", "Global Exports"].map((cert) => (
                  <span
                    key={cert}
                    className="text-xs font-mono text-slate-600 dark:text-gray-400 border border-slate-200 dark:border-[#1F2937] px-3 py-1.5"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Leadership */}
        <div className="mt-24 pt-16 border-t border-slate-200 dark:border-[#1F2937]">
          <div className="flex items-center gap-3 mb-12">
            <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
              Leadership
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="flex gap-10 lg:pr-16 lg:border-r border-b lg:border-b-0 border-slate-200 dark:border-[#1F2937] pb-12 lg:pb-0">
              <div className="flex-shrink-0">
                <h3 className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white leading-none mb-2">
                  VIVEK
                  <br />
                  SHETTY
                </h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-bold tracking-[0.2em] uppercase mt-4">
                  CEO
                </p>
              </div>
              <div className="flex-1">
                <p className="text-slate-600 dark:text-gray-400 text-xs font-bold tracking-[0.3em] uppercase mb-5">
                  Experience
                </p>
                <ul className="space-y-4">
                  {["Chicago Roll Company, USA", "Shape Corporation, USA"].map((co) => (
                    <li key={co} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 bg-blue-600 rounded-full"
                        aria-hidden="true"
                      />
                      <span className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">
                        {co}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-10 lg:pl-16 pt-12 lg:pt-0">
              <div className="flex-shrink-0">
                <h3 className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white leading-none mb-2">
                  A.S.
                  <br />
                  SHETTY
                </h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-bold tracking-[0.2em] uppercase mt-4">
                  Founder
                </p>
              </div>
              <div className="flex-1">
                <p className="text-slate-600 dark:text-gray-400 text-xs font-bold tracking-[0.3em] uppercase mb-5">
                  Experience
                </p>
                <ul className="space-y-4">
                  {["DEMAG AG., Germany", "Tube Products of India", "TI Metal Sections Ltd."].map(
                    (co) => (
                      <li key={co} className="flex items-start gap-3">
                        <span
                          className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 bg-blue-600 rounded-full"
                          aria-hidden="true"
                        />
                        <span className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed">
                          {co}
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
