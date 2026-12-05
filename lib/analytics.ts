import { GOOGLE_ADS_LEAD_SEND_TO } from "@/lib/site";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AttributionData = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  fbclid: string;
  msclkid: string;
  referrer: string;
  referrer_host: string;
  traffic_channel: string;
  ai_source: string;
  landing_page: string;
  first_seen_at: string;
  pages_viewed: number;
};

const SESSION_ATTR_KEY = "sedvik_session_attribution_v1";
const FIRST_TOUCH_KEY = "sedvik_first_touch_attribution_v1";

function detectAiSource(host: string, utmSource: string): string {
  const combined = `${host} ${utmSource}`.toLowerCase();
  if (combined.includes("chatgpt") || combined.includes("openai")) return "chatgpt";
  if (combined.includes("perplexity")) return "perplexity";
  if (combined.includes("claude") || combined.includes("anthropic")) return "claude";
  if (combined.includes("gemini") || combined.includes("bard")) return "gemini";
  if (combined.includes("copilot")) return "copilot";
  if (combined.includes("you.com")) return "you_com";
  if (combined.includes("phind")) return "phind";
  return "none";
}

function classifyChannel(params: {
  utmSource: string;
  utmMedium: string;
  gclid: string;
  fbclid: string;
  msclkid: string;
  referrerHost: string;
  aiSource: string;
}): string {
  const medium = params.utmMedium.toLowerCase();
  const host = params.referrerHost.toLowerCase();

  if (
    params.gclid ||
    params.msclkid ||
    medium === "cpc" ||
    medium === "ppc" ||
    medium === "paid_search" ||
    medium === "paidsearch"
  ) {
    return "paid_search";
  }
  if (params.fbclid || medium === "paid_social" || medium === "paidsocial") {
    return "paid_social";
  }
  if (medium === "email") return "email";
  if (params.aiSource !== "none") return "ai_search";
  if (
    host.includes("google.") ||
    host.includes("bing.") ||
    host.includes("duckduckgo.") ||
    host.includes("yahoo.") ||
    host.includes("yandex.") ||
    host.includes("ecosia.") ||
    host.includes("search.brave.")
  ) {
    return "organic_search";
  }
  if (
    host.includes("indiamart.") ||
    host.includes("tradeindia.") ||
    host.includes("justdial.") ||
    host.includes("exportersindia.") ||
    host.includes("alibaba.")
  ) {
    return "b2b_directory";
  }
  if (
    host.includes("linkedin.") ||
    host.includes("facebook.") ||
    host.includes("instagram.") ||
    host.includes("youtube.") ||
    host.includes("twitter.") ||
    host.includes("x.com") ||
    host.includes("whatsapp.")
  ) {
    return "social";
  }
  if (host && !host.includes("sedvik.com")) return "referral";
  return "direct";
}

export function captureAttribution(currentPath?: string): AttributionData | null {
  if (typeof window === "undefined") return null;

  try {
    const url = new URL(window.location.href);
    const sp = url.searchParams;

    const utm_source = sp.get("utm_source") || "";
    const utm_medium = sp.get("utm_medium") || "";
    const utm_campaign = sp.get("utm_campaign") || "";
    const utm_term = sp.get("utm_term") || "";
    const utm_content = sp.get("utm_content") || "";
    const gclid = sp.get("gclid") || sp.get("gbraid") || sp.get("wbraid") || "";
    const fbclid = sp.get("fbclid") || "";
    const msclkid = sp.get("msclkid") || "";

    const rawReferrer = document.referrer || "";
    let referrer_host = "";
    try {
      if (rawReferrer) referrer_host = new URL(rawReferrer).hostname;
    } catch {
      referrer_host = "";
    }

    const existingRaw = sessionStorage.getItem(SESSION_ATTR_KEY);
    const existing: AttributionData | null = existingRaw
      ? JSON.parse(existingRaw)
      : null;

    const hasNewCampaignParams = Boolean(
      utm_source || utm_medium || utm_campaign || gclid || fbclid || msclkid
    );

    let data: AttributionData;
    if (!existing || hasNewCampaignParams) {
      const ai_source = detectAiSource(referrer_host, utm_source);
      const traffic_channel = classifyChannel({
        utmSource: utm_source,
        utmMedium: utm_medium,
        gclid,
        fbclid,
        msclkid,
        referrerHost: referrer_host,
        aiSource: ai_source,
      });

      data = {
        utm_source: utm_source || (ai_source !== "none" ? ai_source : referrer_host || "(direct)"),
        utm_medium: utm_medium || traffic_channel,
        utm_campaign: utm_campaign || "(none)",
        utm_term: utm_term || "",
        utm_content: utm_content || "",
        gclid,
        fbclid,
        msclkid,
        referrer: rawReferrer || "(direct)",
        referrer_host: referrer_host || "(direct)",
        traffic_channel,
        ai_source,
        landing_page: existing?.landing_page || currentPath || window.location.pathname,
        first_seen_at: existing?.first_seen_at || new Date().toISOString(),
        pages_viewed: (existing?.pages_viewed || 0) + 1,
      };
    } else {
      data = {
        ...existing,
        pages_viewed: (existing.pages_viewed || 0) + 1,
      };
    }

    sessionStorage.setItem(SESSION_ATTR_KEY, JSON.stringify(data));
    if (!localStorage.getItem(FIRST_TOUCH_KEY)) {
      localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(data));
    }

    return data;
  } catch {
    return null;
  }
}

export function getAttribution(): AttributionData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      sessionStorage.getItem(SESSION_ATTR_KEY) ||
      localStorage.getItem(FIRST_TOUCH_KEY);
    return raw ? (JSON.parse(raw) as AttributionData) : null;
  } catch {
    return null;
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === "undefined") return;

  const attr = getAttribution();
  const payload: Record<string, string | number | boolean> = {
    page_path: window.location.pathname,
  };

  if (attr) {
    payload.traffic_channel = attr.traffic_channel;
    payload.ai_source = attr.ai_source;
    payload.landing_page = attr.landing_page;
    payload.session_pages_viewed = attr.pages_viewed;
    if (attr.utm_source && attr.utm_source !== "(direct)") {
      payload.attr_utm_source = attr.utm_source;
    }
    if (attr.utm_campaign && attr.utm_campaign !== "(none)") {
      payload.attr_utm_campaign = attr.utm_campaign;
    }
  }

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) payload[key] = value;
  }

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    } else {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: eventName, ...payload });
    }
  } catch {
    // Ignore analytics transport errors
  }
}

export function trackLeadConversion(params: {
  interest: string;
  interest_type: "machine" | "product" | "custom";
  trigger_location: string;
  time_to_convert_ms: number;
}): void {
  trackEvent("generate_lead", {
    currency: "INR",
    value: 1,
    lead_type: "quote_request",
    interest: params.interest || "Unspecified",
    interest_type: params.interest_type,
    trigger_location: params.trigger_location,
    time_to_convert_ms: params.time_to_convert_ms,
  });

  if (
    GOOGLE_ADS_LEAD_SEND_TO &&
    typeof window !== "undefined" &&
    typeof window.gtag === "function"
  ) {
    window.gtag("event", "conversion", {
      send_to: GOOGLE_ADS_LEAD_SEND_TO,
      value: 1.0,
      currency: "INR",
    });
  }
}

export type QuoteModalDetail = {
  trigger?: string;
  interest?: string;
  prefillMessage?: string;
};

export function openQuoteModal(detail: QuoteModalDetail = {}): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<QuoteModalDetail>("open-quote-modal", { detail })
  );
}
