import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import RequestQuoteButton from "@/components/RequestQuoteButton";
import JsonLd from "@/components/JsonLd";
import { products, categories } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";
import { collectionPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Roll Formed Metal Products & Custom Steel Sections",
  description:
    "Precision cold-formed steel sections manufactured in Bangalore by Sedvik Industries: Custom Rollforming Sections (C/Z/U/Hat/Omega), Solar Mounting Rails, C-Rail Festoon Tracks, Security Fencing, CNC Wiper Carriers, Drywall Studs & Steel Door/Window Frames.",
  alternates: {
    canonical: absoluteUrl("/products"),
  },
  openGraph: {
    title: "Roll Formed Metal Products & Sections | Sedvik Industries",
    description:
      "Custom rollformed profiles in MS, GI, and Stainless Steel engineered with COPRA tooling in Peenya, Bangalore.",
    url: absoluteUrl("/products"),
    type: "website",
  },
};

export default function ProductsIndexPage() {
  const schema = collectionPageSchema({
    name: "Roll Formed Metal Products & Sections",
    description:
      "Complete catalog of cold-formed steel profiles and job-work rollforming sections manufactured by Sedvik Industries in Bangalore.",
    path: "/products",
    items: products.map((p) => ({
      name: p.name,
      path: `/products/${p.slug}`,
      description: p.tagline,
    })),
  });

  return (
    <>
      <JsonLd data={schema} />
      <Navbar lightBg />
      <QuoteModal />

      <main id="main-content" className="bg-white dark:bg-[#0A0A0A] min-h-screen">
        {/* Breadcrumb */}
        <div className="border-b border-slate-200 dark:border-[#1F2937] pt-20">
          <nav
            aria-label="Breadcrumb"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs text-slate-500 dark:text-gray-400 font-mono"
          >
            <Link href="/" className="hover:text-blue-600 dark:hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 dark:text-gray-200" aria-current="page">
              Roll Formed Products
            </span>
          </nav>
        </div>

        {/* Hero */}
        <section className="border-b border-slate-200 dark:border-[#1F2937] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="block w-8 h-px bg-blue-600" aria-hidden="true" />
                <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">
                  {products.length} Product Lines · Custom &amp; Job-Work Rollforming
                </span>
              </div>
              <h1 className="font-display text-5xl lg:text-8xl text-slate-900 dark:text-white leading-none mb-4">
                ROLL FORMED METAL SECTIONS
              </h1>
              <p className="text-slate-600 dark:text-gray-300 text-lg max-w-2xl leading-relaxed">
                Precision cold-formed sections in mild steel, galvanized iron, and stainless steel —
                produced to customer CAD drawings at our Peenya, Bangalore manufacturing facility.
              </p>
            </div>
            <RequestQuoteButton
              trigger="products_hub_hero"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors whitespace-nowrap"
            />
          </div>
        </section>

        {/* Grouped by Category */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {categories.map((cat) => {
              const items = products.filter((p) => p.category === cat);
              return (
                <div key={cat}>
                  <h2 className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white mb-6 pb-3 border-b border-slate-200 dark:border-[#1F2937]">
                    {cat.toUpperCase()}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((product) => (
                      <article
                        key={product.slug}
                        className="group border border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#0A0A0A] hover:border-blue-600/50 transition-colors flex flex-col"
                      >
                        <Link href={`/products/${product.slug}`} className="flex flex-col h-full">
                          {product.image && (
                            <div className="relative w-full h-52 bg-white overflow-hidden border-b border-slate-200 dark:border-[#1F2937]">
                              <Image
                                src={product.image}
                                alt={`${product.name} — ${product.category} by Sedvik Industries`}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-contain object-center p-2 group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          )}
                          <div className="p-6 flex flex-col flex-1">
                            <h3 className="font-display text-2xl lg:text-3xl text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                              {product.name}
                            </h3>
                            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-5 flex-1">
                              {product.tagline}
                            </p>
                            <span className="text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase">
                              View Specifications →
                            </span>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
