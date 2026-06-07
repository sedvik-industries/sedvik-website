"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

const navLinks = [
  { label: "Products", href: "/#products" },
  { label: "Machines", href: "/#machines" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Industries", href: "/#industries" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About", href: "/#why-us" },
  { label: "Contact", href: "/#contact" },
];

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#1F2937]"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <a
            href="#"
            className={`font-display text-3xl lg:text-4xl tracking-wider transition-colors duration-300 hover:text-blue-500 ${
              scrolled ? "text-slate-900 dark:text-white" : "text-white"
            }`}
            aria-label="Sedvik Industries — Home"
          >
            SED<span className="text-blue-500">VIK</span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`text-sm font-semibold tracking-widest uppercase transition-colors duration-200 ${
                    scrolled
                      ? "text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop right: theme toggle + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={`w-9 h-9 flex items-center justify-center border transition-colors duration-200 hover:text-blue-400 hover:border-blue-500 ${
                scrolled
                  ? "border-slate-200 dark:border-[#1F2937] text-slate-500 dark:text-gray-400"
                  : "border-white/30 text-white/70"
              }`}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* CTA */}
            <button
              onClick={() => window.dispatchEvent(new Event("open-quote-modal"))}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold tracking-widest uppercase px-6 py-3 transition-colors duration-200"
            >
              Request a Quote
            </button>
          </div>

          {/* Mobile right: theme toggle + hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={`w-9 h-9 flex items-center justify-center border transition-colors duration-200 hover:text-blue-400 hover:border-blue-500 ${
                scrolled
                  ? "border-slate-200 dark:border-[#1F2937] text-slate-500 dark:text-gray-400"
                  : "border-white/30 text-white/70"
              }`}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              className="flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  scrolled ? "bg-slate-900 dark:bg-white" : "bg-white"
                } ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  scrolled ? "bg-slate-900 dark:bg-white" : "bg-white"
                } ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-6 h-0.5 transition-all duration-300 ${
                  scrolled ? "bg-slate-900 dark:bg-white" : "bg-white"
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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white dark:bg-[#0A0A0A] pt-20 px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-6 mt-8" role="list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="block font-display text-5xl text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-4">
                <button
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold tracking-widest uppercase px-8 py-4 transition-colors duration-200"
                  onClick={() => {
                    setMenuOpen(false);
                    window.dispatchEvent(new Event("open-quote-modal"));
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
