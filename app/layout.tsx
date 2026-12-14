import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import FloatingActions from "@/components/FloatingActions";
import {
  COMPANY,
  GA4_MEASUREMENT_ID,
  GOOGLE_ADS_ID,
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Roll Forming Machine Manufacturers in Bangalore, India`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `Precision cold roll forming machine manufacturer and custom metal profile supplier in Peenya, Bangalore since 1986 (${COMPANY.stats.yearsExperience} years, ${COMPANY.stats.machinesDelivered} machines delivered). COPRA Germany roll tooling for automotive, highway guard rail, roofing, solar, greenhouse & HVAC lines.`,
  keywords: [
    "roll forming machine manufacturer India",
    "roll forming machine manufacturer Bangalore",
    "cold roll forming machines Peenya",
    "COPRA roll tooling design",
    "custom rollformed steel sections",
    "highway guard rail roll forming machine",
    "roofing sheet roll forming machine",
    "automotive roll forming line India",
    "solar mounting C-channel sections",
    "storage rack roll forming machine",
    "Sedvik Industries",
  ],
  authors: [{ name: COMPANY.name, url: SITE_URL }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - Precision Roll Forming Machine Manufacturers (Est. 1986)`,
    description:
      "Custom rollforming machines and cold-formed steel sections designed with COPRA Germany software in Peenya, Bangalore. 300+ machines delivered globally.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Precision Roll Forming Machines, Bangalore`,
    description:
      "40+ years designing & manufacturing custom roll forming machines with COPRA Germany tooling and in-house CNC turning.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Context Index (llms.txt)"
        />
        <link
          rel="alternate"
          type="application/yaml"
          href="/site-index.yaml"
          title="Site-Wide YAML Index"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('sedvik-theme');
                  if (t === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${bebasNeue.variable} ${inter.variable} font-sans antialiased`}
      >
        {/* WCAG 2.1 AA Skip Navigation Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:bg-blue-600 focus:text-white focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:tracking-widest focus:uppercase"
        >
          Skip to main content
        </a>

        {/* GA4 + Consent Mode v2 + Performance Ads Ready Tag */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'granted',
              ad_user_data: 'granted',
              ad_personalization: 'granted',
              analytics_storage: 'granted',
              wait_for_update: 500
            });
            gtag('js', new Date());
            gtag('config', '${GA4_MEASUREMENT_ID}', {
              send_page_view: true,
              anonymize_ip: true
            });
            ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}
          `}
        </Script>

        <ThemeProvider>
          <AnalyticsTracker />
          {children}
          <FloatingActions />
        </ThemeProvider>
      </body>
    </html>
  );
}
