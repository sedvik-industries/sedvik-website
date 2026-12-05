"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, trackEvent } from "@/lib/analytics";

function rateVital(name: string, value: number): "good" | "needs-improvement" | "poor" {
  switch (name) {
    case "LCP":
      return value <= 2500 ? "good" : value <= 4000 ? "needs-improvement" : "poor";
    case "INP":
      return value <= 200 ? "good" : value <= 500 ? "needs-improvement" : "poor";
    case "CLS":
      return value <= 0.1 ? "good" : value <= 0.25 ? "needs-improvement" : "poor";
    case "FCP":
      return value <= 1800 ? "good" : value <= 3000 ? "needs-improvement" : "poor";
    case "TTFB":
      return value <= 800 ? "good" : value <= 1800 ? "needs-improvement" : "poor";
    default:
      return "good";
  }
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const maxScrollRef = useRef(0);
  const pageStartRef = useRef(Date.now());
  const milestonesRef = useRef<Set<number>>(new Set());
  const vitalsSentRef = useRef(false);

  // 1. Attribution & page-level drop-off / scroll tracking on route changes
  useEffect(() => {
    const attr = captureAttribution(pathname);
    maxScrollRef.current = 0;
    pageStartRef.current = Date.now();
    milestonesRef.current = new Set();

    if (attr && attr.ai_source !== "none" && attr.pages_viewed === 1) {
      trackEvent("ai_referral_landing", {
        ai_platform: attr.ai_source,
        landing_page: pathname,
      });
    }

    const milestones = [25, 50, 75, 90];
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      if (pct > maxScrollRef.current) maxScrollRef.current = pct;

      for (const m of milestones) {
        if (pct >= m && !milestonesRef.current.has(m)) {
          milestonesRef.current.add(m);
          trackEvent("scroll_depth", {
            percent_scrolled: m,
            page_path: pathname,
          });
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        trackEvent("page_engagement_exit", {
          engaged_time_ms: Date.now() - pageStartRef.current,
          max_scroll_percent: maxScrollRef.current,
          page_path: pathname,
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pathname]);

  // 2. Delegated high-intent conversion action click tracking
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const text = (anchor.textContent || "").trim().slice(0, 80);
      const section =
        anchor.closest("section, header, footer, main")?.getAttribute("id") ||
        anchor.closest("header, footer, main")?.tagName.toLowerCase() ||
        "page";

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", {
          phone_number: href.replace("tel:", ""),
          link_text: text,
          location: section,
        });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", {
          email_address: href.replace("mailto:", ""),
          link_text: text,
          location: section,
        });
      } else if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        trackEvent("whatsapp_click", {
          link_text: text,
          location: section,
        });
      } else if (href.includes("maps.google.com") || href.includes("google.com/maps")) {
        trackEvent("maps_directions_click", {
          link_text: text,
          location: section,
        });
      } else if (href.endsWith(".vcf")) {
        trackEvent("vcard_download", {
          file_name: href,
          location: section,
        });
      } else if (href.startsWith("http") && !href.includes("sedvik.com")) {
        trackEvent("outbound_click", {
          destination_url: href,
          link_text: text,
          location: section,
        });
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  // 3. Real User Monitoring (RUM) Core Web Vitals -> GA4
  useEffect(() => {
    if (vitalsSentRef.current || typeof PerformanceObserver === "undefined") return;
    vitalsSentRef.current = true;

    let lcpValue = 0;
    let clsValue = 0;
    let maxInp = 0;
    let fcpSent = false;
    const observers: PerformanceObserver[] = [];

    const reportVital = (name: string, rawValue: number) => {
      const value = name === "CLS" ? Math.round(rawValue * 1000) / 1000 : Math.round(rawValue);
      trackEvent("web_vitals", {
        metric_name: name,
        metric_value: value,
        metric_rating: rateVital(name, rawValue),
        non_interaction: true,
      });
    };

    try {
      const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      if (navEntries[0] && navEntries[0].responseStart > 0) {
        reportVital("TTFB", navEntries[0].responseStart);
      }
    } catch {
      // Unsupported
    }

    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) lcpValue = last.startTime;
      });
      lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
      observers.push(lcpObserver);
    } catch {
      // Unsupported
    }

    try {
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { value?: number; hadRecentInput?: boolean }>) {
          if (!entry.hadRecentInput && typeof entry.value === "number") {
            clsValue += entry.value;
          }
        }
      });
      clsObserver.observe({ type: "layout-shift", buffered: true });
      observers.push(clsObserver);
    } catch {
      // Unsupported
    }

    try {
      const fcpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === "first-contentful-paint" && !fcpSent) {
            fcpSent = true;
            reportVital("FCP", entry.startTime);
          }
        }
      });
      fcpObserver.observe({ type: "paint", buffered: true });
      observers.push(fcpObserver);
    } catch {
      // Unsupported
    }

    try {
      const inpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > maxInp) maxInp = entry.duration;
        }
      });
      inpObserver.observe({ type: "event", buffered: true });
      observers.push(inpObserver);
    } catch {
      // Unsupported
    }

    const flushVitals = () => {
      if (document.visibilityState === "hidden") {
        if (lcpValue > 0) reportVital("LCP", lcpValue);
        reportVital("CLS", clsValue);
        if (maxInp > 0) reportVital("INP", maxInp);
        lcpValue = 0;
        maxInp = 0;
      }
    };

    document.addEventListener("visibilitychange", flushVitals);
    return () => {
      document.removeEventListener("visibilitychange", flushVitals);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return null;
}
