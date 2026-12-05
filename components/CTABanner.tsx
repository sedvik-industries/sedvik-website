"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { COMPANY } from "@/lib/site";
import { openQuoteModal, trackEvent } from "@/lib/analytics";

export default function CTABanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="contact"
      className="relative bg-blue-600 py-24 lg:py-32 overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0 pointer-events-none opacity-10" aria-hidden="true">
        <div
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          className="absolute inset-0"
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — CTA content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-blue-100 text-xs font-bold tracking-[0.3em] uppercase mb-4"
            >
              Get Started Today
            </motion.p>

            <motion.h2
              id="cta-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl lg:text-7xl text-white leading-none mb-6"
            >
              READY TO START YOUR PROJECT?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-blue-50 text-lg mb-10 leading-relaxed"
            >
              Share your profile drawing or machine requirement. Our engineering team in Bangalore
              will review and respond with a detailed proposal promptly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", {
                    cta_label: "Request a Quote",
                    trigger_location: "cta_banner",
                  });
                  openQuoteModal({ trigger: "cta_banner" });
                }}
                className="bg-white hover:bg-gray-100 text-blue-700 font-bold text-sm tracking-widest uppercase px-8 py-4 transition-colors duration-200"
              >
                Request a Quote
              </button>
              <a
                href={COMPANY.phoneMobileHref}
                className="inline-block border-2 border-white/70 hover:border-white text-white font-bold text-sm tracking-widest uppercase px-8 py-4 transition-colors duration-200"
              >
                Call {COMPANY.phoneMobile}
              </a>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-12 flex flex-wrap gap-6 items-center"
            >
              {[
                "Est. 1986 Bangalore",
                "COPRA Roll Tooling Design",
                "Global Machine Exports",
                "Custom to Your Drawing",
              ].map((trust) => (
                <div key={trust} className="flex items-center gap-2 text-white text-xs">
                  <svg
                    className="w-4 h-4 text-blue-200"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13.854 3.646a.5.5 0 010 .708l-7 7a.5.5 0 01-.708 0l-3.5-3.5a.5.5 0 11.708-.708L6.5 10.293l6.646-6.647a.5.5 0 01.708 0z" />
                  </svg>
                  {trust}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Google Map (High-Contrast Slate-900 card in both light & dark modes) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-0 shadow-2xl"
          >
            {/* Map header */}
            <div className="bg-slate-900 dark:bg-[#0A0A0A] border border-white/15 px-4 py-3 flex items-center gap-3">
              <svg
                className="w-4 h-4 text-blue-400 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <div>
                <p className="text-white text-xs font-bold tracking-widest uppercase">
                  Sedvik Industries
                </p>
                <p className="text-blue-200 text-xs mt-0.5">
                  Plot #390, Peenya Industrial Area, Phase IV, Bangalore 560 058
                </p>
              </div>
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto text-blue-300 hover:text-white text-xs font-bold tracking-widest uppercase transition-colors whitespace-nowrap"
              >
                Open Maps ↗
              </a>
            </div>

            {/* Map iframe */}
            <div
              className="relative w-full overflow-hidden border border-t-0 border-white/15 bg-slate-900"
              style={{ height: "360px" }}
            >
              <iframe
                src="https://maps.google.com/maps?q=Peenya+Industrial+Area+Phase+4+10th+Cross+Bangalore+560058&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(20%) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sedvik Industries location — Peenya Industrial Area, Bangalore"
              />
            </div>

            {/* Map footer */}
            <div className="bg-slate-900 dark:bg-[#0A0A0A] border border-t-0 border-white/15 px-4 py-3 flex flex-wrap items-center gap-6">
              <a
                href={COMPANY.phoneOfficeHref}
                className="flex items-center gap-2 text-blue-100 hover:text-white text-xs transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 text-blue-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {COMPANY.phoneOffice}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2 text-blue-100 hover:text-white text-xs transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 text-blue-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="22,6 12,13 2,6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {COMPANY.email}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
