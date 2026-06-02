"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { products } from "@/lib/products";

/* ── Per-product SVG cross-section illustrations ── */
function ProfileIcon({ slug }: { slug: string }) {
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
        <line x1="5" y1="56" x2="135" y2="56" stroke="#1F2937" strokeWidth="1" />
      </svg>
    ),
    "door-frame-roll-forming-machine": (
      <svg viewBox="0 0 100 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        <rect x="12" y="8" width="76" height="64" />
        <rect x="20" y="16" width="60" height="48" stroke="#3B82F6" strokeWidth="0.5" />
        <path d="M12 28 L4 28 L4 40 L12 40" />
        <path d="M88 40 L96 40 L96 52 L88 52" />
        <line x1="12" y1="76" x2="88" y2="76" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="12" y1="73" x2="12" y2="79" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="88" y1="73" x2="88" y2="79" stroke="#3B82F6" strokeWidth="0.5" />
      </svg>
    ),
    "roofing-crimping-machine": (
      <svg viewBox="0 0 140 60" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="round" className="w-full h-full max-w-[140px]">
        <path d="M5 30 C15 10 25 10 35 30 C45 50 55 50 65 30 C75 10 85 10 95 30 C105 50 115 50 125 30 C132 15 137 15 140 22" />
        <path d="M5 34 C15 14 25 14 35 34 C45 54 55 54 65 34 C75 14 85 14 95 34 C105 54 115 54 125 34" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="5" y1="56" x2="135" y2="56" stroke="#1F2937" strokeWidth="1" />
      </svg>
    ),
    "corrugated-sheet-making-machine": (
      <svg viewBox="0 0 140 60" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="round" className="w-full h-full max-w-[140px]">
        <path d="M5 20 C15 6 25 6 35 20 C45 34 55 34 65 20 C75 6 85 6 95 20 C105 34 115 34 125 20" />
        <path d="M5 32 C15 18 25 18 35 32 C45 46 55 46 65 32 C75 18 85 18 95 32 C105 46 115 46 125 32" stroke="#3B82F6" strokeWidth="0.5" />
        <path d="M5 44 C15 30 25 30 35 44 C45 58 55 58 65 44 C75 30 85 30 95 44" stroke="#3B82F6" strokeWidth="0.5" opacity="0.4" />
      </svg>
    ),
    "lock-joint-sections": (
      <svg viewBox="0 0 100 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        <rect x="15" y="12" width="70" height="56" />
        <rect x="20" y="17" width="60" height="46" stroke="#3B82F6" strokeWidth="0.5" />
        <path d="M15 20 L8 20 L8 26 L15 26" />
        <path d="M85 54 L92 54 L92 60 L85 60" />
        <line x1="15" y1="74" x2="85" y2="74" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="15" y1="71" x2="15" y2="77" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="85" y1="71" x2="85" y2="77" stroke="#3B82F6" strokeWidth="0.5" />
      </svg>
    ),
    "cold-formed-section": (
      <svg viewBox="0 0 100 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        <path d="M75 10 L20 10 L20 70 L75 70" />
        <path d="M70 17 L27 17 L27 63 L70 63" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="10" y1="40" x2="20" y2="40" stroke="#3B82F6" strokeWidth="0.5" strokeDasharray="2 2" />
      </svg>
    ),
    "c-rail-festoon-system": (
      <svg viewBox="0 0 120 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[120px]">
        <path d="M85 15 L25 15 L25 65 L85 65" />
        <path d="M80 22 L32 22 L32 58 L80 58" stroke="#3B82F6" strokeWidth="0.5" />
        <circle cx="55" cy="40" r="8" stroke="#3B82F6" strokeWidth="0.8" />
        <circle cx="55" cy="40" r="3" stroke="#3B82F6" strokeWidth="0.8" />
        <line x1="25" y1="40" x2="32" y2="40" stroke="#3B82F6" strokeWidth="0.5" strokeDasharray="2 2" />
      </svg>
    ),
    "c-channel-solar-mounting-structure": (
      <svg viewBox="0 0 140 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[140px]">
        <path d="M38 22 L14 22 L14 48 L38 48" />
        <rect x="42" y="14" width="88" height="42" strokeWidth="1.5" />
        <line x1="62" y1="14" x2="62" y2="56" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="82" y1="14" x2="82" y2="56" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="102" y1="14" x2="102" y2="56" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="122" y1="14" x2="122" y2="56" stroke="#3B82F6" strokeWidth="0.5" />
      </svg>
    ),
    "steel-window-frames-gi": (
      <svg viewBox="0 0 100 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        <rect x="8" y="8" width="84" height="64" />
        <rect x="15" y="15" width="70" height="50" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="50" y1="8" x2="50" y2="72" strokeWidth="1.5" />
        <line x1="8" y1="40" x2="92" y2="40" strokeWidth="1.5" />
      </svg>
    ),
    "metal-door-frame": (
      <svg viewBox="0 0 100 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        <rect x="10" y="5" width="80" height="70" />
        <rect x="18" y="13" width="64" height="54" stroke="#3B82F6" strokeWidth="0.5" />
        <path d="M10 24 L4 24 L4 32 L10 32" />
        <line x1="10" y1="75" x2="90" y2="75" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="10" y1="72" x2="10" y2="78" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="90" y1="72" x2="90" y2="78" stroke="#3B82F6" strokeWidth="0.5" />
      </svg>
    ),
    "gi-window-frame": (
      <svg viewBox="0 0 100 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        <rect x="8" y="8" width="84" height="64" />
        <rect x="15" y="15" width="70" height="50" stroke="#3B82F6" strokeWidth="0.5" />
        <line x1="50" y1="8" x2="50" y2="72" strokeWidth="1.5" />
      </svg>
    ),
  };

  return <>{icons[slug] ?? null}</>;
}

export default function Products() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="products"
      className="bg-white dark:bg-[#0A0A0A] py-24 lg:py-32"
      aria-labelledby="products-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-8 h-px bg-blue-600" />
          <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">
            Our Products
          </span>
        </div>

        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <h2
            id="products-heading"
            className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white max-w-2xl"
          >
            MACHINES BUILT TO YOUR EXACT REQUIREMENT
          </h2>
          <p className="text-slate-500 dark:text-gray-500 text-sm max-w-xs leading-relaxed lg:text-right">
            From standard rollforming machines to highly sophisticated custom systems — designed using COPRA software and manufactured in-house at Bangalore.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-[#1F2937]"
        >
          {products.map((product, i) => (
            <motion.article
              key={product.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative bg-white dark:bg-[#0A0A0A] hover:bg-slate-50 dark:hover:bg-[#0d1117] transition-all duration-300"
            >
              {/* Blue glow on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-blue-600/50 transition-all duration-300 pointer-events-none" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "0 0 30px rgba(29, 107, 229, 0.08) inset" }}
              />

              <Link href={`/products/${product.slug}`} className="block p-8 h-full">
                {/* Profile illustration */}
                <div className="mb-6 h-16 flex items-center">
                  <ProfileIcon slug={product.slug} />
                </div>

                {/* Category badge */}
                <div className="mb-4">
                  <span className="text-xs font-mono text-blue-400 bg-blue-600/10 border border-blue-600/20 px-2 py-0.5">
                    {product.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed mb-6">
                  {product.tagline}
                </p>

                <span className="text-blue-600 dark:text-blue-500 text-xs font-bold tracking-widest uppercase group-hover:text-blue-500 dark:group-hover:text-blue-400 flex items-center gap-2">
                  View Product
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
