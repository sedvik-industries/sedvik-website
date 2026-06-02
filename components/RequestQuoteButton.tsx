"use client";

export default function RequestQuoteButton({ className, label = "Request a Quote" }: { className?: string; label?: string }) {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("open-quote-modal"))}
      className={className}
    >
      {label}
    </button>
  );
}
