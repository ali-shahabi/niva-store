#!/usr/bin/env node
/**
 * Local quality gate: checks every route at the site's key breakpoints for
 * horizontal overflow, true broken images (after scrolling lazy content in),
 * console/page errors, missing H1s and HTTP status.
 *
 *   node tools/verify.mjs
 *   node tools/verify.mjs 390,1440
 *
 * Runs against http://localhost:3000 by default (override with BASE_URL).
 */
import { chromium } from "/Users/alishahabi/.local/lib/node_modules/@playwright/mcp/node_modules/playwright/index.mjs";

const ROUTES = [
  "/",
  "/shop",
  "/category/pet",
  "/category/home",
  "/category/office",
  "/category/gaming",
  "/category/lighting",
  "/product/pet-wood-dog-house",
  "/cart",
  "/checkout",
  "/login",
  "/about",
  "/favorites",
  "/orders",
  "/does-not-exist",
];

const widths = process.argv[2] ? process.argv[2].split(",").map(Number) : [390, 768, 1024, 1440];
const base = process.env.BASE_URL || "http://localhost:3000";

const executablePath =
  process.env.PLAYWRIGHT_CHROMIUM ||
  process.env.HOME +
    "/Library/Caches/ms-playwright/chromium_headless_shell-1259/chrome-headless-shell-mac-arm64/chrome-headless-shell";

const browser = await chromium.launch({ executablePath });

let failures = 0;
const rows = [];

for (const w of widths) {
  for (const route of ROUTES) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on("console", (m) => {
      if (m.type() === "error") {
        const t = m.text();
        // 404 document requests are expected for the not-found route.
        if (!/Failed to load resource: the server responded with a status of 404/.test(t)) {
          errors.push(t.split("\n")[0].slice(0, 180));
        }
      }
    });
    page.on("pageerror", (e) => errors.push("PAGEERROR " + String(e).split("\n")[0].slice(0, 180)));

    const resp = await page
      .goto(base + route, { waitUntil: "networkidle", timeout: 45000 })
      .catch(() => null);
    const status = resp ? resp.status() : -1;

    // Scroll through the whole document so lazy images load before auditing.
    await page.evaluate(async () => {
      const step = Math.max(400, window.innerHeight * 0.8);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);

    const data = await page.evaluate(() => {
      const imgs = [...document.images];
      const broken = imgs
        .filter((i) => i.complete && i.naturalWidth === 0)
        .map((i) => i.currentSrc || i.src)
        .filter(Boolean);
      const h1 = document.querySelector("h1");
      return {
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        pageH: document.body.scrollHeight,
        imgTotal: imgs.length,
        broken: [...new Set(broken)].slice(0, 8),
        h1: h1 ? h1.textContent.trim().slice(0, 60) : null,
      };
    });

    const overflow = data.scrollW > data.innerW + 1;
    const broken = data.broken.length;
    const noH1 = !data.h1;
    const badStatus = status >= 400 && route !== "/does-not-exist";
    const fail = overflow || broken > 0 || noH1 || badStatus || errors.length > 0;
    if (fail) failures++;

    rows.push({ w, route, status, ...data, errors, fail });
    console.log(
      `${fail ? "FAIL" : "ok  "} ${String(w).padStart(4)}px ${route.padEnd(32)} ` +
        `status=${status} pageH=${data.pageH} scrollW=${data.scrollW} ` +
        `broken=${broken} h1=${data.h1 ? "yes" : "NO"}` +
        (overflow ? " OVERFLOW" : "") +
        (errors.length ? `\n      errors: ${errors.join(" | ")}` : "") +
        (broken ? `\n      broken: ${data.broken.join(", ")}` : "")
    );

    await page.close();
  }
}

await browser.close();

console.log(`\n${rows.length - failures}/${rows.length} route×width checks passed.`);
if (failures) process.exitCode = 1;
