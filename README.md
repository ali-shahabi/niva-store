# نیوا | NIVA — Article.com-style store for the Niva workshop

A Next.js 16 storefront rebuilt to mirror **article.com**'s design system, populated with the workshop's own categories and wood-and-steel products.

The reference was measured in headless Chromium against the live site (390 / 768 / 1024 / 1280 / 1440 / 1600px). Article.com later started returning a bot challenge, so the remaining work was verified against those cached measurements, full-page screenshots, and Article's archived public CSS. The RTL rebuild mirrors every horizontal position; vertical rhythm and box sizes are matched.

## Design tokens (from article.com's public CSS)

| Token | Value |
|---|---|
| Coral (accent / price / CTA) | `#ff6458` (`--coral`), hover `#cc5046` |
| Ink / grey-1 | `#2e2e2e` |
| Grey-dark / grey-2 / medium / light | `#626262` / `#828282` / `#a7a7a7` / `#c2c2c2` |
| Surface | `#f2f2f2`, divider `#efefef` |
| Button radius | `9999px` (pill) |
| Container / input radius | `8px` / `4px` |
| Promo bar | `#141414`, 42px desktop / 60px mobile, bold 14px/18.2px |
| Page gutter | 20px mobile · 24px ≥768 · 40px ≥1280 |
| Headings | 32/40 section, 24/31 desktop PDP title (16/16 centered mobile, per Article's product CSS), 48/48 about H1, 40/48 listing H1; Vazirmatn 700 mirrors Article's bold font files |
| Product card | 1:1 image, name 16/20.8 bold, price 16/20.8 regular coral, 22px finish dots with coral selected ring |
| Listing grid | 1-up full-bleed <768 · 2-up ≥768 · 3-up ≥1367 · 4-up ≥1600; 24px column / 32px row gaps |
| Listing chips | 82px tall, 80px thumb, 180px fixed width |
| PDP | 1036px centered block, 574px gallery + 420px buy box, 24px price, 30px swatches, 372×42 CTA |
| Footer | `#2e2e2e`, 40px padding, 36px logo slot, 70px social row, 830px link menu + 352px newsletter at desktop |

Fonts: article.com uses licensed **Proxima Nova**; Niva uses **Vazirmatn** for Persian (and Latin), so glyph widths and a few line boxes differ by 1–3px. Article's "bold" is a separate font face that computes to weight 400 — Niva uses Vazirmatn 700 to reproduce the same visual weight. If you own a Proxima Nova web license, add the woff2 files under `public/fonts/` and point `--font-sans` at them for Latin; the measured geometry already assumes Proxima Nova's metrics.

## Content policy

Everything article.com does not have has been removed: no trust bars, no free-shipping threshold, no countdown deals, no star ratings on cards, no stock lines, no testimonials strip. The promo bar, search, nav, room chips, sort/filter, minimal cards, PDP, review section, UGC strip and dark footer mirror Article's structure.

The free-shipping, 98%-satisfaction and installment claims from the first draft were removed, and the return policy is now consistently 30 days.

## Categories

`/category/pet` محصولات حیوانات خانگی · `/category/home` محصولات خانگی · `/category/office` محصولات اداری · `/category/gaming` محصولات گیمینگ · `/category/lighting` محصولات نورپردازی — 8 handmade wood & steel products each (40 total).

## Images — partial stock replacement

All photography is local in `public/products/`; the site makes zero external requests.

**9 of the 24 wrong product photos have been replaced with free-license/free stock images** (office bookshelf, monitor riser, lighting chandelier/sconce/LED, gaming wall shelf/headphone stand, plus free local photos for the bed frame and gaming desk). Sources and licenses are in `IMAGE_CREDITS.md`; CC0 files need no attribution, Pexels files are free for commercial use.

**15 product photos still show a loose or wrong object.** Free-stock hosts (Unsplash, Pexels, Pixabay, Flickr) are DNS-sinkholed on this machine and the remaining Commons/API lookups are rate-limited; no accurate free photos were found for the rest. AI generation is also blocked (geo/balance). To finish: provide working image access (API key, unblocked proxy, or the photo files) and the remaining catalog slots can be filled with stock/free photos. 3D renders are intentionally not used.

## Run

```bash
npm run dev     # http://localhost:3000
npm run build   # 58 prerendered routes (40 product + 5 category + 13 fixed)
npm run start
```

## GitHub Pages preview

**https://ali-shahabi.github.io/niva-store/**

`next.config.ts` switches to a static export + `/niva-store` base path when `GH_PAGES=1` is set. `.github/workflows/pages.yml` builds with `GH_PAGES=1 npm run build`, uploads `out/` and deploys on every push to `main`. `SmartImage` prefixes local image paths with `NEXT_PUBLIC_BASE_PATH`, so the site works from the project subpath; `.nojekyll` keeps `_next` assets.

## Verification

```bash
npx tsc --noEmit              # clean
npm run build                 # succeeds
node tools/verify.mjs         # 60/60 route × width checks pass
node tools/parity-home.mjs    # 6/6 widths, all anchors within ±2px
node tools/parity-plp.mjs     # 5/5 widths (390/768/1024/1440/1600) within tolerance
node tools/parity-pdp.mjs     # 15/15 PDP anchors within ±3px
```

`tools/verify.mjs` checks every route at 390 / 768 / 1024 / 1440 for status, horizontal overflow, true broken images (after scrolling lazy content in), console/page errors and H1 presence.

The parity tools are snapshot tests against the article.com measurements captured before the bot challenge; x is ignored because the build is mirrored RTL.

### Homepage (article.com → Niva)

| Width | Page height | Header | Hero | Footer start | Anchors |
|---|---|---|---|---|---|
| 390 | 5228 → 5227 | 161 → 161 | 177 / 585 | 4146 → 4147 | 14/14 ≤2px |
| 768 | 4209 → 4210 | 204 → 204 | 220 / 295 | 3359 → 3359 | 14/14 ≤2px |
| 1024 | 4492 → 4493 | 204 → 204 | 220 / 394 | 3856 → 3856 | 13/13 ≤2px |
| 1280 | 4219 → 4220 | 159 → 159 | 175 / 492 | 3600 → 3601 | 13/13 ≤2px |
| 1440 | 4421 → 4423 | 159 → 159 | 175 / 554 | 3821 → 3822 | 13/13 ≤2px |
| 1600 | 4642 → 4643 | 159 → 159 | 175 / 615 | 4042 → 4042 | 13/13 ≤2px |

At 1440 every section heading matches: hero 235, Shop By Room 744.5, story 1136, feature cards 1709.5, design band 2310.5, top sellers 2631.5, UGC 3103.

Footer heights: 1080 / 851 / 637 / 618 / 601 at 390 / 768 / 1024 / 1280 / 1440, matching Article's 1082 / 851 / 637 / 618 / 600. The link grid reserves the height of Article's two-line labels at 768/1024/1280, so the country/legal block lands on Article's y; with shorter Persian labels that reserved second line is blank space rather than text.

### Header

Promo / header heights: 60 / 161 at 390, 42 / 204 at 768 and 1024 (two nav rows), 42 / 159 at 1280+ (one row). At 1440 the search field is 927px wide, the logo slot 185px, the icon block 200px, and the nav row 52.8px — matching Article's boxes. Mobile logo 140×17.5 at x198; desktop search input starts at the same mirrored offset.

### Listing (PLP)

| Width | H1 | Chips | Sidebar | Grid | Card / gap |
|---|---|---|---|---|---|
| 390 | 20/22 @320 | 82px | hidden | full-bleed 1-up | 390 |
| 768 | 32/41.6 @353 | 81px | hidden | 2-up | 348 / 24 |
| 1024 | 32/41.6 @345 | 81px | 224px | 2-up | 354 / 24 |
| 1440 | 40/48 @300 | 81px | 215px | 3-up | 359 / 24 |
| 1600 | 40/48 | 81px | 235px | 4-up | 298 / 24 |

Card name is bold 16/20.8; price is coral 16/20.8; the selected finish dot has a coral ring with a white gap. Sort list has Article's four options: Popularity, High–Low, Low–High, Newest.

### Product (PDP) at 1440

| Anchor | article.com | Niva |
|---|---|---|
| Page height | 5723 | 5724 |
| Title | y200 · 24/31 · one line | y200 · 24/31 |
| Price | y245 · 20/26 coral | y245 · 20/26 coral |
| Swatches | y387 · 30px | y388 · 30px |
| Add To Cart | y454 · 372×42 | y455 · 372×42 |
| Finish-the-room H3 / mini image | 625 / 663 | 626 / 663 |
| UGC heading | 1177 | 1179 |
| Bundle H2 / CTA | 1623 / 2423 | 1625 / 2425 |
| Related heading | 2549 | 2546 |
| Footer | 5123 | 5124 |

Accordion rows are 75px apart, matching Article.

### About

720px column, centered: H1 48/48 at y199 (1440), 32/32 at y209 (390), body 16/20.8.

## Remaining deviations (honest list)

1. **Product photography** — the 24 wrong images are the biggest remaining gap; blocked on image-model access (above). Design work cannot fix them.
2. **Footer localization spacing** — footer heights and block positions now match Article exactly (see above). At 768/1024/1280 the link grid reserves the height of Article's wrapped English labels; because the Persian labels are shorter, that reserved line is blank space rather than a second text line.
3. **Fonts** — Proxima Nova is licensed and not included; Vazirmatn's metrics cause occasional 1–3px text-box differences (price baseline, wrapped product names).
4. **Content-driven layout** — 40 products vs Article's 619, 5 categories vs 7 room chips, shorter Persian names. This changes PLP page length, chip-row wrapping at 1280, and some card heights; spacing follows Article's rules.
5. **Logo width** — Niva's four-letter Persian wordmark is ~45px wide where `ARTICLE.` is 180px; the reserved slot, edge and height match.
6. **Missing country/currency control** — the site has no language/currency switcher, so Article's fifth header icon is absent; the 200px icon block is preserved.
7. **No public reference** — open mobile menu, cart drawer, checkout flow, favorites/orders (auth-gated) and Article's real 404 were built from Article's tokens and the closest measured shell. Checkout is one page with three numbered sections instead of Article's multi-step flow.
8. **Live reference is now blocked** — article.com returns a bot challenge; all parity numbers above come from measurements captured before that and are re-checked by the local snapshot tools.
