export const SITE_URL = "https://sedvik.com";
export const SITE_NAME = "Sedvik Industries";
export const SITE_TAGLINE = "Precision Roll Forming Machine Manufacturers & Cold-Formed Metal Profiles";
export const FOUNDING_YEAR = 1986;
export const YEARS_EXPERIENCE = new Date().getFullYear() - FOUNDING_YEAR; // 40 in 2026

export const GA4_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA4_ID || "G-7Q0ECH0MDX";

export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
export const GOOGLE_ADS_LEAD_SEND_TO =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO || "";

export const GOOGLE_SITE_VERIFICATION =
  "YvTGGMkDdbDm3c9qEc-ql8P0UIKUrr3BwrJ9I_AuDS4";

export const INDEXNOW_KEY =
  process.env.NEXT_PUBLIC_INDEXNOW_KEY || "sedvik2026indexnow8f4c1a9b3e7d5021";

export const COMPANY = {
  name: "Sedvik Industries",
  alternateName: ["Sedvik", "Sedvik Industries Bangalore", "Sedvik Rollforming"],
  url: SITE_URL,
  email: "sedvikind@gmail.com",
  phoneMobile: "+91-9880593093",
  phoneMobileHref: "tel:+919880593093",
  phoneOffice: "+91-80-25452669",
  phoneOfficeHref: "tel:+918025452669",
  phoneOfficeAlt: "+91-80-25450736",
  whatsappUrl: "https://wa.me/919880593093",
  foundingDate: "1986",
  priceRange: "$$$",
  address: {
    streetAddress: "Plot # 390, 10th Cross, Peenya Industrial Area, Phase IV",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560058",
    addressCountry: "IN",
  },
  geo: {
    latitude: 13.0285,
    longitude: 77.519,
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Sedvik Industries, Plot 390, 10th Cross, Peenya Industrial Area Phase IV, Bangalore 560058"
    ),
  openingHours: {
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:00",
    closes: "18:00",
  },
  stats: {
    yearsExperience: `${YEARS_EXPERIENCE}+`,
    machinesDelivered: "300+",
    yearsGlobalExport: "20+",
    machineTypesBuilt: "50+",
  },
  leadership: [
    {
      name: "A.S. Shetty",
      role: "Founder",
      credentials: [
        "DEMAG AG, Germany",
        "Tube Products of India",
        "TI Metal Sections Ltd.",
      ],
      bio: "Founder of Sedvik Industries (est. 1986) with 18+ years of prior engineering leadership at DEMAG AG (Germany), Tube Products of India, and TI Metal Sections Ltd.",
    },
    {
      name: "Vivek Shetty",
      role: "Chief Executive Officer (CEO)",
      credentials: ["Chicago Roll Company, USA", "Shape Corporation, USA"],
      bio: "CEO of Sedvik Industries bringing international rollforming engineering and tooling experience from Chicago Roll Company (USA) and Shape Corporation (USA).",
    },
  ],
  notableClients: [
    "Volvo",
    "JBM",
    "Tata Marcopolo",
    "Kirby, Kuwait",
    "MG Auto",
    "ACGL, Goa",
    "RHEAU",
  ],
  knowsAbout: [
    "Cold Roll Forming Machines",
    "COPRA Roll Tooling Design (dataM, Germany)",
    "Custom Rollformed Metal Profiles",
    "Highway Guard Rail Roll Forming Machines (W-Beam & Thrie-Beam)",
    "Roofing & Corrugated Sheet Roll Forming Machines",
    "Automotive Roll Forming Lines",
    "Solar Mounting Structure C-Channel Roll Forming",
    "Greenhouse Omega & Gutter Channel Roll Forming",
    "HVAC Air Duct Roll Forming Machines",
    "Rolling Shutter Slat Roll Forming Machines",
    "Storage Rack & Pallet Racking Roll Forming Machines",
    "UPVC Reinforcement Steel Strip Roll Forming",
    "Highway & Railway Noise Barrier Panel Roll Forming",
    "CNC Machining & Custom Roll Tooling",
  ],
} as const;

export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
