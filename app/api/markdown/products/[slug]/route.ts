import { NextResponse } from "next/server";
import { products, getProduct } from "@/lib/products";
import { getProductFaqs } from "@/lib/faqs";
import { SITE_URL, COMPANY } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const p = getProduct(params.slug);
  if (!p) return new NextResponse("Not found", { status: 404 });

  const faqs = getProductFaqs(p);
  const lines = [
    "---",
    `name: ${JSON.stringify(p.name)}`,
    `type: "roll_formed_product"`,
    `category: ${JSON.stringify(p.category)}`,
    `manufacturer: ${JSON.stringify(COMPANY.name)}`,
    `canonical_url: ${JSON.stringify(`${SITE_URL}/products/${p.slug}`)}`,
    ...(p.image ? [`image_url: ${JSON.stringify(`${SITE_URL}${p.image}`)}`] : []),
    `location: "Peenya Industrial Area, Phase IV, Bengaluru, India"`,
    "---",
    "",
    `# ${p.name}`,
    "",
    `> ${p.tagline}`,
    "",
    p.description,
    "",
    "## Specifications",
    ...p.specs.map((s) => `- **${s.label}:** ${s.value}`),
    "",
    "## Key Features",
    ...p.features.map((f) => `- ${f}`),
    "",
    "## Applications",
    ...p.applications.map((a) => `- ${a}`),
    "",
    "## Frequently Asked Questions",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "---",
    `Request a custom quotation: ${SITE_URL}/products/${p.slug} | ${COMPANY.phoneMobile} | ${COMPANY.email}`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
