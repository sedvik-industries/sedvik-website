import { COMPANY, SITE_URL, absoluteUrl } from "@/lib/site";
import { machines, type Machine } from "@/lib/machines";
import { products, type Product } from "@/lib/products";
import type { BlogPost } from "@/lib/blog";
import type { Industry } from "@/lib/industries";
import type { GlossaryTerm } from "@/lib/glossary";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LOCAL_BIZ_ID = `${SITE_URL}/#localbusiness`;

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: COMPANY.name,
    alternateName: COMPANY.alternateName,
    url: SITE_URL,
    logo: absoluteUrl("/opengraph-image"),
    image: absoluteUrl("/factory.jpg"),
    description:
      "Custom cold roll forming machine manufacturer and precision roll-formed metal profile supplier in Peenya Industrial Area, Bengaluru (Bangalore), India since 1986. COPRA Germany roll tooling design, in-house CNC turning, 300+ machines delivered worldwide.",
    foundingDate: COMPANY.foundingDate,
    email: COMPANY.email,
    telephone: COMPANY.phoneMobile,
    address: {
      "@type": "PostalAddress",
      ...COMPANY.address,
    },
    founder: {
      "@type": "Person",
      name: "A.S. Shetty",
      jobTitle: "Founder",
      description:
        "Founder of Sedvik Industries with 18+ years prior experience at DEMAG AG (Germany), Tube Products of India, and TI Metal Sections Ltd.",
    },
    employee: {
      "@type": "Person",
      name: "Vivek Shetty",
      jobTitle: "Chief Executive Officer",
      description:
        "CEO of Sedvik Industries with international rollforming experience at Chicago Roll Company (USA) and Shape Corporation (USA).",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phoneMobile,
        contactType: "sales",
        email: COMPANY.email,
        areaServed: ["IN", "AE", "KW", "SA", "Worldwide"],
        availableLanguage: ["English", "Hindi", "Kannada"],
      },
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phoneOffice,
        contactType: "customer service",
        email: COMPANY.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Kannada"],
      },
    ],
    knowsAbout: COMPANY.knowsAbout,
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide Export" },
    ],
  };
}

export function localBusinessSchema() {
  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": LOCAL_BIZ_ID,
    name: COMPANY.name,
    url: SITE_URL,
    image: absoluteUrl("/factory.jpg"),
    telephone: COMPANY.phoneMobile,
    email: COMPANY.email,
    priceRange: COMPANY.priceRange,
    foundingDate: COMPANY.foundingDate,
    address: {
      "@type": "PostalAddress",
      ...COMPANY.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: COMPANY.geo.latitude,
      longitude: COMPANY.geo.longitude,
    },
    hasMap: COMPANY.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: COMPANY.openingHours.dayOfWeek,
        opens: COMPANY.openingHours.opens,
        closes: COMPANY.openingHours.closes,
      },
    ],
    parentOrganization: { "@id": ORG_ID },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: COMPANY.name,
    url: SITE_URL,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function offerCatalogSchema() {
  return {
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/#catalog`,
    name: "Sedvik Industries Roll Forming Machines & Metal Profiles Catalog",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Roll Forming Machines",
        itemListElement: machines.map((m, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: m.name,
            description: m.tagline,
            url: absoluteUrl(`/machines/${m.slug}`),
            image: absoluteUrl(m.image),
          },
        })),
      },
      {
        "@type": "OfferCatalog",
        name: "Roll Formed Metal Products & Sections",
        itemListElement: products.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: p.name,
            description: p.tagline,
            url: absoluteUrl(`/products/${p.slug}`),
            ...(p.image ? { image: absoluteUrl(p.image) } : {}),
          },
        })),
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function homepageGraphSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      localBusinessSchema(),
      websiteSchema(),
      offerCatalogSchema(),
      faqSchema(faqs),
    ],
  };
}

export function machinePageSchema(
  machine: Machine,
  faqs: { question: string; answer: string }[]
) {
  const url = absoluteUrl(`/machines/${machine.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: machine.name,
        description: machine.description,
        sku: `SEDVIK-M-${machine.slug.toUpperCase().slice(0, 18)}`,
        category: "Industrial Roll Forming Machinery",
        image: absoluteUrl(machine.image),
        url,
        brand: { "@type": "Brand", name: COMPANY.name },
        manufacturer: { "@id": ORG_ID, "@type": "Organization", name: COMPANY.name, url: SITE_URL },
        countryOfOrigin: { "@type": "Country", name: "India" },
        additionalProperty: machine.specs.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value,
        })),
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: "INR",
          availability: "https://schema.org/MadeToOrder",
          businessFunction: "http://purl.org/goodrelations/v1#Sell",
          seller: { "@id": ORG_ID, "@type": "Organization", name: COMPANY.name },
        },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Machines", path: "/machines" },
        { name: machine.name, path: `/machines/${machine.slug}` },
      ]),
      faqSchema(faqs),
    ],
  };
}

export function productPageSchema(
  product: Product,
  faqs: { question: string; answer: string }[]
) {
  const url = absoluteUrl(`/products/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: product.name,
        description: product.description,
        sku: `SEDVIK-P-${product.slug.toUpperCase().slice(0, 18)}`,
        category: product.category,
        ...(product.image ? { image: absoluteUrl(product.image) } : {}),
        url,
        brand: { "@type": "Brand", name: COMPANY.name },
        manufacturer: { "@id": ORG_ID, "@type": "Organization", name: COMPANY.name, url: SITE_URL },
        countryOfOrigin: { "@type": "Country", name: "India" },
        additionalProperty: product.specs.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value,
        })),
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: "INR",
          availability: "https://schema.org/MadeToOrder",
          businessFunction: "http://purl.org/goodrelations/v1#Sell",
          seller: { "@id": ORG_ID, "@type": "Organization", name: COMPANY.name },
        },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: product.name, path: `/products/${product.slug}` },
      ]),
      faqSchema(faqs),
    ],
  };
}

export function collectionPageSchema(params: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string; description: string }[];
}) {
  const url = absoluteUrl(params.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: params.name,
        description: params.description,
        url,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: params.items.length,
          itemListElement: params.items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            description: item.description,
            url: absoluteUrl(item.path),
          })),
        },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: params.name, path: params.path },
      ]),
    ],
  };
}

export function blogPostSchema(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: "en-IN",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: absoluteUrl("/opengraph-image"),
        keywords: post.keywords.join(", "),
        author: {
          "@type": post.author.name.includes("Team") ? "Organization" : "Person",
          name: post.author.name,
          description: `${post.author.role} - ${post.author.credentials}`,
        },
        publisher: {
          "@id": ORG_ID,
          "@type": "Organization",
          name: COMPANY.name,
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/opengraph-image"),
          },
        },
        about: post.keywords.map((kw) => ({ "@type": "Thing", name: kw })),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Engineering Guides & Comparisons", path: "/blog" },
        { name: post.shortTitle, path: `/blog/${post.slug}` },
      ]),
      ...(post.faqs.length > 0 ? [faqSchema(post.faqs)] : []),
    ],
  };
}

export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#aboutpage`,
        name: "About Sedvik Industries - Roll Forming Pioneers Since 1986",
        url: absoluteUrl("/about"),
        mainEntity: { "@id": ORG_ID },
      },
      organizationSchema(),
      localBusinessSchema(),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
      ]),
    ],
  };
}

export function industryPageSchema(industry: Industry) {
  const url = absoluteUrl(`/industries/${industry.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `${industry.name} Roll Forming Machines & Profiles`,
        description: industry.description,
        url,
        serviceType: `Cold Roll Forming Machinery for ${industry.name}`,
        provider: { "@id": ORG_ID, "@type": "Organization", name: COMPANY.name, url: SITE_URL },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "Place", name: "Worldwide Export" },
        ],
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Industries", path: "/industries" },
        { name: industry.name, path: `/industries/${industry.slug}` },
      ]),
      ...(industry.faqs.length > 0 ? [faqSchema(industry.faqs)] : []),
    ],
  };
}

export function glossaryPageSchema(terms: GlossaryTerm[]) {
  const url = absoluteUrl("/glossary");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet",
        "@id": `${url}#glossary`,
        name: "Cold Roll Forming & Tooling Engineering Glossary",
        description:
          "Authoritative engineering definitions for cold roll forming, COPRA RF flower patterns, springback, edge wave, W-beam guard rails, and metal section tooling.",
        url,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
        hasDefinedTerm: terms.map((t) => ({
          "@type": "DefinedTerm",
          "@id": `${url}#${t.slug}`,
          name: t.term,
          description: t.definition,
          inDefinedTermSet: `${url}#glossary`,
        })),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Engineering Glossary", path: "/glossary" },
      ]),
    ],
  };
}

export function estimatorToolSchema() {
  const url = absoluteUrl("/tools/roll-forming-estimator");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: "Roll Forming Line & Coil Weight Estimator",
        url,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        description:
          "Free engineering calculator by Sedvik Industries to estimate roll forming station count, motor horsepower, coil strip weight per metre, and recommended machine lines for MS, GI, SS, HSS, and Aluminium profiles.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        publisher: { "@id": ORG_ID },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Engineering Tools", path: "/tools/roll-forming-estimator" },
      ]),
    ],
  };
}
