"use client";

import { trackEvent } from "@/lib/analytics";

export default function PrintSpecButton({
  itemName,
  itemType,
  className,
}: {
  itemName: string;
  itemType: "machine" | "product";
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent("spec_sheet_download", {
          item_name: itemName,
          item_type: itemType,
        });
        window.print();
      }}
      className={
        className ||
        "print:hidden flex items-center justify-center gap-2 w-full border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white font-bold text-xs tracking-widest uppercase py-3 transition-colors"
      }
    >
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path
          d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="6" y="14" width="12" height="8" rx="1" />
      </svg>
      Download / Print Spec Sheet
    </button>
  );
}
