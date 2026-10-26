import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Sedvik Industries",
  description:
    "Save our contact, call, WhatsApp, email or get directions to Sedvik Industries, Peenya Industrial Area, Bangalore.",
  // Reached only via the business card QR code; keep it out of search results.
  robots: { index: false, follow: false },
};

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Sedvik Industries, Plot 390, 10th Cross, Peenya Industrial Area Phase IV, Bangalore 560058");

const actions = [
  {
    label: "Call",
    sub: "+91 98805 93093",
    href: "tel:+919880593093",
    icon: "M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z",
  },
  {
    label: "WhatsApp",
    sub: "Chat with us",
    href: "https://wa.me/919880593093",
    icon: "M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5-.3.4c-.1.1-.3.3-.1.5.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z",
  },
  {
    label: "Email",
    sub: "sedvikind@gmail.com",
    href: "mailto:sedvikind@gmail.com",
    icon: "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm0 2v.5l8 5 8-5V6H4zm16 2.8l-8 5-8-5V18h16V8.8z",
  },
  {
    label: "Office",
    sub: "080 2545 2669",
    href: "tel:+918025452669",
    icon: "M3 21V5a2 2 0 012-2h8a2 2 0 012 2v4h4a2 2 0 012 2v10H3zm2-2h3v-3h4v3h1V5H5v14zm10 0h4v-8h-4v8zM7 7h2v2H7V7zm4 0h2v2h-2V7zM7 11h2v2H7v-2zm4 0h2v2h-2v-2z",
  },
  {
    label: "Directions",
    sub: "Peenya, Bangalore",
    href: MAPS_URL,
    icon: "M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z",
  },
  {
    label: "Website",
    sub: "sedvik.com",
    href: "/",
    icon: "M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 6h-2.9a15.7 15.7 0 00-1.4-3.6A8 8 0 0118.9 8zM12 4a14 14 0 011.9 4h-3.8A14 14 0 0112 4zM4.3 14a8.2 8.2 0 010-4h3.4a16.5 16.5 0 000 4H4.3zm.8 2h3a15.7 15.7 0 001.4 3.6A8 8 0 015.1 16zm3-8h-3a8 8 0 014.4-3.6A15.7 15.7 0 008.1 8zM12 20a14 14 0 01-1.9-4h3.8A14 14 0 0112 20zm2.3-6H9.7a14.7 14.7 0 010-4h4.6a14.7 14.7 0 010 4zm.3 5.6a15.7 15.7 0 001.4-3.6h3a8 8 0 01-4.4 3.6zm1.7-5.6a16.5 16.5 0 000-4h3.4a8.2 8.2 0 010 4h-3.4z",
  },
];

export default function ContactCardPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#0B1F3A] flex justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <header className="text-center">
          <h1 className="font-display text-6xl tracking-wide leading-none">
            SED<span className="text-[#224580]">VIK</span>
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.25em] uppercase">Sedvik Industries</p>
          <p className="mt-3 text-sm text-[#0B1F3A]/70">
            Custom rollforming machine manufacturers · Est. 1986, Bangalore
          </p>
        </header>

        <a
          href="/sedvik.vcf"
          download="Sedvik-Industries.vcf"
          className="mt-8 flex items-center justify-center gap-3 w-full bg-[#0B1F3A] text-[#F5F0E6] py-4 text-base font-semibold tracking-wide hover:bg-[#13305a] transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M15 12a4 4 0 10-4-4 4 4 0 004 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z" />
          </svg>
          Save Contact
        </a>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {actions.map((a) => {
            const external = a.href.startsWith("http");
            return (
              <a
                key={a.label}
                href={a.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex flex-col items-center justify-center text-center gap-1.5 bg-white border border-[#0B1F3A]/15 py-5 px-2 hover:border-[#0B1F3A] transition-colors"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={a.icon} />
                </svg>
                <span className="text-sm font-semibold">{a.label}</span>
                <span className="text-xs text-[#0B1F3A]/60 break-all">{a.sub}</span>
              </a>
            );
          })}
        </div>

        <address className="not-italic mt-8 text-center text-xs leading-relaxed text-[#0B1F3A]/60">
          Plot # 390, Peenya Industrial Area, Phase IV, 10th Cross,
          <br />
          Bangalore 560 058
        </address>
      </div>
    </main>
  );
}
