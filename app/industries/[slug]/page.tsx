import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { getIndustry, industries } from "@/lib/industries";
import { getMachine } from "@/lib/machines";
import { getProduct } from "@/lib/products";
import { getBlogPost } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";
import { industryPageSchema } from "@/lib/schema";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = getIndustry(params.slug);
  if (!industry) return {};
  const url = absoluteUrl(`/industries/${industry.slug}`);
  return {
    title: `${industry.name} Roll Forming Machines & Profiles in India`,
    description: `${industry.tagline} Built in Peenya, Bangalore by Sedvik Industries with COPRA Germany tooling.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${industry.name} Roll Forming Solutions | Sedvik Industries`,
      description: industry.tagline,
      url,
      type: "website",
    },
  };
}

export default function IndustryDetailPage({ params }: { params: { slug: string } }) {
  const industry = getIndustry(params.slug);
  if (!industry) notFound();

  const matchedMachines = industry.machineSlugs
    .map((s) => getMachine(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const matchedProducts = industry.productSlugs
    .map((s) => getProduct(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const matchedBlogs = industry.blogSlugs
    .map((s) => getBlogPost(s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <>
      <JsonLd data={industryPageSchema(industry)} />
      <Navbar lightBg />
      <QuoteModal />

      <main id="main-content" className="bg-white dark:bg-[#0A0A0A] min-h-screen">
        <div className="border-b border-slate-200 dark:border-[#1F2937] pt-20">
          <nav
            aria-label="Breadcrumb"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400 font-mono"
          >
            <Link href="/" className="hover:text-blue-600 dark:hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/industries"
              className="hover:text-blue-600 dark:hover:text-white transition-colors"
            >
              Industries
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 dark:text-gray-200" aria-current="page">
              {industry.name}
            </span>
          </nav>
        </div>

        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
              <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                Industry Solutions · {industry.name}
              </span>
            </div>
            <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-5">
              {industry.headline}
            </h1>
            <p className="text-slate-600 dark:text-gray-300 text-lg lg:text-xl max-w-3xl leading-relaxed mb-8">
              {industry.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <RequestQuoteButton
                trigger={`industry_${industry.slug}`}
                label={`Request ${industry.name} Quote`}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
              />
              <Link
                href="/tools/roll-forming-estimator"
                className="border border-slate-300 dark:border-[#1F2937] hover:border-blue-600 text-slate-800 dark:text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
              >
                Estimate Line &amp; Coil Specs
              </Link>
            </div>
          </div>
        </section>

        {/* Operating Envelope */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#0D1117]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-[#1F2937]">
            {industry.specs.map((s) => (
              <div key={s.label} className="p-6">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-gray-400">
                  {s.label}
                </div>
                <div className="text-sm lg:text-base font-semibold text-slate-900 dark:text-white mt-2">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Challenges vs Sedvik Solutions */}
        <section className="py-16 lg:py-20 border-b border-slate-200 dark:border-[#1F2937]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="border border-slate-200 dark:border-[#1F2937] p-6">
              <h2 className="font-display text-3xl text-slate-900 dark:text-white mb-4">
                SECTOR STANDARDS
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-gray-300">
                {industry.standards.map((st) => (
                  <li key={st} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-blue-600 flex-shrink-0" aria-hidden="true" />
                    <span>{st}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-slate-200 dark:border-[#1F2937] p-6">
              <h2 className="font-display text-3xl text-slate-900 dark:text-white mb-4">
                COMMON CHALLENGES
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-gray-300">
                {industry.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-slate-400 flex-shrink-0" aria-hidden="true" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-blue-600/30 bg-blue-50/40 dark:bg-blue-950/15 p-6">
              <h2 className="font-display text-3xl text-slate-900 dark:text-white mb-4">
                THE SEDVIK SOLUTION
              </h2>
              <ul className="space-y-3 text-sm text-slate-800 dark:text-gray-200">
                {industry.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-blue-600 flex-shrink-0" aria-hidden="true" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Matching Machines & Products */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div>
              <h2 className="font-display text-4xl text-slate-900 dark:text-white mb-6">
                MACHINES FOR {industry.name.toUpperCase()}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {matchedMachines.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/machines/${m.slug}`}
                    className="border border-slate-200 dark:border-[#1F2937] p-6 hover:border-blue-600 transition-colors block"
                  >
                    <h3 className="font-display text-2xl text-slate-900 dark:text-white mb-2">
                      {m.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-gray-400 mb-4">{m.tagline}</p>
                    <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase">
                      View Specs →
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {matchedProducts.length > 0 && (
              <div>
                <h2 className="font-display text-4xl text-slate-900 dark:text-white mb-6">
                  ROLL FORMED SECTIONS &amp; PROFILES
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {matchedProducts.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="border border-slate-200 dark:border-[#1F2937] p-6 hover:border-blue-600 transition-colors block"
                    >
                      <div className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase mb-1">
                        {p.category}
                      </div>
                      <h3 className="font-display text-2xl text-slate-900 dark:text-white mb-2">
                        {p.name}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-gray-400">{p.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {matchedBlogs.length > 0 && (
              <div>
                <h2 className="font-display text-4xl text-slate-900 dark:text-white mb-6">
                  RELATED ENGINEERING GUIDES
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchedBlogs.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/blog/${b.slug}`}
                      className="border border-slate-200 dark:border-[#1F2937] p-6 hover:border-blue-600 transition-colors block"
                    >
                      <div className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase mb-1">
                        {b.category}
                      </div>
                      <h3 className="font-display text-2xl text-slate-900 dark:text-white mb-2">
                        {b.shortTitle}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-gray-400">{b.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <FaqSection
          faqs={industry.faqs}
          title={`${industry.name.toUpperCase()} — FAQ`}
          eyebrow="Sector Questions"
          id="industry-faq"
        />
      </main>

      <Footer />
    </>
  );
}
