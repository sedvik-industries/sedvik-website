"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { machines } from "@/lib/machines";

export default function Machines() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="machines"
      className="bg-slate-50 dark:bg-[#080808] py-24 lg:py-32"
      aria-labelledby="machines-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-8 h-px bg-blue-600" />
          <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">
            Our Machines
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <h2
            id="machines-heading"
            className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white max-w-2xl"
          >
            ROLL FORMING MACHINES FOR EVERY APPLICATION
          </h2>
          <p className="text-slate-500 dark:text-gray-500 text-sm max-w-xs leading-relaxed lg:text-right">
            From standard structural rollforming to specialist automotive, greenhouse, and HVAC duct machines — designed using COPRA software and built in Bangalore.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-[#1F2937]"
        >
          {machines.map((machine, i) => (
            <motion.article
              key={machine.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative bg-white dark:bg-[#0A0A0A] hover:bg-slate-50 dark:hover:bg-[#0d1117] transition-colors duration-300"
            >
              {/* Border glow on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-blue-600/40 transition-all duration-300 pointer-events-none z-10" />

              <Link href={`/machines/${machine.slug}`} className="block h-full">

                {/* ── Photo area ── */}
                <div className={`relative w-full h-52 overflow-hidden ${
                  machine.slug === "greenhouse-roll-forming-machine" || machine.slug === "door-frame-roll-forming-machine"
                    ? "bg-[#0A0A0A]"
                    : "bg-slate-100 dark:bg-[#111827]"
                }`}>
                  <Image
                    src={machine.image}
                    alt={machine.name}
                    fill
                    className={`grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105 ${
                      machine.slug === "greenhouse-roll-forming-machine" || machine.slug === "door-frame-roll-forming-machine"
                        ? "object-contain object-center"
                        : "object-cover"
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors duration-300" />

                </div>

                {/* ── Text content ── */}
                <div className="p-6">
                  <h3 className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                    {machine.name}
                  </h3>
                  <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed mb-5">
                    {machine.tagline}
                  </p>

                  <span className="text-blue-600 dark:text-blue-500 text-xs font-bold tracking-widest uppercase flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
                    View Specifications
                    <svg
                      className="w-3 h-3"
                      viewBox="0 0 12 12"
                      fill="currentColor"
                    >
                      <path d="M6 0l6 6-6 6-1.4-1.4L9.2 7H0V5h9.2L4.6 1.4z" />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
