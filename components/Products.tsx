"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { products } from "@/lib/products";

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
          <div className="lg:text-right space-y-2">
            <p className="text-slate-600 dark:text-gray-400 text-sm max-w-xs leading-relaxed">
              From standard rollforming sections to highly sophisticated custom profiles - designed using COPRA software and manufactured in-house at Bangalore.
            </p>
            <Link
              href="/products"
              className="inline-block text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase hover:underline"
            >
              View Full Product Catalog →
            </Link>
          </div>
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 dark:bg-[#1F2937]"
        >
          {products.map((product, i) => (
            <motion.article
              key={product.slug}
              initial={{ opacity: 0.9, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative bg-white dark:bg-[#0A0A0A] hover:bg-slate-50 dark:hover:bg-[#0d1117] transition-colors duration-300"
            >
              {/* Border glow on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-blue-600/40 transition-all duration-300 pointer-events-none z-10" />

              <Link href={`/products/${product.slug}`} className="block h-full">

                {/* ── Photo area ── */}
                <div className={`relative w-full h-52 overflow-hidden ${
                  product.slug === "security-fencing" || product.slug === "weather-strip" || product.slug === "cnc-machines-wiper-sections" || product.slug === "custom-rollforming-sections" || product.slug === "c-rail-festoon-sections" || product.slug === "metal-door-frame" || product.slug === "interior-partition-sections"
                    ? "bg-white"
                    : "bg-slate-100 dark:bg-[#111827]"
                }`}>
                  {product.image ? (
                    <>
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className={`grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105 ${
                          product.slug === "security-fencing" || product.slug === "weather-strip" || product.slug === "cnc-machines-wiper-sections" || product.slug === "custom-rollforming-sections" || product.slug === "c-rail-festoon-sections" || product.slug === "metal-door-frame" || product.slug === "interior-partition-sections"
                            ? "object-contain object-center"
                            : "object-cover object-center"
                        }`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      {/* Subtle dark overlay that lightens on hover */}
                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors duration-300" />
                    </>
                  ) : (
                    /* Gradient placeholder for products without a photo */
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-slate-100 to-blue-900/10 dark:from-blue-950/60 dark:via-[#0d1117] dark:to-blue-900/20 flex items-center justify-center">
                      <span className="text-blue-500/30 font-display text-6xl tracking-widest select-none">
                        {product.name.charAt(0)}
                      </span>
                    </div>
                  )}

                </div>

                {/* ── Text content ── */}
                <div className="p-6">
                  <h3 className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed mb-5">
                    {product.tagline}
                  </p>

                  <span className="text-blue-600 dark:text-blue-500 text-xs font-bold tracking-widest uppercase flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
                    View Product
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
