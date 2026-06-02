"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

// Must exactly match the Hero stat bar so the invisible placeholder
// reproduces the same mt-auto flex push, putting the h1 at the same y.
const stats = [
  { value: "38+", label: "Years Experience" },
  { value: "300+", label: "Machines Delivered" },
  { value: "Global", label: "Exports" },
];

// Module-level flag: survives React StrictMode's double-invocation in dev,
// which would otherwise cancel the fade-out timeout in the cleanup.
let _introStarted = false;

export default function IntroOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Already started (StrictMode second call, or HMR re-mount) — bail out.
    if (_introStarted) return;
    // Already shown this session — bail out.
    if (sessionStorage.getItem("sedvik-intro-shown")) return;

    _introStarted = true;
    sessionStorage.setItem("sedvik-intro-shown", "1");

    setVisible(true);
    document.documentElement.style.overflow = "hidden";

    // No clearTimeout in cleanup — let it fire naturally.
    // setState on an unmounted component is a safe no-op in React 18.
    setTimeout(() => setVisible(false), 1800);
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        // Restore scroll only after the overlay is fully gone so the
        // scrollbar reappearance never coincides with visible content.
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
          {/* Same grid as hero — black lines on light, white on dark */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(#000000 1px, transparent 1px), linear-gradient(90deg, #000000 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative h-full flex flex-col">

            {/* Content — every class matches the hero's content div */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="font-display leading-none mb-8"
              >
                <span className="block text-[clamp(5rem,22vw,20rem)] tracking-tight text-slate-900 dark:text-white leading-[0.88]">
                  SEDVIK
                </span>
                <span className="block text-[clamp(2rem,12vw,11rem)] text-blue-600 tracking-[0.1em] leading-[0.92]">
                  INDUSTRIES
                </span>
              </motion.h1>
            </div>

            {/* Invisible stat bar — mt-auto anchors content to top, mirroring hero */}
            <div
              className="relative z-10 mt-auto border-t border-slate-200 dark:border-[#1F2937] invisible select-none"
              aria-hidden="true"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-[#1F2937]">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="py-5 px-4 sm:px-8 text-center"
                    >
                      <div className="font-display text-3xl lg:text-4xl">
                        {stat.value}
                      </div>
                      <div className="text-xs tracking-widest uppercase mt-1">
                        {stat.label}
                      </div>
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
