"use client";

import { openQuoteModal, trackEvent } from "@/lib/analytics";

export default function RequestQuoteButton({
  className,
  label = "Request a Quote",
  trigger = "page_cta",
  interest,
}: {
  className?: string;
  label?: string;
  trigger?: string;
  interest?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        trackEvent("cta_click", {
          cta_label: label,
          trigger_location: trigger,
          interest: interest || "general",
        });
        openQuoteModal({ trigger, interest });
      }}
      className={className}
    >
      {label}
    </button>
  );
}
