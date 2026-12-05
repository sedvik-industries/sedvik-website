"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { COMPANY } from "@/lib/site";

const clients = COMPANY.notableClients.map((name) => ({ name }));
const doubled = [...clients, ...clients];

export default function Clients() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      ref={ref}
      className="bg-slate-50 dark:bg-[#080808] border-y border-slate-200 dark:border-[#1F2937] py-14"
      aria-label="Our clients"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0.9, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3"
        >
          <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
          <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
            Trusted By
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0.9, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="font-display text-4xl lg:text-5xl text-slate-900 dark:text-white mt-3"
        >
          COMPANIES WE&apos;VE WORKED WITH
        </motion.h2>
      </div>

      {/* Reduced-motion accessible static grid vs marquee */}
      {prefersReducedMotion ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-4">
          {clients.map((client) => (
            <div
              key={client.name}
              className="px-6 py-4 border border-slate-200 dark:border-[#1F2937] font-display text-2xl text-slate-600 dark:text-gray-400"
            >
              {client.name}
            </div>
          ))}
        </div>
      ) : (
        <div className="relative overflow-hidden" aria-hidden="true">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 dark:from-[#080808] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 dark:from-[#080808] to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex gap-0"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {doubled.map((client, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center px-10 py-5 border-r border-slate-200 dark:border-[#1F2937] group"
              >
                <span className="font-display text-2xl lg:text-3xl text-slate-500 dark:text-gray-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-300 whitespace-nowrap tracking-wide">
                  {client.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Semantic list for screen readers & crawlers */}
      <div className="sr-only">
        <ul>
          {clients.map((c) => (
            <li key={c.name}>{c.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
