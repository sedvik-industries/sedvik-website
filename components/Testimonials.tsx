"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    quote:
      "Sedvik designed and delivered our guard rail rollforming machine on time and exactly to specification. The machine has been running continuously for years without a single issue. Exceptional engineering from the Bangalore team.",
    name: "Rajesh Kumar",
    company: "National Highways Construction Co.",
    industry: "Infrastructure",
    initials: "RK",
  },
  {
    quote:
      "We needed a custom roofing machine for a profile that no one else in India could produce. Sedvik used COPRA software to design the tooling and had our machine running within the agreed timeline. Outstanding.",
    name: "Suresh Patel",
    company: "Patel Roofing Systems",
    industry: "Construction",
    initials: "SP",
  },
  {
    quote:
      "Sedvik's greenhouse channel sections have transformed our polyhouse operations. The color-coated GI profiles are still performing perfectly after 12 years. We won't go anywhere else.",
    name: "Anand Reddy",
    company: "Reddy Agri Ventures",
    industry: "Agriculture",
    initials: "AR",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="bg-[#0A0A0A] py-24 lg:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-8 h-px bg-blue-600" />
          <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">
            Client Stories
          </span>
        </div>
        <h2
          id="testimonials-heading"
          className="font-display text-5xl lg:text-7xl text-white mb-16"
        >
          TRUSTED BY INDUSTRY LEADERS
        </h2>

        {/* Cards */}
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[#1F2937]"
        >
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-[#0A0A0A] p-8 flex flex-col"
            >
              {/* Quote mark */}
              <div className="font-display text-6xl text-blue-600/30 leading-none mb-4" aria-hidden="true">
                &ldquo;
              </div>

              <blockquote className="text-gray-300 text-sm leading-relaxed flex-1 mb-8">
                {t.quote}
              </blockquote>

              <figcaption className="flex items-center gap-4 pt-6 border-t border-[#1F2937]">
                {/* Avatar */}
                <div
                  className="w-10 h-10 bg-blue-600 flex items-center justify-center flex-shrink-0"
                  aria-hidden="true"
                >
                  <span className="font-display text-sm text-white">{t.initials}</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.company}</div>
                </div>
                <span className="ml-auto text-xs font-mono text-blue-600/70 border border-blue-600/20 px-2 py-0.5 flex-shrink-0">
                  {t.industry}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
