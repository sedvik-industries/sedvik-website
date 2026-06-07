"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { machines } from "@/lib/machines";

function MachineIcon({ slug }: { slug: string }) {
  const icons: Record<string, React.ReactNode> = {
    "standard-roll-forming-machine": (
      <svg viewBox="0 0 140 70" fill="none" stroke="#1D6BE5" strokeWidth="2" className="w-full h-full max-w-[140px]">
        <ellipse cx="48" cy="22" rx="22" ry="14" />
        <ellipse cx="48" cy="22" rx="14" ry="8" stroke="#3B82F6" strokeWidth="0.5" />
        <ellipse cx="92" cy="48" rx="22" ry="14" />
        <ellipse cx="92" cy="48" rx="14" ry="8" stroke="#3B82F6" strokeWidth="0.5" />
        <path d="M10 34 Q48 30 92 36 L130 32" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 2" />
      </svg>
    ),
    "roofing-roll-forming-machine": (
      <svg viewBox="0 0 140 60" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[140px]">
        <path d="M5 48 L22 48 L30 18 L45 18 L53 48 L70 48 L78 18 L93 18 L101 48 L118 48 L126 18 L135 18" />
        <path d="M5 52 L22 52 L30 22 L45 22 L53 52 L70 52 L78 22 L93 22 L101 52 L118 52 L126 22 L135 22" stroke="#3B82F6" strokeWidth="0.5" />
      </svg>
    ),
    "door-frame-roll-forming-machine": (
      <svg viewBox="0 0 100 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        <rect x="12" y="8" width="76" height="64" />
        <rect x="20" y="16" width="60" height="48" stroke="#3B82F6" strokeWidth="0.5" />
        <path d="M12 28 L4 28 L4 40 L12 40" />
        <path d="M88 40 L96 40 L96 52 L88 52" />
      </svg>
    ),
    "automotive-roll-forming-machine": (
      <svg viewBox="0 0 140 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="round" className="w-full h-full max-w-[140px]">
        <path d="M10 45 L30 45 L40 20 L100 20 L110 45 L130 45" />
        <path d="M30 45 Q32 55 40 55 Q48 55 50 45" />
        <path d="M90 45 Q92 55 100 55 Q108 55 110 45" />
        <path d="M40 20 L45 10 L95 10 L100 20" stroke="#3B82F6" strokeWidth="0.8" />
      </svg>
    ),
    "upvc-reinforcement-machine": (
      <svg viewBox="0 0 120 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[120px]">
        <rect x="10" y="15" width="100" height="40" />
        <rect x="18" y="23" width="84" height="24" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="10" y1="35" x2="110" y2="35" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4 3" />
        <path d="M45 15 L45 8 L75 8 L75 15" strokeWidth="1.5" />
      </svg>
    ),
    "greenhouse-roll-forming-machine": (
      <svg viewBox="0 0 140 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="round" className="w-full h-full max-w-[140px]">
        <path d="M10 55 L10 30 C10 10 130 10 130 30 L130 55" />
        <path d="M10 40 C10 22 130 22 130 40" stroke="#3B82F6" strokeWidth="0.8" strokeDasharray="5 3" />
        <line x1="70" y1="10" x2="70" y2="55" stroke="#3B82F6" strokeWidth="0.8" strokeDasharray="4 3" />
        <line x1="10" y1="55" x2="130" y2="55" />
      </svg>
    ),
    "air-ducts-roll-forming-machine": (
      <svg viewBox="0 0 140 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[140px]">
        <rect x="10" y="20" width="120" height="30" />
        <rect x="18" y="28" width="104" height="14" stroke="#3B82F6" strokeWidth="0.5" />
        <path d="M10 20 L10 12 L130 12 L130 20" strokeWidth="1.5" />
        <path d="M10 50 L10 58 L130 58 L130 50" strokeWidth="1.5" />
      </svg>
    ),
    "rolling-shutter-roll-forming-machine": (
      <svg viewBox="0 0 140 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="round" className="w-full h-full max-w-[140px]">
        <path d="M5 20 C15 10 25 10 35 20 C45 30 55 30 65 20 C75 10 85 10 95 20 C105 30 115 30 125 20" />
        <path d="M5 33 C15 23 25 23 35 33 C45 43 55 43 65 33 C75 23 85 23 95 33 C105 43 115 43 125 33" />
        <path d="M5 46 C15 36 25 36 35 46 C45 56 55 56 65 46 C75 36 85 36 95 46 C105 56 115 56 125 46" />
      </svg>
    ),
    "storage-rack-roll-forming-machine": (
      <svg viewBox="0 0 140 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[140px]">
        <line x1="20" y1="10" x2="20" y2="60" />
        <line x1="120" y1="10" x2="120" y2="60" />
        <line x1="20" y1="25" x2="120" y2="25" />
        <line x1="20" y1="42" x2="120" y2="42" />
        <line x1="20" y1="58" x2="120" y2="58" />
        <path d="M20 25 L18 22 L20 25 L22 22" stroke="#3B82F6" strokeWidth="0.8" />
        <path d="M120 25 L118 22 L120 25 L122 22" stroke="#3B82F6" strokeWidth="0.8" />
      </svg>
    ),
  };

  return <>{icons[slug] ?? null}</>;
}

export default function Machines() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="machines"
      className="bg-white dark:bg-[#0A0A0A] py-24 lg:py-32"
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
              className="group relative bg-white dark:bg-[#0A0A0A] hover:bg-slate-50 dark:hover:bg-[#0d1117] transition-all duration-300"
            >
              <div className="absolute inset-0 border border-transparent group-hover:border-blue-600/50 transition-all duration-300 pointer-events-none" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "0 0 30px rgba(29, 107, 229, 0.08) inset" }}
              />

              <Link href={`/machines/${machine.slug}`} className="block p-8 h-full">
                {/* Icon */}
                <div className="mb-6 h-16 flex items-center">
                  <MachineIcon slug={machine.slug} />
                </div>

                {/* Badge */}
                <div className="mb-4">
                  <span className="text-xs font-mono text-blue-400 bg-blue-600/10 border border-blue-600/20 px-2 py-0.5">
                    Roll Forming Machine
                  </span>
                </div>

                <h3 className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {machine.name}
                </h3>
                <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed mb-6">
                  {machine.tagline}
                </p>

                <span className="text-blue-600 dark:text-blue-500 text-xs font-bold tracking-widest uppercase group-hover:text-blue-500 dark:group-hover:text-blue-400 flex items-center gap-2">
                  View Specifications
                  <svg
                    className="w-3 h-3 translate-x-0 group-hover:translate-x-1 transition-transform"
                    viewBox="0 0 12 12"
                    fill="currentColor"
                  >
                    <path d="M6 0l6 6-6 6-1.4-1.4L9.2 7H0V5h9.2L4.6 1.4z" />
                  </svg>
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
