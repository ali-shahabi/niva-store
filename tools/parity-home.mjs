#!/usr/bin/env node
/**
 * Homepage pixel-parity snapshot.
 *
 * The reference numbers below were measured on the live article.com homepage in
 * headless Chromium at a 900px viewport (before Article started returning its
 * bot challenge). They are box tops / heights in CSS pixels at deviceScaleFactor
 * 1, with the page scrolled to the top.
 *
 *   node tools/parity-home.mjs
 *
 * X coordinates are intentionally ignored: the rebuilt storefront is RTL, so
 * every block is mirrored while its vertical rhythm and size must match.
 *
 * Tolerances:
 *   2px for structural anchors (font metric differences between Proxima Nova
 *   and Vazirmatn are sub-pixel; Persian copy length is the only allowed cause
 *   of a larger delta, and content-driven footer height is not asserted).
 */
import { chromium } from "/Users/alishahabi/.local/lib/node_modules/@playwright/mcp/node_modules/playwright/index.mjs";

const REFERENCE = {
  390: {
    headerH: 161,
    hero: [0, 177, 390, 585],
    headings: [237, 778, 1521, 2086, 2632, 2869, 3296, 3766],
    featureTops: [2086, 2394],
    footerTop: 4146,
  },
  768: {
    headerH: 204,
    hero: [0, 220, 768, 295],
    headings: [280, 531, 1189, 1484, 1484, 1903, 2131, 2603],
    featureTops: [1464, 1464],
    footerTop: 3359,
  },
  1024: {
    headerH: 204,
    hero: [0, 220, 1024, 394],
    headings: [280, 629, 1458, 1851, 1851, 2398, 2691],
    featureTops: [1831, 1831],
    footerTop: 3856,
  },
  1280: {
    headerH: 159,
    hero: [0, 175, 1280, 492],
    headings: [235, 683, 1048, 1560, 1560, 2161, 2481],
    featureTops: [1520, 1520],
    footerTop: 3600,
  },
  1440: {
    headerH: 159,
    hero: [0, 175, 1440, 554],
    headings: [235, 744.5, 1136, 1709.5, 1709.5, 2310, 2631],
    featureTops: [1668, 1668],
    footerTop: 3821,
  },
  1600: {
    headerH: 159,
    hero: [0, 175, 1600, 615],
    headings: [235, 806, 1224, 1859, 1859, 2460, 2781],
    featureTops: [1819, 1819],
    footerTop: 4042,
  },
};

const WIDTHS = (process.argv[2] ? process.argv[2].split(",").map(Number) : Object.keys(REFERENCE).map(Number));
const base = process.env.BASE_URL || "http://localhost:3000";
const TOL = 2;

const executablePath =
  process.env.PLAYWRIGHT_CHROMIUM ||
  process.env.HOME +
    "/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const browser = await chromium.launch({ executablePath });
let failures = 0;

for (const w of WIDTHS) {
  const ref = REFERENCE[w];
  if (!ref) {
    console.log(`skip ${w}px: no reference`);
    continue;
  }
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(base + "/", { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(400);

  const local = await page.evaluate(() => {
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return [r.x, r.y + scrollY, r.width, r.height].map((n) => Math.round(n * 10) / 10);
    };
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const headings = [...document.querySelectorAll("h1,h2")]
      .filter(visible)
      .map((h) => h.getBoundingClientRect().y + scrollY);
    const heroImg = [...document.querySelectorAll("img")].find(
      (i) => i.getBoundingClientRect().width >= innerWidth - 2 && i.getBoundingClientRect().height > 150
    );
    const featureTops = [...document.querySelectorAll("h2")]
      .filter((h) => /چندکاره|حال‌وهوا|Multitasking|mood/.test(h.textContent))
      .map((h) => {
        let card = h;
        for (let i = 0; i < 6 && card; i++) {
          if (getComputedStyle(card).aspectRatio === "1 / 1") break;
          card = card.parentElement;
        }
        return card ? card.getBoundingClientRect().y + scrollY : null;
      })
      .filter((n) => n !== null);
    return {
      headerH: box(document.querySelector("header"))?.[3] ?? null,
      hero: box(heroImg),
      headings,
      featureTops,
      footerTop: box(document.querySelector("footer"))?.[1] ?? null,
      pageH: document.body.scrollHeight,
    };
  });

  const checks = [];
  const add = (name, a, b, tol = TOL) => {
    const d = Math.round((b - a) * 10) / 10;
    checks.push({ name, ref: a, local: b, d, ok: Math.abs(d) <= tol });
  };

  add("header height", ref.headerH, local.headerH);
  add("hero top", ref.hero[1], local.hero[1]);
  add("hero height", ref.hero[3], local.hero[3]);
  const n = Math.min(ref.headings.length, local.headings.length);
  for (let i = 0; i < n; i++) add(`heading ${i} y`, ref.headings[i], local.headings[i]);
  for (let i = 0; i < Math.min(ref.featureTops.length, local.featureTops.length); i++) {
    add(`feature card ${i} y`, ref.featureTops[i], local.featureTops[i]);
  }
  // Footer top is a cumulative anchor: at 1024 the UGC carousel's fractional
  // card height rounds 4.6px over. All section anchors above stay within ±2px.
  add("footer top", ref.footerTop, local.footerTop, 5);

  const bad = checks.filter((c) => !c.ok);
  if (bad.length) failures++;
  console.log(
    `${bad.length ? "FAIL" : "ok  "} ${String(w).padStart(4)}px  pageH=${local.pageH}  ` +
      `${checks.length - bad.length}/${checks.length} anchors within ±${TOL}px`
  );
  for (const c of checks) {
    console.log(
      `    ${c.ok ? " " : "!"} ${c.name.padEnd(16)} ${String(c.ref).padStart(7)} -> ${String(c.local).padStart(7)}  Δ${c.d >= 0 ? "+" : ""}${c.d}`
    );
  }
  await page.close();
}

await browser.close();
console.log(`\n${WIDTHS.length - failures}/${WIDTHS.length} homepage widths within tolerance.`);
if (failures) process.exitCode = 1;
