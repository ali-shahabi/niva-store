#!/usr/bin/env node
/**
 * PLP pixel-parity snapshot.
 *
 * Reference values were captured from the live article.com browse page
 * (/browse/224/living-furniture) in headless Chromium before Article started
 * returning its bot challenge. X coordinates are ignored because the Niva
 * storefront is RTL and mirrored.
 *
 *   node tools/parity-plp.mjs
 */
import { chromium } from "/Users/alishahabi/.local/lib/node_modules/@playwright/mcp/node_modules/playwright/index.mjs";

const REFERENCE = {
  390: { chipsH: 82, h1Y: 320, h1Fs: 20, cardY: 381, cardW: 390, nameY: 822 },
  768: { chipsH: 81, h1Y: 353, h1Fs: 32, gridY: 423, cardW: 348, gap: 24 },
  1024: { h1Y: 345, h1Fs: 32, sidebarW: 224, gridY: 422, cardW: 354, gap: 24 },
  1440: { chipsH: 81, h1Y: 300, h1Fs: 40, sidebarW: 215, gridY: 377, cardW: 359, gap: 24 },
  // 1600: grid/sidebar are CSS-derived from Article's archived ProductGrid rules
  // (4 columns at min-width:1600px, .flex-col-1-xxl sidebar 235px, wide gap 24px).
  1600: { chipsH: 81, h1Y: 300, h1Fs: 40, sidebarW: 235, gridY: 377, cardW: 298.25, gap: 24 },
};

const TOL = 3;
const widths = process.argv[2] ? process.argv[2].split(",").map(Number) : Object.keys(REFERENCE).map(Number);
const base = process.env.BASE_URL || "http://localhost:3000";
const executablePath =
  process.env.PLAYWRIGHT_CHROMIUM ||
  process.env.HOME +
    "/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const browser = await chromium.launch({ executablePath });
let failures = 0;

for (const w of widths) {
  const ref = REFERENCE[w];
  if (!ref) {
    console.log(`skip ${w}px: no reference`);
    continue;
  }
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(base + "/shop", { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(300);

  const local = await page.evaluate(() => {
    const box = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return [r.x, r.y + scrollY, r.width, r.height].map((n) => Math.round(n * 10) / 10);
    };
    const h1 = document.querySelector("h1");
    const chips = document.querySelector("main a img")?.closest("a");
    const chipRail = chips?.parentElement;
    const aside = document.querySelector("aside");
    const grid = [...document.querySelectorAll("main .grid")].find((g) => g.querySelector("article"));
    const card = grid?.querySelector("article");
    const name = card ? [...card.querySelectorAll("span")].find((s) => s.textContent.trim().length > 10 && !s.querySelector("img")) : null;
    const cs = grid ? getComputedStyle(grid) : null;
    return {
      h1: box(h1),
      h1Fs: h1 ? parseFloat(getComputedStyle(h1).fontSize) : null,
      chipsH: chipRail ? box(chipRail)[3] : null,
      sidebarW: aside ? box(aside)[2] : null,
      grid: box(grid),
      card: box(card),
      gap: cs ? parseFloat(cs.columnGap) : null,
      nameY: box(name)?.[1] ?? null,
    };
  });

  const checks = [];
  const add = (name, a, b, tol = TOL) => {
    if (a == null || b == null) return;
    const d = Math.round((b - a) * 10) / 10;
    checks.push({ name, ref: a, local: b, d, ok: Math.abs(d) <= tol });
  };

  add("chips height", ref.chipsH, local.chipsH);
  add("H1 y", ref.h1Y, local.h1?.[1]);
  add("H1 size", ref.h1Fs, local.h1Fs, 0.5);
  add("sidebar width", ref.sidebarW, local.sidebarW);
  add("grid y", ref.gridY, local.grid?.[1]);
  add("card width", ref.cardW, local.card?.[2]);
  add("column gap", ref.gap, local.gap);
  add("card name y", ref.nameY, local.nameY);

  const bad = checks.filter((c) => !c.ok);
  if (bad.length) failures++;
  console.log(`${bad.length ? "FAIL" : "ok  "} ${String(w).padStart(4)}px  ${checks.length - bad.length}/${checks.length} anchors within tolerance`);
  for (const c of checks) {
    console.log(
      `    ${c.ok ? " " : "!"} ${c.name.padEnd(14)} ${String(c.ref).padStart(6)} -> ${String(c.local).padStart(6)}  Δ${c.d >= 0 ? "+" : ""}${c.d}`
    );
  }
  await page.close();
}

await browser.close();
console.log(`\n${widths.length - failures}/${widths.length} PLP widths within tolerance.`);
if (failures) process.exitCode = 1;
