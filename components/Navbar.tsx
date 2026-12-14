"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";
import { openQuoteModal, trackEvent } from "@/lib/analytics";

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Machines", href: "/machines" },
  { label: "Industries", href: "/industries" },
  { label: "Estimator", href: "/tools/roll-forming-estimator" },
  { label: "Guides", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5" />
      <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

export default function Navbar({ lightBg = false }: { lightBg?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  const isScrolled = scrolled || lightBg || menuOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const linkClass = `hidden lg:block text-sm font-semibold tracking-widest uppercase transition-colors duration-200 ${
    isScrolled
      ? "text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white"
      : "text-white/85 hover:text-white"
  }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#1F2937]"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className={`font-display text-3xl lg:text-4xl tracking-wider transition-colors duration-300 hover:text-blue-500 ${
              isScrolled ? "text-slate-900 dark:text-white" : "text-white"
            }`}
            aria-label="Sedvik Industries - Home"
          >
            SED<span className="text-blue-500">VIK</span>
          </Link>

          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className={`hidden lg:flex w-9 h-9 items-center justify-center border transition-colors duration-200 hover:text-blue-400 hover:border-blue-500 ${
              isScrolled
                ? "border-slate-200 dark:border-[#1F2937] text-slate-600 dark:text-gray-300"
                : "border-white/30 text-white/80"
            }`}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={() => {
              trackEvent("cta_click", {
                cta_label: "Request a Quote",
                trigger_location: "navbar_desktop",
              });
              openQuoteModal({ trigger: "navbar_desktop" });
            }}
            className="hidden lg:block bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold tracking-widest uppercase px-6 py-3 transition-colors duration-200"
          >
            Request a Quote
          </button>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={`w-9 h-9 flex items-center justify-center border transition-colors duration-200 hover:text-blue-400 hover:border-blue-500 ${
                isScrolled
                  ? "border-slate-200 dark:border-[#1F2937] text-slate-600 dark:text-gray-300"
                  : "border-white/30 text-white/80"
              }`}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              className="flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled ? "bg-slate-900 dark:bg-white" : "bg-white"
                } ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled ? "bg-slate-900 dark:bg-white" : "bg-white"
                } ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  isScrolled ? "bg-slate-900 dark:bg-white" : "bg-white"
                } ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white dark:bg-[#0A0A0A] pt-20 pb-12 px-6 lg:hidden overflow-y-auto"
          >
            <ul className="flex flex-col gap-5 mt-8" role="list">
              {[...navLinks, { label: "Exports", href: "/exports" }].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block font-display text-4xl text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-4">
                <button
                  type="button"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold tracking-widest uppercase px-8 py-4 transition-colors duration-200"
                  onClick={() => {
                    setMenuOpen(false);
                    trackEvent("cta_click", {
                      cta_label: "Request a Quote",
                      trigger_location: "navbar_mobile",
                    });
                    openQuoteModal({ trigger: "navbar_mobile" });
                  }}
                >
                  Request a Quote
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
