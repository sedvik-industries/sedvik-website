"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const capabilities = [
  {
    title: "Machine Design",
    desc: "Custom rollforming machine design from simple to highly sophisticated systems, tailored to your profile.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-10 h-10">
        <rect x="6" y="8" width="28" height="24" />
        <path d="M12 16 L28 16" /><path d="M12 21 L28 21" /><path d="M12 26 L20 26" />
        <circle cx="34" cy="34" r="8" fill="none" />
        <path d="M31 34 L37 34 M34 31 L34 37" />
      </svg>
    ),
  },
  {
    title: "COPRA Roll Tooling",
    desc: "Roll tooling designed using COPRA software from dataM, Germany - the global standard for rollforming.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-10 h-10">
        <circle cx="24" cy="24" r="10" /><circle cx="24" cy="24" r="4" />
        <path d="M24 6 L24 14 M24 34 L24 42 M6 24 L14 24 M34 24 L42 24" />
        <path d="M11.5 11.5 L17 17 M31 31 L36.5 36.5 M36.5 11.5 L31 17 M17 31 L11.5 36.5" />
      </svg>
    ),
  },
  {
    title: "CNC Manufacturing",
    desc: "In-house CNC turning centers for precision component manufacture and complete quality control.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-10 h-10">
        <rect x="8" y="14" width="32" height="22" /><circle cx="24" cy="25" r="6" />
        <path d="M8 20 L4 20 M40 20 L44 20" /><path d="M8 30 L4 30 M40 30 L44 30" />
        <path d="M18 14 L18 10 L30 10 L30 14" />
      </svg>
    ),
  },
  {
    title: "Metal Sections",
    desc: "Associated metal sections: greenhouse channels, embossed shutters, gutter sections, and lock joint tubes.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-10 h-10">
        <path d="M6 36 L6 20 L18 20 L18 36" /><path d="M18 28 L30 28 L30 36" />
        <path d="M30 32 L42 32 L42 36" /><path d="M6 36 L42 36" />
      </svg>
    ),
  },
  {
    title: "Global Export",
    desc: "Rollforming machines designed and exported to clients worldwide across 20+ years of global operations.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-10 h-10">
        <circle cx="24" cy="24" r="18" />
        <path d="M24 6 C18 12 18 36 24 42 M24 6 C30 12 30 36 24 42" />
        <path d="M6 24 L42 24" /><path d="M8 16 L40 16 M8 32 L40 32" />
      </svg>
    ),
  },
];

export default function Capabilities() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="capabilities"
      className="bg-slate-50 dark:bg-[#111827] py-24 border-y border-slate-200 dark:border-[#1F2937]"
      aria-labelledby="capabilities-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">
            What We Do
          </span>
          <span className="flex-1 h-px bg-slate-200 dark:bg-[#1F2937]" />
        </div>

        <h2
          id="capabilities-heading"
          className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white mb-16"
        >
          CORE CAPABILITIES
        </h2>

        {/* Cards */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200 dark:bg-[#1F2937]"
        >
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0.9, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-slate-50 dark:bg-[#111827] p-8 hover:bg-slate-100 dark:hover:bg-[#0d1520] transition-colors duration-300 cursor-default"
            >
              {/* Blue left border on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom" />

              <div className="text-slate-400 dark:text-gray-500 group-hover:text-blue-500 transition-colors duration-300 mb-6">
                {cap.icon}
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-base mb-3 tracking-wide">
                {cap.title}
              </h3>
              <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed">
                {cap.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
