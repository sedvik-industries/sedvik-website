"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const stats = [
  { value: "38+", label: "Years Experience" },
  { value: "300+", label: "Machines Delivered" },
  { value: "Global", label: "Exports" },
];

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label="Hero"
    >
      {/* ── Factory photo background ── */}
      <div className="absolute inset-0">
        <Image
          src="/factory.jpg"
          alt="Sedvik Industries roll forming machine production floor"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        {/* Multi-layer overlay for legibility */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
        {/* Bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="block w-8 h-px bg-blue-500" />
          <span className="text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
            Peenya, Bangalore · Est. 1986
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.2 }}
          className="font-display leading-none mb-8"
        >
          <span className="block text-[clamp(5rem,22vw,20rem)] tracking-tight text-white leading-[0.88]">
            SED<span className="text-blue-500">VIK</span>
          </span>
          <span className="block text-[clamp(2rem,12vw,11rem)] text-white tracking-[0.1em] leading-[0.92]">
            INDUSTRIES
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
          className="text-white/70 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed"
        >
          Custom rollforming machines for roofing, guard rails, rolling shutters,
          greenhouse sections, and more. Designed in Bangalore. Delivered worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.55 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#products"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-px"
          >
            Explore Products
          </a>
          <a
            href="#machines"
            className="inline-block border border-white/30 hover:border-blue-500 text-white/80 hover:text-white font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-px backdrop-blur-sm"
          >
            Explore Machines
          </a>
        </motion.div>
      </div>

      {/* ── Stat bar ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="relative z-10 border-t border-white/10 bg-black/40 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="py-5 px-4 sm:px-8 text-center">
                <div className="font-display text-3xl lg:text-4xl text-white">{stat.value}</div>
                <div className="text-white/40 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
