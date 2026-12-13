#!/usr/bin/env node
/**
 * Pixel-parity probe: measures the same structural anchors on article.com and on
 * the local storefront at several viewports and reports the deltas.
 *
 *   node tools/parity.mjs home
 *   node tools/parity.mjs plp
 *   node tools/parity.mjs pdp
 *
 * Requires Playwright's chromium (PLAYWRIGHT_CHROMIUM or the ms-playwright cache).
 */
import { chromium } from "/Users/alishahabi/.local/lib/node_modules/@playwright/mcp/node_modules/playwright/index.mjs";

const PAGES = {
  home: {
    article: "https://www.article.com",
    local: "http://localhost:3000",
  },
  plp: {
    article: "https://www.article.com/browse/224/living-furniture",
    local: "http://localhost:3000/shop",
  },
  pdp: {
    article: "https://www.article.com/product/29030/portima-c-side-table-walnut",
    local: "http://localhost:3000/product/pet-wood-dog-house",
  },
};

const WIDTHS = [390, 768, 1024, 1280, 1440, 1600];

const extract = () => {
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return [Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height)];
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const out = {};
  out.pageH = document.body.scrollHeight;

  const header =
    document.querySelector("header") || document.querySelector("nav.page-header-container");
  out.headerH = header ? box(header)[3] : null;

  // promo bar: darkest full-width strip at the very top
  const promo = [...document.querySelectorAll("div,section")].find((e) => {
    const r = e.getBoundingClientRect();
    const c = getComputedStyle(e).backgroundColor;
    return r.y < 4 && r.width > innerWidth - 2 && r.height > 20 && r.height < 90 &&
      (c === "rgb(20, 20, 20)" || c === "rgb(17, 17, 17)" || c === "rgb(0, 0, 0)");
  });
  out.promoH = promo ? box(promo)[3] : null;

  // hero: first full-bleed image below the header
  const media = [...document.querySelectorAll("img,video")].filter(visible);
  const hero = media.find((m) => {
    const r = m.getBoundingClientRect();
    return r.width >= innerWidth - 4 && r.height > 150 && r.y > 0;
  });
  out.hero = box(hero);

  out.headings = [...document.querySelectorAll("h1,h2")]
    .filter(visible)
    .map((h) => [Math.round(h.getBoundingClientRect().y + scrollY), h.textContent.trim().slice(0, 24)]);

  out.tiles = [...document.querySelectorAll("a")]
    .filter((a) => {
      const r = a.getBoundingClientRect();
      const img = a.querySelector("img");
      return img && r.width > 100 && r.width < 400 && r.height > 100 && r.height < 500;
    })
    .slice(0, 6)
    .map((a) => box(a.querySelector("img")));

  out.cards = [...document.querySelectorAll("a")]
    .filter((a) => {
      const img = a.querySelector("img");
      const r = a.getBoundingClientRect();
      return img && Math.round(r.width) === 230;
    })
    .slice(0, 3)
    .map((a) => box(a.querySelector("img")));

  const footer =
    document.querySelector("footer") ||
    [...document.querySelectorAll("div")].filter(
      (d) => getComputedStyle(d).backgroundColor === "rgb(46, 46, 46)"
    ).pop();
  out.footer = footer ? box(footer) : null;

  out.title1 = (document.querySelector("h1") || {}).textContent?.trim().slice(0, 30) || null;
  return out;
};

const widths = process.argv[3] ? process.argv[3].split(",").map(Number) : WIDTHS;
const pageKey = process.argv[2] || "home";
const cfg = PAGES[pageKey];
if (!cfg) {
  console.error("usage: node tools/parity.mjs [home|plp|pdp] [widths]");
  process.exit(1);
}

const executablePath =
  process.env.PLAYWRIGHT_CHROMIUM ||
  process.env.HOME +
    "/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const browser = await chromium.launch({ executablePath });

const rows = [];
for (const w of widths) {
  const result = {};
  for (const site of ["article", "local"]) {
    const page = await browser.newPage({
      viewport: { width: w, height: 900 },
      deviceScaleFactor: 1,
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.7977.167 Safari/537.36",
    });
    await page.goto(cfg[site], { waitUntil: "networkidle", timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(1800);
    result[site] = await page.evaluate(extract);
    await page.close();
  }
  rows.push({ w, ...result });
}

const d = (a, b) => (a == null || b == null ? "n/a" : b - a);
console.log(`\n=== ${pageKey} — article.com vs local ===`);
for (const r of rows) {
  const A = r.article, B = r.local;
  console.log(`\n--- ${r.w}px`);
  console.log(`  page height      ${A.pageH} -> ${B.pageH}   Δ${d(A.pageH, B.pageH)}`);
  console.log(`  header height    ${A.headerH} -> ${B.headerH}   Δ${d(A.headerH, B.headerH)}`);
  console.log(`  promo height     ${A.promoH} -> ${B.promoH}   Δ${d(A.promoH, B.promoH)}`);
  console.log(`  hero box         ${JSON.stringify(A.hero)} -> ${JSON.stringify(B.hero)}`);
  const n = Math.min(A.headings.length, B.headings.length);
  for (let i = 0; i < n; i++) {
    console.log(
      `  h${i} y            ${A.headings[i][0]} -> ${B.headings[i][0]}   Δ${d(A.headings[i][0], B.headings[i][0])}   “${A.headings[i][1]}” / “${B.headings[i][1]}”`
    );
  }
  if (A.tiles[0] && B.tiles[0]) {
    console.log(`  tile 0           ${JSON.stringify(A.tiles[0])} -> ${JSON.stringify(B.tiles[0])}`);
    console.log(`  tile 1           ${JSON.stringify(A.tiles[1])} -> ${JSON.stringify(B.tiles[1])}`);
  }
  if (A.cards[0] && B.cards[0]) {
    console.log(`  card 0           ${JSON.stringify(A.cards[0])} -> ${JSON.stringify(B.cards[0])}`);
  }
  console.log(`  footer           ${JSON.stringify(A.footer)} -> ${JSON.stringify(B.footer)}`);
}
await browser.close();
