"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Design Consultation",
    desc: "Our engineers review your drawings, application requirements, and material spec. We advise on profile optimisation and material selection.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-8 h-8">
        <rect x="6" y="8" width="28" height="24" />
        <path d="M12 16 L28 16" /><path d="M12 21 L28 21" /><path d="M12 26 L20 26" />
        <circle cx="30" cy="30" r="6" fill="none" />
        <path d="M28 30 L32 30 M30 28 L30 32" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Tooling & Setup",
    desc: "In-house tool sets are designed and machined. First-article samples are produced and approved before any production run commences.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-8 h-8">
        <circle cx="20" cy="20" r="8" /><circle cx="20" cy="20" r="3" />
        <path d="M20 6 L20 10" /><path d="M20 30 L20 34" />
        <path d="M6 20 L10 20" /><path d="M30 20 L34 20" />
        <path d="M9.4 9.4 L12.2 12.2" /><path d="M27.8 27.8 L30.6 30.6" />
        <path d="M30.6 9.4 L27.8 12.2" /><path d="M12.2 27.8 L9.4 30.6" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Production Run",
    desc: "High-speed rollforming to your exact quantity. In-line quality monitoring ensures dimensional consistency across every metre produced.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-8 h-8">
        <circle cx="10" cy="20" r="5" /><circle cx="30" cy="20" r="5" />
        <path d="M15 20 L25 20" /><path d="M5 14 L5 26" /><path d="M35 14 L35 26" />
        <path d="M15 16 Q20 12 25 16" /><path d="M15 24 Q20 28 25 24" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "QA & Delivery",
    desc: "100% dimensional inspection, material certs, and packing lists supplied. Dispatch coordinated to site or warehouse on your schedule.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-8 h-8">
        <path d="M6 20 L16 30 L34 12" /><circle cx="20" cy="20" r="14" />
      </svg>
    ),
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="bg-slate-50 dark:bg-[#111827] py-24 lg:py-32 overflow-hidden"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-8 h-px bg-blue-600" />
          <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Our Process</span>
        </div>

        <h2
          id="process-heading"
          className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white mb-20"
        >
          HOW WE WORK
        </h2>

        <div ref={ref} className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-slate-200 dark:bg-[#1F2937]" aria-hidden="true">
            <motion.div
              className="h-full bg-blue-600"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0.9, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="relative lg:px-8 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="relative z-10 w-24 h-24 mb-8 flex items-end">
                  <span className="font-display text-[7rem] leading-none text-blue-600/10 absolute bottom-0 left-0">
                    {step.number}
                  </span>
                  <div className="relative z-10 w-6 h-6 bg-blue-600 border-2 border-blue-600 flex-shrink-0 mt-auto mb-2 ml-1">
                    <div className="absolute inset-1 bg-slate-50 dark:bg-[#111827]" />
                  </div>
                </div>

                <div className="text-blue-500 mb-4">{step.icon}</div>
                <h3 className="font-display text-2xl text-slate-900 dark:text-white mb-3">{step.title}</h3>
                <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
