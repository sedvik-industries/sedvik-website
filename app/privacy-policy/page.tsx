import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import { COMPANY, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Sedvik Industries (sedvik.com) explaining enquiry data handling, analytics cookies (Google Analytics 4), and user privacy rights.",
  alternates: { canonical: absoluteUrl("/privacy-policy") },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar lightBg />
      <QuoteModal />
      <main id="main-content" className="bg-white dark:bg-[#0A0A0A] min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-slate-200 dark:border-[#1F2937] pb-6">
            <Link
              href="/"
              className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
            >
              ← Back to Home
            </Link>
            <h1 className="font-display text-5xl lg:text-7xl text-slate-900 dark:text-white mt-4">
              PRIVACY POLICY
            </h1>
            <p className="text-xs font-mono text-slate-500 dark:text-gray-400 mt-2">
              Effective Date: December 5, 2026 · {COMPANY.name}
            </p>
          </div>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">
              1. INFORMATION WE COLLECT
            </h2>
            <p>
              When you submit a quotation request on sedvik.com, we collect the contact and project
              details you voluntarily provide: your name, company name, business email address,
              phone number, machine or product interest, and engineering requirements. We also
              collect anonymized website usage analytics (such as pages visited, referral source,
              and site performance metrics) via Google Analytics 4 (GA4) to improve website speed
              and relevance.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">
              2. HOW WE USE YOUR INFORMATION
            </h2>
            <p>
              Enquiry details are used solely to review your profile drawings, prepare commercial
              and technical quotations, and communicate regarding roll forming machines or custom
              metal sections. We do not sell, rent, or trade your personal or commercial contact
              information to third parties.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">
              3. ANALYTICS, COOKIES &amp; ADVERTISING MEASUREMENT
            </h2>
            <p>
              We use Google Analytics 4 (Measurement ID: G-7Q0ECH0MDX) and may use Google Ads
              conversion measurement to understand which search queries and pages lead to customer
              enquiries. You can control or disable cookies via your browser settings or opt out of
              Google Analytics using Google&apos;s opt-out browser add-on.
            </p>
          </section>

          <section className="space-y-4 text-slate-700 dark:text-gray-300 text-sm lg:text-base leading-relaxed">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">
              4. DATA SECURITY &amp; CONTACT
            </h2>
            <p>
              Customer CAD drawings, technical specifications, and quotation records are treated as
              strictly confidential. To request access, correction, or deletion of your enquiry data
              under India&apos;s Digital Personal Data Protection (DPDP) Act or applicable privacy
              laws, contact us at{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                {COMPANY.email}
              </a>{" "}
              or call{" "}
              <a
                href={COMPANY.phoneMobileHref}
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                {COMPANY.phoneMobile}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
