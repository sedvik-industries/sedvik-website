"use client";

import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/lib/site";
import { openQuoteModal, trackEvent } from "@/lib/analytics";

const stats = [
  { value: COMPANY.stats.yearsExperience, label: "Years Experience" },
  { value: COMPANY.stats.machinesDelivered, label: "Machines Delivered" },
  { value: "Global", label: "Exports" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label="Hero"
    >
      {/* Factory photo background — priority LCP image with explicit sizes */}
      <div className="absolute inset-0">
        <Image
          src="/factory.jpg"
          alt="Sedvik Industries roll forming machine production floor in Peenya, Bangalore"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
          quality={80}
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black"
          aria-hidden="true"
        />
      </div>

      {/* Content — painted immediately (no opacity:0 delay hurting LCP) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-blue-500" aria-hidden="true" />
          <span className="text-blue-300 text-xs font-bold tracking-[0.3em] uppercase">
            Peenya, Bangalore · Est. 1986 · COPRA Germany Roll Tooling
          </span>
        </div>

        <h1 className="font-display leading-none mb-6">
          <span className="block text-[clamp(4.5rem,20vw,18rem)] tracking-tight text-white leading-[0.88]">
            SED<span className="text-blue-500">VIK</span>
          </span>
          <span className="block text-[clamp(2rem,11vw,10rem)] text-blue-500 tracking-[0.1em] leading-[0.92]">
            INDUSTRIES
          </span>
          <span className="sr-only">
            {" "}— Precision Roll Forming Machine Manufacturers &amp; Custom Cold-Formed Metal Sections in Bangalore, India
          </span>
        </h1>

        <p className="text-white/85 text-lg lg:text-xl max-w-2xl mb-10 leading-relaxed">
          Precision cold roll forming machine manufacturers in Bangalore for roofing, highway guard
          rails, automotive sections, rolling shutters, solar mounting, and greenhouse channels.
          Designed with COPRA software. Delivered worldwide.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => {
              trackEvent("cta_click", {
                cta_label: "Request a Quote",
                trigger_location: "hero_primary",
              });
              openQuoteModal({ trigger: "hero_primary" });
            }}
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-px"
          >
            Request a Quote
          </button>
          <Link
            href="/machines"
            onClick={() =>
              trackEvent("cta_click", {
                cta_label: "Explore Machines",
                trigger_location: "hero_secondary",
              })
            }
            className="inline-block border border-white/40 hover:border-blue-400 text-white font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-px backdrop-blur-sm"
          >
            Explore Machines
          </Link>
          <Link
            href="/products"
            onClick={() =>
              trackEvent("cta_click", {
                cta_label: "Explore Products",
                trigger_location: "hero_tertiary",
              })
            }
            className="inline-block border border-white/30 hover:border-blue-400 text-white/90 hover:text-white font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-px backdrop-blur-sm"
          >
            Explore Products
          </Link>
        </div>
      </div>

      {/* Stat bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {stats.map((stat) => (
              <div key={stat.label} className="py-5 px-4 sm:px-8 text-center">
                <div className="font-display text-3xl lg:text-4xl text-white">
                  {stat.value}
                </div>
                <div className="text-white/70 text-xs tracking-widest uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
