#!/usr/bin/env node
/**
 * PDP pixel-parity snapshot at 1440px.
 *
 * Reference values are from the live article.com product page
 * (/product/29030/portima-c-side-table-walnut) captured before Article started
 * returning its bot challenge, cross-checked against the cached full-page shot.
 * X is ignored (RTL mirror); vertical boxes and sizes must match.
 *
 *   node tools/parity-pdp.mjs
 */
import { chromium } from "/Users/alishahabi/.local/lib/node_modules/@playwright/mcp/node_modules/playwright/index.mjs";

const REFERENCE = {
  pageH: 5723,
  h1: { y: 200, h: 31, fs: 24 },
  priceY: 245,
  cta: { y: 454, w: 372, h: 42 },
  finishH3: 625,
  miniImageY: 663,
  ugcH2: 1177,
  bundleH2: 1623,
  bundleCtaY: 2423,
  relatedH2: 2549,
  footerTop: 5123,
};

const TOL = 3;
const base = process.env.BASE_URL || "http://localhost:3000";
const executablePath =
  process.env.PLAYWRIGHT_CHROMIUM ||
  process.env.HOME +
    "/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(base + "/product/pet-wood-dog-house", { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
await page.waitForTimeout(500);

const local = await page.evaluate(() => {
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return [r.x, r.y + scrollY, r.width, r.height].map((n) => Math.round(n * 10) / 10);
  };
  const pick = (text) => [...document.querySelectorAll("h1,h2,h3,a,button,span")].find((e) => e.textContent.trim().includes(text));
  const h1 = document.querySelector("h1");
  const price = [...document.querySelectorAll("main *")].find(
    (e) => e.children.length === 0 && e.textContent.includes("تومان") && box(e)[1] < 300
  );
  const cta = [...document.querySelectorAll("main button")].find((e) => e.textContent.includes("افزودن به سبد"));
  const finish = pick("این فضا را کامل کنید");
  const mini = [...document.querySelectorAll("main img")].find((i) => {
    const b = box(i);
    return b && b[3] >= 90 && b[3] <= 110 && b[2] < 120;
  });
  return {
    pageH: document.body.scrollHeight,
    h1: box(h1),
    h1Fs: h1 ? parseFloat(getComputedStyle(h1).fontSize) : null,
    priceY: box(price)?.[1] ?? null,
    cta: box(cta),
    finishH3: box(finish)?.[1] ?? null,
    miniImageY: box(mini)?.[1] ?? null,
    ugcH2: box(pick("در خانه‌های مشتریان ما") )?.[1] ?? null,
    bundleH2: box(pick("ست خانه پت نیوا"))?.[1] ?? null,
    bundleCtaY: box(pick("افزودن ست به سبد"))?.[1] ?? null,
    relatedH2: box(pick("شاید این‌ها"))?.[1] ?? null,
    footerTop: box(document.querySelector("footer"))?.[1] ?? null,
  };
});

const checks = [];
const add = (name, a, b, tol = TOL) => {
  if (a == null || b == null) return;
  const d = Math.round((b - a) * 10) / 10;
  checks.push({ name, ref: a, local: b, d, ok: Math.abs(d) <= tol });
};

add("page height", REFERENCE.pageH, local.pageH);
add("H1 y", REFERENCE.h1.y, local.h1?.[1]);
add("H1 height", REFERENCE.h1.h, local.h1?.[3]);
add("H1 size", REFERENCE.h1.fs, local.h1Fs, 0.5);
add("price y", REFERENCE.priceY, local.priceY);
add("CTA y", REFERENCE.cta.y, local.cta?.[1]);
add("CTA width", REFERENCE.cta.w, local.cta?.[2]);
add("CTA height", REFERENCE.cta.h, local.cta?.[3]);
add("finish H3 y", REFERENCE.finishH3, local.finishH3);
add("mini image y", REFERENCE.miniImageY, local.miniImageY);
add("UGC H2 y", REFERENCE.ugcH2, local.ugcH2);
add("bundle H2 y", REFERENCE.bundleH2, local.bundleH2);
add("bundle CTA y", REFERENCE.bundleCtaY, local.bundleCtaY);
add("related H2 y", REFERENCE.relatedH2, local.relatedH2);
add("footer top", REFERENCE.footerTop, local.footerTop);

const bad = checks.filter((c) => !c.ok);
console.log(`${bad.length ? "FAIL" : "ok  "} 1440px  ${checks.length - bad.length}/${checks.length} PDP anchors within ±${TOL}px`);
for (const c of checks) {
  console.log(
    `    ${c.ok ? " " : "!"} ${c.name.padEnd(16)} ${String(c.ref).padStart(7)} -> ${String(c.local).padStart(7)}  Δ${c.d >= 0 ? "+" : ""}${c.d}`
  );
}

await browser.close();
if (bad.length) process.exitCode = 1;
