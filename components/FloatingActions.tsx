"use client";

import { COMPANY } from "@/lib/site";

export default function FloatingActions() {
  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex flex-col gap-2 print:hidden"
      aria-label="Quick contact actions"
    >
      <a
        href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
          "Hi Sedvik Industries, I would like to enquire about a roll forming machine / custom metal profile."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        title="WhatsApp Sedvik Industries"
        aria-label="Chat on WhatsApp with Sedvik Industries"
        className="group relative flex items-center justify-center w-11 h-11 bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <span className="pointer-events-none hidden lg:block absolute right-13 mr-2 whitespace-nowrap bg-slate-900 text-white text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
          WhatsApp
        </span>
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5-.3.4c-.1.1-.3.3-.1.5.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z" />
        </svg>
      </a>

      <a
        href={COMPANY.phoneMobileHref}
        title={`Call ${COMPANY.phoneMobile}`}
        aria-label={`Call Sedvik Industries on ${COMPANY.phoneMobile}`}
        className="group relative flex items-center justify-center w-11 h-11 bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-lg transition-transform hover:-translate-y-0.5 border border-white/15"
      >
        <span className="pointer-events-none hidden lg:block absolute right-13 mr-2 whitespace-nowrap bg-slate-900 text-white text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
          Call {COMPANY.phoneMobile}
        </span>
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
        </svg>
      </a>
    </div>
  );
}
