import { NextResponse } from "next/server";
import { machines } from "@/lib/machines";
import { products } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const entries: string[] = [
    `  <url>
    <loc>${SITE_URL}</loc>
    <image:image>
      <image:loc>${SITE_URL}/factory.jpg</image:loc>
      <image:title>Sedvik Industries Roll Forming Production Floor — Peenya, Bangalore</image:title>
      <image:caption>Precision cold roll forming machine manufacturing facility in Peenya Industrial Area, Bengaluru, India</image:caption>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/gallery/2b.jpg</image:loc>
      <image:title>Sedvik Industries IMTEX Exhibition Stand</image:title>
    </image:image>
    <image:image>
      <image:loc>${SITE_URL}/gallery/11b.jpg</image:loc>
      <image:title>CNC-Machined COPRA Roll Forming Rolls</image:title>
    </image:image>
  </url>`,
    ...machines.map(
      (m) => `  <url>
    <loc>${SITE_URL}/machines/${m.slug}</loc>
    <image:image>
      <image:loc>${SITE_URL}${m.image}</image:loc>
      <image:title>${esc(`${m.name} — Sedvik Industries Bangalore`)}</image:title>
      <image:caption>${esc(m.tagline)}</image:caption>
    </image:image>
  </url>`
    ),
    ...products
      .filter((p) => Boolean(p.image))
      .map(
        (p) => `  <url>
    <loc>${SITE_URL}/products/${p.slug}</loc>
    <image:image>
      <image:loc>${SITE_URL}${p.image}</image:loc>
      <image:title>${esc(`${p.name} — ${p.category} by Sedvik Industries`)}</image:title>
      <image:caption>${esc(p.tagline)}</image:caption>
    </image:image>
  </url>`
      ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
