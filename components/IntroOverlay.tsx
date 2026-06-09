"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

// Module-level flag: survives React StrictMode's double-invocation in dev.
let _introStarted = false;

const STATS = [
  { value: "38+", label: "Years Experience" },
  { value: "300+", label: "Machines Delivered" },
  { value: "Global", label: "Exports" },
];

export default function IntroOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (_introStarted) return;
    if (sessionStorage.getItem("sedvik-intro-shown")) return;

    _introStarted = true;
    sessionStorage.setItem("sedvik-intro-shown", "1");

    setVisible(true);
    document.documentElement.style.overflow = "hidden";

    setTimeout(() => setVisible(false), 1800);
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        // Restore scroll only after fully gone — scrollbar reappearance won't
        // coincide with visible content, preventing any width-shift jump.
        document.documentElement.style.overflow = "";
      }}
    >
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[200] bg-white dark:bg-[#0A0A0A] overflow-hidden"
          aria-hidden="true"
        >
          {/* Subtle grid — matches site aesthetic */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(#000000 1px, transparent 1px), linear-gradient(90deg, #000000 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Outer shell mirrors the hero section's flex-col structure exactly */}
          <div className="relative h-full flex flex-col">

            {/*
              Content div: IDENTICAL classes to the hero's content div.
              The invisible placeholders (label, paragraph, buttons) ensure
              justify-center operates on the same total block height as the
              hero, placing the h1 at exactly the same y-position at every
              viewport size.
            */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex-1 flex flex-col justify-center">

              {/* Invisible label — same height as hero's label */}
              <div className="flex items-center gap-3 mb-6 invisible select-none" aria-hidden="true">
                <span className="block w-8 h-px bg-blue-500" />
                <span className="text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                  Peenya, Bangalore · Est. 1986
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="font-display leading-none mb-8"
              >
                <span className="block text-[clamp(5rem,22vw,20rem)] tracking-tight text-slate-900 dark:text-white leading-[0.88]">
                  SED<span className="text-blue-500">VIK</span>
                </span>
                <span className="block text-[clamp(2rem,12vw,11rem)] text-blue-600 tracking-[0.1em] leading-[0.92]">
                  INDUSTRIES
                </span>
              </motion.h1>

              {/* Invisible paragraph — same height as hero's paragraph */}
              <p
                className="text-white/70 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed invisible select-none"
                aria-hidden="true"
              >
                Custom rollforming machines for roofing, guard rails, rolling shutters,
                greenhouse sections, and more. Designed in Bangalore. Delivered worldwide.
              </p>

              {/* Invisible buttons — same height as hero's buttons */}
              <div className="flex flex-wrap gap-4 invisible select-none" aria-hidden="true">
                <span className="inline-block bg-blue-600 text-white font-bold text-sm tracking-widest uppercase px-8 py-4">
                  Explore Products
                </span>
                <span className="inline-block border border-white/30 text-white/80 font-bold text-sm tracking-widest uppercase px-8 py-4">
                  Explore Machines
                </span>
              </div>
            </div>

            {/* Invisible stat bar — same height as hero's stat bar so the section bottom aligns */}
            <div
              className="relative z-10 border-t border-slate-200 dark:border-[#1F2937] invisible select-none"
              aria-hidden="true"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-[#1F2937]">
                  {STATS.map((stat) => (
                    <div key={stat.label} className="py-5 px-4 sm:px-8 text-center">
                      <div className="font-display text-3xl lg:text-4xl">{stat.value}</div>
                      <div className="text-xs tracking-widest uppercase mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
