import { NextResponse } from "next/server";
import { machines, getMachine } from "@/lib/machines";
import { getMachineFaqs } from "@/lib/faqs";
import { SITE_URL, COMPANY } from "@/lib/site";

export function generateStaticParams() {
  return machines.map((m) => ({ slug: m.slug }));
}

export function GET(
  _req: Request,
  { params }: { params: { slug: string } }
) {
  const m = getMachine(params.slug);
  if (!m) return new NextResponse("Not found", { status: 404 });

  const faqs = getMachineFaqs(m);
  const lines = [
    "---",
    `name: ${JSON.stringify(m.name)}`,
    `type: "roll_forming_machine"`,
    `manufacturer: ${JSON.stringify(COMPANY.name)}`,
    `canonical_url: ${JSON.stringify(`${SITE_URL}/machines/${m.slug}`)}`,
    `image_url: ${JSON.stringify(`${SITE_URL}${m.image}`)}`,
    `location: "Peenya Industrial Area, Phase IV, Bengaluru, India"`,
    "---",
    "",
    `# ${m.name}`,
    "",
    `> ${m.tagline}`,
    "",
    m.description,
    "",
    "## Technical Specifications",
    ...m.specs.map((s) => `- **${s.label}:** ${s.value}`),
    "",
    "## Key Engineering Features",
    ...m.features.map((f) => `- ${f}`),
    "",
    "## Industrial Applications",
    ...m.applications.map((a) => `- ${a}`),
    "",
    "## Frequently Asked Questions",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "---",
    `Request a custom quotation: ${SITE_URL}/machines/${m.slug} | ${COMPANY.phoneMobile} | ${COMPANY.email}`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
