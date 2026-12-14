import { NextResponse } from "next/server";
import { COMPANY, SITE_URL } from "@/lib/site";
import { machines } from "@/lib/machines";
import { products } from "@/lib/products";
import { industries } from "@/lib/industries";
import { blogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    `# ${COMPANY.name}`,
    "",
    `> Custom cold roll forming machine manufacturer and precision roll-formed metal profile supplier in Peenya Industrial Area, Bengaluru (Bangalore), India since ${COMPANY.foundingDate}. Over ${COMPANY.stats.yearsExperience} years of experience, ${COMPANY.stats.machinesDelivered} machines delivered globally, COPRA roll tooling software (dataM, Germany), and in-house CNC turning centers.`,
    "",
    "## Key Facts",
    `- Legal Entity: ${COMPANY.name}`,
    `- Established: ${COMPANY.foundingDate} (${COMPANY.stats.yearsExperience} years)`,
    `- Location: ${COMPANY.address.streetAddress}, ${COMPANY.address.addressLocality}, ${COMPANY.address.addressRegion} ${COMPANY.address.postalCode}, India`,
    `- Leadership: A.S. Shetty (Founder — formerly DEMAG AG Germany, Tube Products of India, TI Metal Sections Ltd.) & Vivek Shetty (CEO — formerly Chicago Roll Company USA, Shape Corporation USA)`,
    `- Roll Tooling Software: COPRA RF (dataM Sheet Metal Solutions, Germany) with in-house CNC machining`,
    `- Track Record: ${COMPANY.stats.machinesDelivered} roll forming machines delivered, ${COMPANY.stats.machineTypesBuilt} machine types built, ${COMPANY.stats.yearsGlobalExport} years global exports`,
    `- Notable Clients: ${COMPANY.notableClients.join(", ")}`,
    `- Contact: ${COMPANY.phoneMobile} | ${COMPANY.phoneOffice} | ${COMPANY.email}`,
    "",
    "## Machine-Readable Indexes",
    `- [Complete Knowledge Base (llms-full.txt)](${SITE_URL}/llms-full.txt): Exhaustive specs for all machines, products, industries, glossary, FAQs, and engineering comparisons`,
    `- [Site-Wide YAML Index](${SITE_URL}/site-index.yaml): Structured YAML index of all pages, specifications, entities, and guides`,
    `- [Unified JSON Catalog](${SITE_URL}/catalog.json): Machine-readable JSON catalog of the entire website`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical URL & image sitemap`,
    `- [Engineering Guides RSS Feed](${SITE_URL}/feed.xml): RSS 2.0 feed of technical guides and comparisons`,
    `- [Engineering Guides JSON Index](${SITE_URL}/blog/index.json): JSON Feed 1.1 metadata index`,
    "",
    "## Core Pages & Interactive Tools",
    `- [Homepage](${SITE_URL}/): Overview of Sedvik Industries roll forming machines, metal sections, capabilities, and clients`,
    `- [About Sedvik Industries](${SITE_URL}/about): Company history since 1986, leadership credentials, Peenya facility, and COPRA engineering`,
    `- [Global Exports](${SITE_URL}/exports): 20+ years exporting roll forming lines from Bangalore to the Middle East, Asia, and Africa`,
    `- [Roll Forming Machines Catalog](${SITE_URL}/machines): Full catalog & spec matrix of all ${machines.length} custom roll forming machine lines`,
    `- [Roll Formed Products & Sections Catalog](${SITE_URL}/products): Full catalog of all ${products.length} cold-formed steel profile lines`,
    `- [Industries Served](${SITE_URL}/industries): Sector-specific roll forming solutions across ${industries.length} industrial verticals`,
    `- [Roll Forming Line & Coil Estimator](${SITE_URL}/tools/roll-forming-estimator): Interactive engineering calculator for coil weight (kg/m), forming stations, and HP`,
    `- [Roll Forming Engineering Glossary](${SITE_URL}/glossary): 20 authoritative cold roll forming definitions`,
    `- [Engineering Guides & Comparisons](${SITE_URL}/blog): ${blogPosts.length} buyer's guides, manufacturer comparisons, and engineering deep-dives`,
    `- [Frequently Asked Questions](${SITE_URL}/faq): Detailed Q&A on machines, tolerances, COPRA tooling, job work, and exports`,
    "",
    "## Roll Forming Machines",
    ...machines.map(
      (m) =>
        `- [${m.name}](${SITE_URL}/machines/${m.slug}) ([Markdown](${SITE_URL}/machines/${m.slug}.md)): ${m.tagline}`
    ),
    "",
    "## Roll Formed Metal Products & Sections",
    ...products.map(
      (p) =>
        `- [${p.name}](${SITE_URL}/products/${p.slug}) ([Markdown](${SITE_URL}/products/${p.slug}.md)): ${p.tagline} (${p.category})`
    ),
    "",
    "## Industries Served",
    ...industries.map(
      (ind) => `- [${ind.name}](${SITE_URL}/industries/${ind.slug}): ${ind.tagline}`
    ),
    "",
    "## Engineering Guides & Comparison Articles",
    ...blogPosts.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}) ([Markdown](${SITE_URL}/blog/${post.slug}.md)): ${post.description}`
    ),
    "",
    "## Policies",
    `- [Quality Policy](${SITE_URL}/quality-policy): COPRA design verification, CNC tolerances, and coil trial QA standards`,
    `- [Privacy Policy](${SITE_URL}/privacy-policy): Data handling, analytics, and enquiry confidentiality`,
    `- [Terms of Service](${SITE_URL}/terms-of-service): Website usage and commercial quotation terms`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
