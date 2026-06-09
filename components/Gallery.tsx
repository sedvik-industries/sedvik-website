"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const BASE_FILTER = "saturate(0.85) sepia(0.3) hue-rotate(195deg)";

const photos = [
  { src: "/gallery/gallery-hero.png",  alt: "Sedvik Industries exhibition stand with roll forming machine on display", label: "IMTEX", span: "lg:col-span-2 lg:row-span-2", filter: `brightness(1.45) ${BASE_FILTER}` },
  { src: "/gallery/trade-show-v2.png",  alt: "Sedvik Industries trade show booth with product displays", label: "Trade Show Display", span: "lg:col-span-1 lg:row-span-1", filter: `brightness(1.05) ${BASE_FILTER}` },
  { src: "/gallery/8b.jpg",  alt: "Steel coil on decoiler at Sedvik factory floor", label: "Coil Feed Station", span: "lg:col-span-1 lg:row-span-1", filter: `brightness(1.05) ${BASE_FILTER}` },
  { src: "/gallery/9b.jpg",  alt: "Coil decoiler and rollforming line in Sedvik factory", label: "Factory Floor", span: "lg:col-span-2 lg:row-span-1", filter: `brightness(1.05) ${BASE_FILTER}` },
  { src: "/gallery/11b.jpg", alt: "Close-up of precision CNC-machined forming rolls", label: "Forming Rolls", span: "lg:col-span-1 lg:row-span-1", filter: `brightness(1.05) ${BASE_FILTER}` },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="bg-white dark:bg-[#0A0A0A] py-24 lg:py-32"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="block w-8 h-px bg-blue-600" />
          <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Our Work</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <h2 id="gallery-heading" className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white">
            GALLERY
          </h2>
          <p className="text-slate-500 dark:text-gray-500 text-sm max-w-xs leading-relaxed">
            Close-tolerance profiles, precision tooling, and finished sections — straight from the floor.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 gap-1 lg:h-[780px]"
        >
          {photos.map((photo, i) => (
            <motion.button
              key={photo.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative overflow-hidden bg-slate-100 dark:bg-[#111827] h-64 sm:h-72 lg:h-auto ${photo.span} cursor-zoom-in`}
              onClick={() => setLightbox(i)}
              aria-label={`View ${photo.label}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ filter: photo.filter }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-white font-display text-xl tracking-wide">{photo.label}</span>
              </div>
              <div className="absolute top-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-500" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-5xl w-full max-h-[90vh] aspect-[4/3]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photos[lightbox].src} alt={photos[lightbox].alt} className="absolute inset-0 w-full h-full object-contain" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-6">
                <span className="font-display text-2xl text-white tracking-wide">{photos[lightbox].label}</span>
              </div>
              <button
                className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl font-light w-10 h-10 flex items-center justify-center border border-white/20 hover:border-white/60 transition-colors"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
              >×</button>
              {lightbox > 0 && (
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white w-10 h-10 flex items-center justify-center border border-white/20 hover:border-white/60 transition-colors"
                  onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }}
                  aria-label="Previous image"
                >‹</button>
              )}
              {lightbox < photos.length - 1 && (
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white w-10 h-10 flex items-center justify-center border border-white/20 hover:border-white/60 transition-colors"
                  onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }}
                  aria-label="Next image"
                >›</button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
