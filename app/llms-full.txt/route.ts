import { NextResponse } from "next/server";
import { COMPANY, SITE_URL } from "@/lib/site";
import { machines } from "@/lib/machines";
import { products } from "@/lib/products";
import { industries } from "@/lib/industries";
import { glossaryTerms } from "@/lib/glossary";
import { globalFaqs } from "@/lib/faqs";
import { blogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export function GET() {
  const parts: string[] = [
    `# ${COMPANY.name} - Complete Technical & Commercial Knowledge Base`,
    `Canonical URL: ${SITE_URL}`,
    `Last Updated: 2026-12-14`,
    "",
    "## 1. Company Overview",
    `${COMPANY.name} is an Indian precision industrial engineering company established in ${COMPANY.foundingDate} in Peenya Industrial Area, Phase IV, Bengaluru (Bangalore), Karnataka, India. With ${COMPANY.stats.yearsExperience} years of continuous operation, ${COMPANY.stats.machinesDelivered} roll forming machines delivered across ${COMPANY.stats.machineTypesBuilt} machine types, and ${COMPANY.stats.yearsGlobalExport} years of global export experience, Sedvik designs and manufactures turnkey cold roll forming lines and custom roll-formed metal sections.`,
    "",
    "### Contact & Facility",
    `- Address: ${COMPANY.address.streetAddress}, ${COMPANY.address.addressLocality}, ${COMPANY.address.addressRegion} ${COMPANY.address.postalCode}, India`,
    `- Mobile / WhatsApp: ${COMPANY.phoneMobile} (${COMPANY.whatsappUrl})`,
    `- Office Phone: ${COMPANY.phoneOffice} / ${COMPANY.phoneOfficeAlt}`,
    `- Email: ${COMPANY.email}`,
    `- Geo Coordinates: ${COMPANY.geo.latitude}, ${COMPANY.geo.longitude}`,
    "",
    "### Leadership",
    ...COMPANY.leadership.map((l) => `- **${l.name}** (${l.role}): ${l.bio}`),
    "",
    "### Core Differentiators & Clients",
    "- Roll tooling designed using COPRA RF software (dataM Sheet Metal Solutions, Germany).",
    "- In-house CNC turning centers for complete quality control and drop-in spare roll accuracy.",
    "- Achieves tolerances as tight as ±0.1 mm on automotive structural and CNC wiper carrier sections.",
    "- Embossed rolling shutter machinery, first of its kind in India.",
    `- Trusted by industrial buyers including: ${COMPANY.notableClients.join(", ")}.`,
    `- Global Exports & Turnkey Commissioning: ${SITE_URL}/exports (15+ years exporting container-packed roll forming lines with FAT trial videos, spare roll packs, and remote or on-site commissioning).`,
    `- Free Engineering Tool: ${SITE_URL}/tools/roll-forming-estimator`,
    "",
    "---",
    "",
    `## 2. Roll Forming Machines (${machines.length} Lines)`,
    "",
  ];

  for (const m of machines) {
    parts.push(`### ${m.name}`);
    parts.push(`URL: ${SITE_URL}/machines/${m.slug} | Markdown: ${SITE_URL}/machines/${m.slug}.md`);
    parts.push(`Summary: ${m.tagline}`);
    parts.push("", m.description, "", "**Specifications:**");
    for (const s of m.specs) parts.push(`- ${s.label}: ${s.value}`);
    parts.push("", "**Key Features:**");
    for (const f of m.features) parts.push(`- ${f}`);
    parts.push("", "**Industrial Applications:**");
    for (const a of m.applications) parts.push(`- ${a}`);
    parts.push("");
  }

  parts.push("---", "", `## 3. Roll Formed Metal Products & Sections (${products.length} Lines)`, "");
  for (const p of products) {
    parts.push(`### ${p.name} (${p.category})`);
    parts.push(`URL: ${SITE_URL}/products/${p.slug} | Markdown: ${SITE_URL}/products/${p.slug}.md`);
    parts.push(`Summary: ${p.tagline}`);
    parts.push("", p.description, "", "**Specifications:**");
    for (const s of p.specs) parts.push(`- ${s.label}: ${s.value}`);
    parts.push("", "**Key Features:**");
    for (const f of p.features) parts.push(`- ${f}`);
    parts.push("", "**Applications:**");
    for (const a of p.applications) parts.push(`- ${a}`);
    parts.push("");
  }

  parts.push("---", "", `## 4. Industries Served (${industries.length} Sectors)`, "");
  for (const ind of industries) {
    parts.push(`### ${ind.name}`);
    parts.push(`URL: ${SITE_URL}/industries/${ind.slug}`);
    parts.push(ind.description, "");
    for (const s of ind.specs) parts.push(`- ${s.label}: ${s.value}`);
    parts.push("");
  }

  parts.push("---", "", `## 5. Cold Roll Forming Engineering Glossary (${glossaryTerms.length} Terms)`, "");
  for (const g of glossaryTerms) {
    parts.push(`- **${g.term}** (${g.category}): ${g.definition}`);
  }
  parts.push("");

  parts.push("---", "", "## 6. Frequently Asked Questions", "");
  for (const faq of globalFaqs) {
    parts.push(`### Q: ${faq.question}`, `A: ${faq.answer}`, "");
  }

  parts.push("---", "", `## 7. Engineering Guides & Comparison Articles (${blogPosts.length} Guides)`, "");
  for (const post of blogPosts) {
    parts.push(`### ${post.title}`);
    parts.push(`URL: ${SITE_URL}/blog/${post.slug} | Markdown: ${SITE_URL}/blog/${post.slug}.md`);
    parts.push(`Category: ${post.category} | Author: ${post.author.name} (${post.author.role}) | Updated: ${post.updatedAt}`);
    parts.push("", `**Direct Answer:** ${post.quickAnswer}`, "", "**Key Takeaways:**");
    for (const tk of post.keyTakeaways) parts.push(`- ${tk}`);
    parts.push("");
    for (const sec of post.sections) {
      parts.push(`#### ${sec.heading}`);
      for (const para of sec.paragraphs) parts.push(para, "");
      if (sec.bullets) {
        for (const b of sec.bullets) parts.push(`- ${b}`);
        parts.push("");
      }
      if (sec.table) {
        parts.push(`| ${sec.table.headers.join(" | ")} |`);
        parts.push(`| ${sec.table.headers.map(() => "---").join(" | ")} |`);
        for (const row of sec.table.rows) parts.push(`| ${row.join(" | ")} |`);
        parts.push("");
      }
    }
  }

  return new NextResponse(parts.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
