#!/usr/bin/env node
/**
 * End-to-end verification for Sedvik SEO, AEO/GEO endpoints, JSON-LD,
 * canonical tags, single-H1 WCAG check, image sitemap, and www -> apex 308 redirect.
 */

import http from "node:http";

const base = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3099";

function checkHostRedirect(path, host) {
  return new Promise((resolve, reject) => {
    const u = new URL(base + path);
    const req = http.request(
      {
        hostname: u.hostname,
        port: u.port,
        path: u.pathname,
        method: "GET",
        headers: { Host: host },
      },
      (res) => {
        res.resume();
        resolve({ status: res.statusCode, location: res.headers.location });
      }
    );
    req.on("error", reject);
    req.end();
  });
}

const htmlRoutes = [
  "/",
  "/about",
  "/exports",
  "/machines",
  "/machines/guard-rail-roll-forming-machine",
  "/machines/automotive-roll-forming-machine",
  "/products",
  "/products/solar-mounting-sections",
  "/industries",
  "/industries/automotive-oem",
  "/industries/highway-infrastructure",
  "/tools/roll-forming-estimator",
  "/glossary",
  "/blog",
  "/blog/top-roll-forming-machine-manufacturers-india-2026",
  "/blog/roll-forming-machine-price-india-2026-cost-breakdown",
  "/blog/automotive-roll-forming-india-oem-tolerance-guide",
  "/blog/solar-mounting-structure-roll-forming-guide-india",
  "/faq",
  "/privacy-policy",
  "/terms-of-service",
  "/quality-policy",
];

const endpoints = [
  ["/robots.txt", "Sitemap: https://sedvik.com/sitemap.xml"],
  ["/sitemap.xml", "https://sedvik.com/tools/roll-forming-estimator"],
  ["/image-sitemap.xml", "<image:loc>"],
  ["/llms.txt", "Roll Forming Line & Coil Estimator"],
  ["/llms-full.txt", "Cold Roll Forming Engineering Glossary"],
  ["/site-index.yaml", "glossary:"],
  ["/catalog.json", "standard-roll-forming-machine"],
  ["/feed.xml", '<rss version="2.0"'],
  ["/blog/index.json", "roll-forming-machine-price-india-2026-cost-breakdown"],
  ["/blog/top-roll-forming-machine-manufacturers-india-2026.md", "canonical_url:"],
  ["/machines/guard-rail-roll-forming-machine.md", "roll_forming_machine"],
  ["/products/solar-mounting-sections.md", "roll_formed_product"],
  ["/manifest.webmanifest", "Sedvik"],
  ["/sedvik2026indexnow8f4c1a9b3e7d5021.txt", "sedvik2026indexnow8f4c1a9b3e7d5021"],
  ["/opengraph-image", ""],
  ["/twitter-image", ""],
  ["/icon", ""],
  ["/apple-icon", ""],
];

async function main() {
  for (const r of htmlRoutes) {
    const res = await fetch(base + r);
    if (res.status !== 200) throw new Error(`${r} returned HTTP ${res.status}`);
    const html = await res.text();
    const h1Count = (html.match(/<h1[\s>]/g) || []).length;
    if (h1Count !== 1) throw new Error(`${r} has ${h1Count} <h1> tags (expected 1)`);
    if (!html.includes('rel="canonical"')) throw new Error(`${r} missing canonical link`);
    const ldMatches = Array.from(
      html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)
    );
    for (const m of ldMatches) {
      JSON.parse(m[1]);
    }
    console.log(`OK HTML     ${r.padEnd(58)} h1=${h1Count} jsonld=${ldMatches.length}`);
  }

  for (const [ep, needle] of endpoints) {
    const res = await fetch(base + ep);
    if (res.status !== 200) throw new Error(`${ep} returned HTTP ${res.status}`);
    const body = await res.text();
    if (needle && !body.includes(needle)) {
      throw new Error(`${ep} missing expected marker "${needle}"`);
    }
    console.log(
      `OK ENDPOINT ${ep.padEnd(58)} ${res.headers.get("content-type")} (${body.length} bytes)`
    );
  }

  const redir = await checkHostRedirect("/machines", "www.sedvik.com");
  const loc = redir.location;
  console.log(`OK REDIRECT www.sedvik.com/machines -> ${redir.status} ${loc}`);
  if (redir.status !== 308 || loc !== "https://sedvik.com/machines") {
    throw new Error(`Expected 308 -> https://sedvik.com/machines, got ${redir.status} ${loc}`);
  }

  console.log("\nALL 40 SEO, AEO/GEO, JSON-LD, AND REDIRECT CHECKS PASSED!");
}

main().catch((err) => {
  console.error("VERIFICATION FAILED:", err);
  process.exit(1);
});
