"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const industries = [
  {
    name: "Construction",
    line: "Roofing machines, rolling shutter systems, and lock joint sections for residential and commercial projects.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-12 h-12">
        <path d="M6 42 L6 18 L24 8 L42 18 L42 42" />
        <path d="M16 42 L16 30 L32 30 L32 42" />
        <path d="M6 24 L42 24" strokeDasharray="2 3" />
        <path d="M12 18 L36 18" />
      </svg>
    ),
  },
  {
    name: "Infrastructure",
    line: "Guard rail rollforming machines for highways, expressways, and road safety barriers.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-12 h-12">
        <path d="M6 30 L42 30" /><path d="M6 24 L42 24" />
        <path d="M12 24 L12 18 L18 18" /><path d="M24 24 L24 18 L30 18" />
        <path d="M36 24 L36 18 L42 18" /><path d="M6 36 L42 36" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    name: "Agriculture",
    line: "Greenhouse channel machines producing GI profiles with 15+ year life for modern farming structures.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-12 h-12">
        <path d="M6 38 L6 22 L24 10 L42 22 L42 38" />
        <path d="M16 38 L16 28 L32 28 L32 38" />
        <path d="M24 10 L24 38" strokeDasharray="2 4" />
        <path d="M6 30 L16 30" /><path d="M32 30 L42 30" />
      </svg>
    ),
  },
  {
    name: "Architecture",
    line: "Crimping machines and lock joint curtain rod sections for interior design and façade applications.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-12 h-12">
        <rect x="8" y="10" width="32" height="28" />
        <path d="M8 20 L40 20" /><path d="M8 30 L40 30" />
        <path d="M20 10 L20 38" /><path d="M30 10 L30 38" />
      </svg>
    ),
  },
  {
    name: "Industrial",
    line: "Standard and custom rollforming machines for radiator fins, storage racks, and specialist metal sections.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-12 h-12">
        <rect x="8" y="28" width="14" height="12" /><rect x="26" y="28" width="14" height="12" />
        <path d="M15 28 L15 20 L33 20 L33 28" /><path d="M24 20 L24 12" />
        <path d="M20 12 L28 12" /><path d="M18 35 L22 35" /><path d="M30 35 L34 35" />
      </svg>
    ),
  },
];

export default function Industries() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="industries"
      className="relative bg-slate-50 dark:bg-[#111827] py-24 lg:py-32 overflow-hidden"
      aria-labelledby="industries-heading"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-600/40 to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="block w-8 h-px bg-blue-600" />
            <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Market Sectors</span>
            <span className="block w-8 h-px bg-blue-600" />
          </div>
          <h2
            id="industries-heading"
            className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white"
          >
            INDUSTRIES WE SERVE
          </h2>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200 dark:bg-[#1F2937]"
        >
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-slate-50 dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-[#0d1520] p-8 flex flex-col gap-5 transition-colors duration-300"
            >
              <div className="text-slate-400 dark:text-gray-600 group-hover:text-blue-500 transition-colors duration-300">
                {industry.icon}
              </div>
              <div>
                <h3 className="font-display text-2xl text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {industry.name}
                </h3>
                <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed">
                  {industry.line}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-600/40 to-transparent" aria-hidden="true" />
    </section>
  );
}
