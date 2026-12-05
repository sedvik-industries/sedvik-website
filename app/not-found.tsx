"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { trackEvent } from "@/lib/analytics";

export default function NotFound() {
  useEffect(() => {
    trackEvent("page_not_found", {
      attempted_path:
        typeof window !== "undefined" ? window.location.pathname : "unknown",
    });
  }, []);

  return (
    <>
      <Navbar lightBg />
      <QuoteModal />
      <main
        id="main-content"
        className="bg-white dark:bg-[#0A0A0A] min-h-[75vh] flex items-center pt-24 pb-20"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-blue-600 dark:text-blue-400 text-xs font-mono font-bold tracking-[0.3em] uppercase mb-4">
            Error 404
          </div>
          <h1 className="font-display text-6xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
            PAGE NOT FOUND
          </h1>
          <p className="text-slate-600 dark:text-gray-300 text-base lg:text-lg mb-10 leading-relaxed">
            The page you requested may have moved. Explore our roll forming machines, custom steel
            profiles, engineering guides, or interactive line estimator below.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/machines"
              className="border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-800 dark:text-white text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors"
            >
              Roll Forming Machines
            </Link>
            <Link
              href="/products"
              className="border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-800 dark:text-white text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors"
            >
              Metal Sections
            </Link>
            <Link
              href="/tools/roll-forming-estimator"
              className="border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-800 dark:text-white text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors"
            >
              Line Estimator Tool
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
