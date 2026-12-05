#!/usr/bin/env node
/**
 * Comprehensive Playwright E2E, Responsive (1440px & 390px), Dark/Light Mode,
 * Accessibility, GA4 dataLayer, Screenshot & Video Recording audit suite.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(
  process.env.PLAYWRIGHT_MODULE ||
    "/home/buddywhitman/.nvm/versions/node/v24.16.0/lib/node_modules/@playwright/test"
);

const BASE_URL = process.env.E2E_BASE_URL || "http://127.0.0.1:3099";
const OUT_DIR =
  process.env.E2E_OUT_DIR ||
  "/mnt/c/Users/buddywhitman/.gemini/antigravity/brain/804c9cee-e3d4-4d41-a4f2-3618eaf2275b/e2e-audit";

fs.mkdirSync(path.join(OUT_DIR, "screenshots"), { recursive: true });
fs.mkdirSync(path.join(OUT_DIR, "videos"), { recursive: true });

const ROUTES = [
  { path: "/", name: "home" },
  { path: "/about", name: "about" },
  { path: "/machines", name: "machines" },
  { path: "/machines/guard-rail-roll-forming-machine", name: "machine-detail" },
  { path: "/products", name: "products" },
  { path: "/products/solar-mounting-sections", name: "product-detail" },
  { path: "/industries", name: "industries" },
  { path: "/industries/automotive-oem", name: "industry-detail" },
  { path: "/tools/roll-forming-estimator", name: "estimator" },
  { path: "/glossary", name: "glossary" },
  { path: "/blog", name: "blog" },
  { path: "/blog/top-roll-forming-machine-manufacturers-india-2026", name: "blog-post" },
  { path: "/faq", name: "faq" },
  { path: "/privacy-policy", name: "privacy-policy" },
  { path: "/not-found-test-page", name: "404-page", expectStatus: 404 },
];

async function auditPageLayout(page, label) {
  return page.evaluate((lbl) => {
    const issues = [];
    const docEl = document.documentElement;
    const overflowX = docEl.scrollWidth - window.innerWidth;
    if (overflowX > 2) {
      issues.push(`Horizontal overflow: scrollWidth=${docEl.scrollWidth} > innerWidth=${window.innerWidth}`);
    }

    const h1s = document.querySelectorAll("h1");
    if (h1s.length !== 1) {
      issues.push(`Expected 1 <h1>, found ${h1s.length}`);
    }

    const main = document.querySelector("main#main-content");
    if (!main) {
      issues.push("Missing <main id='main-content'>");
    }

    // Check navbar height / wrapping on desktop
    const header = document.querySelector("header nav");
    if (header && window.innerWidth >= 1024) {
      const links = Array.from(header.querySelectorAll("a, button")).filter(
        (el) => el.offsetParent !== null
      );
      for (const el of links) {
        const rect = el.getBoundingClientRect();
        if (rect.height > 54) {
          issues.push(`Header item wrapped tall (${Math.round(rect.height)}px): "${el.textContent?.trim()}"`);
        }
        if (rect.right > window.innerWidth + 1) {
          issues.push(`Header item clips viewport right: "${el.textContent?.trim()}"`);
        }
      }
    }

    // Check broken images
    const imgs = Array.from(document.querySelectorAll("img"));
    const brokenImgs = imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute("src") || img.alt);
    if (brokenImgs.length > 0) {
      issues.push(`Broken images (${brokenImgs.length}): ${brokenImgs.slice(0, 3).join(", ")}`);
    }

    // Check invisible headings stuck at opacity 0
    const hiddenHeadings = Array.from(document.querySelectorAll("h1, h2, h3")).filter((h) => {
      const style = window.getComputedStyle(h);
      return parseFloat(style.opacity) < 0.5 && !h.classList.contains("sr-only");
    });
    if (hiddenHeadings.length > 0) {
      issues.push(
        `Low-opacity headings (${hiddenHeadings.length}): ${hiddenHeadings
          .map((h) => h.textContent?.trim().slice(0, 30))
          .join(", ")}`
      );
    }

    // Check heading hierarchy (no skipped levels like h1 -> h3)
    const levels = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6"))
      .filter((h) => h.offsetParent !== null || h.classList.contains("sr-only"))
      .map((h) => parseInt(h.tagName.slice(1), 10));
    for (let i = 1; i < levels.length; i++) {
      if (levels[i] > levels[i - 1] + 1) {
        issues.push(`Skipped heading level: h${levels[i - 1]} -> h${levels[i]}`);
        break;
      }
    }

    return {
      label: lbl,
      scrollWidth: docEl.scrollWidth,
      innerWidth: window.innerWidth,
      scrollHeight: docEl.scrollHeight,
      imgCount: imgs.length,
      issues,
    };
  }, label);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const report = { desktop: [], desktopDark: [], mobile: [], journeys: [], consoleErrors: [] };

  try {
    // 1. Desktop 1440x900 Light + Dark Audit
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await desktopCtx.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        const text = msg.text();
        if (!text.includes("googletagmanager") && !text.includes("maps.google")) {
          report.consoleErrors.push({ ctx: "desktop", text });
        }
      }
    });
    page.on("pageerror", (err) => {
      report.consoleErrors.push({ ctx: "desktop-pageerror", text: String(err) });
    });

    for (const r of ROUTES) {
      const resp = await page.goto(BASE_URL + r.path, { waitUntil: "networkidle" });
      const expected = r.expectStatus || 200;
      if (resp && resp.status() !== expected) {
        report.consoleErrors.push({
          ctx: `status-${r.name}`,
          text: `Expected HTTP ${expected}, got ${resp.status()}`,
        });
      }
      // Scroll through page slowly enough for lazy Next/Image decoding, then wait for all imgs
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((res) => setTimeout(res, 110));
        }
        window.scrollTo(0, 0);
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  img.addEventListener("load", resolve, { once: true });
                  img.addEventListener("error", resolve, { once: true });
                  setTimeout(resolve, 4000);
                })
          )
        );
      });
      await page.waitForTimeout(250);

      const audit = await auditPageLayout(page, `desktop-light:${r.name}`);
      report.desktop.push(audit);

      await page.screenshot({
        path: path.join(OUT_DIR, "screenshots", `desktop-light-${r.name}.png`),
        fullPage: true,
      });
    }

    // Also test 1280px desktop navbar fit + dark mode screenshots of key new pages
    await page.setViewportSize({ width: 1280, height: 800 });
    const darkSample = ["home", "about", "machines", "industries", "estimator", "blog-post", "glossary"];
    for (const r of ROUTES.filter((x) => darkSample.includes(x.name))) {
      await page.goto(BASE_URL + r.path, { waitUntil: "networkidle" });
      await page.evaluate(() => {
        localStorage.setItem("sedvik-theme", "dark");
        document.documentElement.classList.add("dark");
      });
      await page.waitForTimeout(200);
      const audit = await auditPageLayout(page, `desktop1280-dark:${r.name}`);
      report.desktopDark.push(audit);
      await page.screenshot({
        path: path.join(OUT_DIR, "screenshots", `desktop-dark-${r.name}.png`),
        fullPage: false,
      });
    }
    await desktopCtx.close();

    // 2. Mobile 390x844 Light & Dark Audit
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const mPage = await mobileCtx.newPage();
    mPage.on("pageerror", (err) => {
      report.consoleErrors.push({ ctx: "mobile-pageerror", text: String(err) });
    });

    const mobileRoutes = [
      "home",
      "about",
      "machines",
      "machine-detail",
      "products",
      "industries",
      "industry-detail",
      "estimator",
      "glossary",
      "blog",
      "blog-post",
      "faq",
    ];
    for (const r of ROUTES.filter((x) => mobileRoutes.includes(x.name))) {
      await mPage.goto(BASE_URL + r.path, { waitUntil: "networkidle" });
      await mPage.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((res) => setTimeout(res, 110));
        }
        window.scrollTo(0, 0);
        const imgs = Array.from(document.querySelectorAll("img"));
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  img.addEventListener("load", resolve, { once: true });
                  img.addEventListener("error", resolve, { once: true });
                  setTimeout(resolve, 4000);
                })
          )
        );
      });
      await mPage.waitForTimeout(250);
      const audit = await auditPageLayout(mPage, `mobile-390:${r.name}`);
      report.mobile.push(audit);
      await mPage.screenshot({
        path: path.join(OUT_DIR, "screenshots", `mobile-390-${r.name}.png`),
        fullPage: true,
      });
    }
    await mobileCtx.close();

    // 3. Interactive E2E User Journeys with REAL Video Recording!
    const e2eDesktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      recordVideo: {
        dir: path.join(OUT_DIR, "videos"),
        size: { width: 1280, height: 720 },
      },
    });
    const ePage = await e2eDesktopCtx.newPage();

    // Journey A: UTM attribution + Machine Detail -> Quote Modal Pre-selection -> Form Start -> Abandon tracking
    await ePage.goto(
      `${BASE_URL}/machines/guard-rail-roll-forming-machine?utm_source=google&utm_medium=cpc&utm_campaign=guardrail_india`,
      { waitUntil: "networkidle" }
    );
    await ePage.locator("aside button", { hasText: "Request a Quote" }).click();
    await ePage.waitForSelector("#quote-modal-title");
    const preselectedVal = await ePage.locator("#quote-machine").inputValue();
    await ePage.fill("#quote-name", "Arjun Mehta");
    await ePage.locator("#quote-name").blur();
    await ePage.screenshot({
      path: path.join(OUT_DIR, "screenshots", "e2e-quote-modal-preselected.png"),
    });
    await ePage.keyboard.press("Escape");
    await ePage.waitForTimeout(300);

    const eventsA = await ePage.evaluate(() => window.dataLayer || []);
    const eventNamesA = eventsA.map((e) => e.event || (Array.isArray(e) ? e[1] : ""));
    report.journeys.push({
      name: "Machine Detail -> Quote Modal -> Abandon Funnel",
      passed:
        preselectedVal === "Guard Rail Roll Forming Machine" &&
        JSON.stringify(eventsA).includes("quote_modal_open") &&
        JSON.stringify(eventsA).includes("quote_form_start") &&
        JSON.stringify(eventsA).includes("quote_form_abandon"),
      preselectedVal,
      capturedEventsCount: eventNamesA.length,
    });

    // Journey B: Interactive Roll Forming Estimator -> Pre-filled Quote Modal
    await ePage.goto(`${BASE_URL}/tools/roll-forming-estimator`, {
      waitUntil: "networkidle",
    });
    await ePage.selectOption("#est-app", "guardrail");
    await ePage.selectOption("#est-mat", "hss");
    await ePage.locator("#est-thickness").fill("3");
    await ePage.locator("#est-thickness").dispatchEvent("input");
    await ePage.waitForTimeout(250);
    await ePage.screenshot({
      path: path.join(OUT_DIR, "screenshots", "e2e-estimator-configured.png"),
      fullPage: true,
    });
    await ePage.locator("button", { hasText: "Send This Spec for Free COPRA Review" }).click();
    await ePage.waitForSelector("#quote-modal-title");
    const estInterest = await ePage.locator("#quote-machine").inputValue();
    const estMessage = await ePage.locator("#quote-message").inputValue();
    await ePage.screenshot({
      path: path.join(OUT_DIR, "screenshots", "e2e-estimator-to-quote-modal.png"),
    });
    await ePage.keyboard.press("Escape");
    await ePage.waitForTimeout(250);

    report.journeys.push({
      name: "Roll Forming Estimator -> Pre-filled Quote Modal",
      passed:
        estInterest === "Guard Rail Roll Forming Machine" &&
        estMessage.includes("High-Strength Steel"),
      estInterest,
      estMessagePreview: estMessage.slice(0, 120),
    });

    // Journey C: Homepage Theme Toggle + Gallery Lightbox Keyboard Navigation + FAQ Accordion
    await ePage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await ePage.locator("header button[aria-label*='dark mode']").first().click();
    await ePage.waitForTimeout(250);
    const isDarkAfterToggle = await ePage.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    await ePage.locator("#gallery button").first().scrollIntoViewIfNeeded();
    await ePage.locator("#gallery button").first().click();
    await ePage.waitForSelector('[role="dialog"][aria-label*="Image lightbox"]');
    await ePage.keyboard.press("ArrowRight");
    await ePage.waitForTimeout(450);
    await ePage.screenshot({
      path: path.join(OUT_DIR, "screenshots", "e2e-gallery-lightbox.png"),
    });
    await ePage.keyboard.press("Escape");
    await ePage.waitForSelector('[role="dialog"][aria-label*="Image lightbox"]', {
      state: "detached",
      timeout: 3000,
    });
    const lightboxClosed =
      (await ePage.locator('[role="dialog"][aria-label*="Image lightbox"]').count()) === 0;

    await ePage.locator("#faq summary").first().scrollIntoViewIfNeeded();
    await ePage.locator("#faq summary").first().click();
    await ePage.waitForTimeout(150);
    const faqOpen = await ePage.locator("#faq details").first().getAttribute("open");

    report.journeys.push({
      name: "Theme Toggle + Gallery Lightbox Keyboard + FAQ Accordion",
      passed: isDarkAfterToggle && lightboxClosed && faqOpen !== null,
      isDarkAfterToggle,
      lightboxClosed,
      faqOpen: faqOpen !== null,
    });

    const videoPathDesktop = await ePage.video()?.path();
    await e2eDesktopCtx.close();

    // Journey D: Mobile 390px Interactive Recording (Hamburger Menu + Blog Table + Estimator)
    const e2eMobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      recordVideo: {
        dir: path.join(OUT_DIR, "videos"),
        size: { width: 390, height: 844 },
      },
    });
    const emPage = await e2eMobileCtx.newPage();
    await emPage.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await emPage.locator("button[aria-label='Open menu']").click();
    await emPage.waitForSelector("#mobile-nav-drawer");
    await emPage.waitForTimeout(350);
    await emPage.screenshot({
      path: path.join(OUT_DIR, "screenshots", "e2e-mobile-menu.png"),
    });
    await emPage.locator("#mobile-nav-drawer a", { hasText: "Guides" }).click();
    await emPage.waitForURL("**/blog");
    await emPage.waitForLoadState("networkidle");
    const mobileBlogNavOk = emPage.url().endsWith("/blog");
    const videoPathMobile = await emPage.video()?.path();
    await e2eMobileCtx.close();

    report.journeys.push({
      name: "Mobile 390px Hamburger Menu -> Guides Navigation",
      passed: mobileBlogNavOk,
      videoDesktop: videoPathDesktop,
      videoMobile: videoPathMobile,
    });
  } finally {
    await browser.close();
  }

  fs.writeFileSync(
    path.join(OUT_DIR, "e2e-report.json"),
    JSON.stringify(report, null, 2)
  );

  // Print concise summary
  const allLayout = [...report.desktop, ...report.desktopDark, ...report.mobile];
  const layoutIssues = allLayout.filter((x) => x.issues.length > 0);
  console.log("=== E2E VISUAL & RESPONSIVE AUDIT SUMMARY ===");
  console.log(`Pages audited: ${allLayout.length} (Desktop light: ${report.desktop.length}, Desktop 1280 dark: ${report.desktopDark.length}, Mobile 390: ${report.mobile.length})`);
  console.log(`Console/Page errors: ${report.consoleErrors.length}`);
  for (const e of report.consoleErrors) console.log("  ERROR:", e);
  console.log(`Layout/UI issues found: ${layoutIssues.length}`);
  for (const li of layoutIssues) {
    console.log(`  ISSUE [${li.label}]:`, li.issues.join(" | "));
  }
  console.log("Interactive E2E Journeys:");
  for (const j of report.journeys) {
    console.log(`  ${j.passed ? "PASS" : "FAIL"} - ${j.name}`);
  }
  console.log(`Artifacts saved to: ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
