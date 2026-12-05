#!/usr/bin/env node
/**
 * Submit all canonical sedvik.com URLs to IndexNow (Bing, Copilot, Yandex, Seznam, Naver).
 * Run after deploying to production:
 *   node scripts/submit-indexnow.mjs
 */

const HOST = "sedvik.com";
const KEY = process.env.NEXT_PUBLIC_INDEXNOW_KEY || "sedvik2026indexnow8f4c1a9b3e7d5021";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function main() {
  console.log(`Fetching sitemap from ${SITEMAP_URL}...`);
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) throw new Error(`Failed to fetch sitemap: HTTP ${res.status}`);
  const xml = await res.text();
  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);

  if (urls.length === 0) {
    throw new Error("No URLs found in sitemap.xml");
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);
  const text = await response.text();
  if (text) console.log(text);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
