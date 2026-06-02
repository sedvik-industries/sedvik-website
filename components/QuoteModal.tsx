"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/lib/products";

type Status = "idle" | "sending" | "success" | "error";

export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const firstInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = () => { setOpen(true); setStatus("idle"); };
    window.addEventListener("open-quote-modal", handler);
    return () => window.removeEventListener("open-quote-modal", handler);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => firstInput.current?.focus(), 100);
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      machine: (form.elements.namedItem("machine") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unknown error");
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const inputClass = "w-full bg-slate-100 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937] text-slate-900 dark:text-white text-sm px-4 py-3 placeholder-slate-400 dark:placeholder-gray-600 focus:outline-none focus:border-blue-600 transition-colors";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Request a Quote"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-[#1F2937] w-full max-w-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-slate-200 dark:border-[#1F2937]">
              <div>
                <span className="text-blue-500 text-xs font-bold tracking-[0.3em] uppercase">Get in Touch</span>
                <h2 className="font-display text-4xl text-slate-900 dark:text-white mt-1">REQUEST A QUOTE</h2>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-slate-400 dark:text-gray-600 hover:text-slate-900 dark:hover:text-white w-8 h-8 flex items-center justify-center border border-slate-200 dark:border-[#1F2937] hover:border-slate-400 dark:hover:border-gray-500 transition-colors text-xl"
                aria-label="Close"
              >×</button>
            </div>

            {status === "success" ? (
              <div className="px-8 py-12 text-center">
                <div className="w-14 h-14 bg-blue-600/10 border border-blue-600/30 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-7 h-7 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl text-slate-900 dark:text-white mb-3">QUOTE SENT</h3>
                <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed mb-8">
                  Your enquiry has been sent to <span className="text-blue-500">sedvikind@gmail.com</span>.<br />
                  We&apos;ll get back to you shortly.
                </p>
                <button onClick={() => setOpen(false)} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-3 transition-colors">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-2" htmlFor="name">
                      Full Name <span className="text-blue-500">*</span>
                    </label>
                    <input ref={firstInput} id="name" name="name" type="text" required placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-2" htmlFor="company">Company</label>
                    <input id="company" name="company" type="text" placeholder="Company name" className={inputClass} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-2" htmlFor="email">
                      Email <span className="text-blue-500">*</span>
                    </label>
                    <input id="email" name="email" type="email" required placeholder="you@company.com" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-2" htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-2" htmlFor="machine">Machine / Product Interest</label>
                  <select id="machine" name="machine" className={inputClass + " appearance-none cursor-pointer"}>
                    <option value="">Select a product</option>
                    {products.map((p) => (
                      <option key={p.slug} value={p.name}>{p.name}</option>
                    ))}
                    <option value="Other / Not Sure">Other / Not Sure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-500 dark:text-gray-500 text-xs tracking-widest uppercase mb-2" htmlFor="message">
                    Requirements <span className="text-blue-500">*</span>
                  </label>
                  <textarea id="message" name="message" required rows={4} placeholder="Describe your profile, material, speed requirements, or any other details..." className={inputClass + " resize-none"} />
                </div>

                {status === "error" && (
                  <p className="text-red-500 dark:text-red-400 text-sm border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 px-4 py-3">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 pb-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold text-sm tracking-widest uppercase py-4 transition-colors duration-200 flex items-center justify-center gap-3"
                  >
                    {status === "sending" ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                        </svg>
                        Sending...
                      </>
                    ) : "Submit Enquiry"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
