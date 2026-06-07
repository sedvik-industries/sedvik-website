"use client";

import Link from "next/link";
import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { products } from "@/lib/products";

/* ── Per-product SVG cross-section illustrations ── */
function ProfileIcon({ slug }: { slug: string }) {
  const icons: Record<string, ReactNode> = {

    /* Custom Rollforming Sections — multi-profile showcase */
    "custom-rollforming-sections": (
      <svg viewBox="0 0 160 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[160px]">
        {/* C-channel */}
        <path d="M10 12 L10 58 L40 58" />
        <path d="M10 12 L40 12" />
        {/* Z-section */}
        <path d="M55 12 L85 12 L85 40 L115 40 L115 58" strokeLinecap="square" />
        {/* Hat channel */}
        <path d="M122 58 L122 40 L132 40 L132 20 L148 20 L148 40 L158 40 L158 58" />
        <line x1="10" y1="64" x2="158" y2="64" stroke="#3B82F6" strokeWidth="0.5" strokeDasharray="3 3" />
      </svg>
    ),

    /* C Rail Festoon Sections — C-rail with trolley wheel */
    "c-rail-festoon-sections": (
      <svg viewBox="0 0 130 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[130px]">
        {/* C-rail profile */}
        <path d="M90 10 L20 10 L20 60 L90 60" />
        <path d="M85 17 L27 17 L27 53 L85 53" stroke="#3B82F6" strokeWidth="0.5" />
        {/* Trolley wheel inside rail */}
        <circle cx="55" cy="35" r="10" stroke="#3B82F6" strokeWidth="1.2" />
        <circle cx="55" cy="35" r="4"  stroke="#3B82F6" strokeWidth="1" />
        {/* Cable lines */}
        <line x1="55" y1="45" x2="55" y2="60" stroke="#3B82F6" strokeWidth="0.8" strokeDasharray="3 2" />
        <line x1="55" y1="60" x2="40" y2="68" stroke="#3B82F6" strokeWidth="0.8" strokeDasharray="3 2" />
        <line x1="55" y1="60" x2="70" y2="68" stroke="#3B82F6" strokeWidth="0.8" strokeDasharray="3 2" />
      </svg>
    ),

    /* Solar Mounting Sections — angled panel on C-channel */
    "solar-mounting-sections": (
      <svg viewBox="0 0 150 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="round" className="w-full h-full max-w-[150px]">
        {/* Ground rail */}
        <line x1="10" y1="62" x2="140" y2="62" strokeWidth="2" />
        {/* Two C-channel uprights */}
        <path d="M30 62 L30 38 L22 38" strokeLinecap="square" />
        <path d="M30 62 L30 38 L38 38" strokeLinecap="square" />
        <path d="M100 62 L100 26 L92 26" strokeLinecap="square" />
        <path d="M100 62 L100 26 L108 26" strokeLinecap="square" />
        {/* Solar panel surface */}
        <line x1="28" y1="37" x2="102" y2="25" strokeWidth="2.5" />
        {/* Panel cell lines */}
        <line x1="46" y1="34" x2="47" y2="28" stroke="#3B82F6" strokeWidth="0.8" />
        <line x1="63" y1="32" x2="64" y2="26" stroke="#3B82F6" strokeWidth="0.8" />
        <line x1="80" y1="30" x2="81" y2="24" stroke="#3B82F6" strokeWidth="0.8" />
        {/* Sun rays */}
        <circle cx="130" cy="18" r="6" stroke="#3B82F6" strokeWidth="1" />
        <line x1="130" y1="8"  x2="130" y2="5"  stroke="#3B82F6" strokeWidth="1" />
        <line x1="138" y1="10" x2="140" y2="8"  stroke="#3B82F6" strokeWidth="1" />
        <line x1="140" y1="18" x2="143" y2="18" stroke="#3B82F6" strokeWidth="1" />
      </svg>
    ),

    /* Security Fencing — vertical palisade bars with top spikes */
    "security-fencing": (
      <svg viewBox="0 0 150 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="round" className="w-full h-full max-w-[150px]">
        {/* Top and bottom rails */}
        <line x1="8"  y1="20" x2="142" y2="20" strokeWidth="2" />
        <line x1="8"  y1="54" x2="142" y2="54" strokeWidth="2" />
        {/* Palisade uprights with pointed tops */}
        {[18, 36, 54, 72, 90, 108, 126].map((x) => (
          <g key={x}>
            <line x1={x} y1="20" x2={x} y2="62" />
            <polygon points={`${x},8 ${x-5},20 ${x+5},20`} fill="#1D6BE5" opacity="0.7" />
          </g>
        ))}
      </svg>
    ),

    /* Weather Strip — thin seal profile cross-section */
    "weather-strip": (
      <svg viewBox="0 0 150 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[150px]">
        {/* Door/frame edge */}
        <rect x="8" y="10" width="18" height="50" />
        {/* Steel carrier strip */}
        <rect x="26" y="22" width="50" height="8" strokeWidth="2" />
        <rect x="26" y="22" width="50" height="8" fill="#1D6BE5" fillOpacity="0.08" />
        {/* Rubber seal bulb */}
        <ellipse cx="100" cy="26" rx="22" ry="12" stroke="#3B82F6" strokeWidth="1.5" />
        <ellipse cx="100" cy="26" rx="12" ry="6"  stroke="#3B82F6" strokeWidth="0.6" />
        {/* Seal lip */}
        <path d="M76 26 Q68 35 60 40 Q55 43 55 50" stroke="#3B82F6" strokeWidth="1.2" strokeLinecap="round" />
        {/* Compression arrows */}
        <line x1="128" y1="26" x2="120" y2="26" stroke="#3B82F6" strokeWidth="0.8" markerEnd="url(#a)" />
        <line x1="8"   y1="26" x2="16"  y2="26" stroke="#3B82F6" strokeWidth="0.8" />
      </svg>
    ),

    /* CNC Wiper Sections — guideway with wiper scraper */
    "cnc-machines-wiper-sections": (
      <svg viewBox="0 0 150 70" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[150px]">
        {/* Machine guideway base */}
        <rect x="10" y="42" width="130" height="16" />
        {/* Dovetail rail on top */}
        <path d="M10 42 L25 28 L125 28 L140 42" />
        <path d="M25 28 L30 22 L120 22 L125 28" stroke="#3B82F6" strokeWidth="0.8" />
        {/* Wiper carrier block */}
        <rect x="55" y="10" width="40" height="18" strokeWidth="2" />
        <rect x="57" y="12" width="36" height="14" stroke="#3B82F6" strokeWidth="0.5" />
        {/* Wiper blade tip */}
        <path d="M55 28 L48 34 L55 34" strokeLinecap="round" />
        <path d="M95 28 L102 34 L95 34" strokeLinecap="round" />
        {/* Swarf particles being wiped */}
        <circle cx="36" cy="32" r="2" fill="#3B82F6" opacity="0.5" />
        <circle cx="42" cy="28" r="1.5" fill="#3B82F6" opacity="0.4" />
        <circle cx="30" cy="36" r="1" fill="#3B82F6" opacity="0.3" />
      </svg>
    ),

    /* Steel Window Frames GI — four-pane window */
    "steel-window-frames-gi": (
      <svg viewBox="0 0 110 80" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[110px]">
        {/* Outer frame */}
        <rect x="8" y="8" width="94" height="64" strokeWidth="2" />
        {/* Inner frame reveal */}
        <rect x="13" y="13" width="84" height="54" stroke="#3B82F6" strokeWidth="0.6" />
        {/* Vertical mullion */}
        <line x1="55" y1="8"  x2="55" y2="72" strokeWidth="2" />
        {/* Horizontal transom */}
        <line x1="8"  y1="40" x2="102" y2="40" strokeWidth="2" />
        {/* Glazing shimmer lines */}
        <line x1="22" y1="18" x2="48" y2="36" stroke="#3B82F6" strokeWidth="0.5" opacity="0.5" />
        <line x1="62" y1="18" x2="88" y2="36" stroke="#3B82F6" strokeWidth="0.5" opacity="0.5" />
      </svg>
    ),

    /* Metal Door Frame — door frame with handle */
    "metal-door-frame": (
      <svg viewBox="0 0 100 85" fill="none" stroke="#1D6BE5" strokeWidth="2" strokeLinecap="square" className="w-full h-full max-w-[100px]">
        {/* Outer frame */}
        <path d="M14 80 L14 8 L86 8 L86 80" />
        {/* Inner reveal */}
        <path d="M20 80 L20 14 L80 14 L80 80" stroke="#3B82F6" strokeWidth="0.6" />
        {/* Frame section detail left */}
        <rect x="10" y="8" width="10" height="72" stroke="#3B82F6" strokeWidth="0.4" />
        {/* Frame section detail right */}
        <rect x="80" y="8" width="10" height="72" stroke="#3B82F6" strokeWidth="0.4" />
        {/* Door handle */}
        <circle cx="72" cy="46" r="3" stroke="#3B82F6" strokeWidth="1.2" />
        <line x1="72" y1="43" x2="72" y2="38" stroke="#3B82F6" strokeWidth="1.2" />
        {/* Floor line */}
        <line x1="6" y1="80" x2="94" y2="80" strokeWidth="1.5" />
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
            PRODUCTS BUILT TO YOUR EXACT REQUIREMENT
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
