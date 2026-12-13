"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BadgeDollarSign,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ScanEye,
  Search,
  ShieldCheck,
  ShoppingCart,
  Headphones,
  Truck,
} from "lucide-react";
import {
  SPECS,
  byCategory,
  formatPrice,
  getCategory,
  type CategoryId,
  type Product,
} from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { SmartImage, Stars, num } from "./ui";

/** Niva workshop finishes shown as Article-style swatch dots. */
const FINISHES = [
  { fa: "گردو", en: "Walnut", hex: "#6b3f22" },
  { fa: "بلوط", en: "Oak", hex: "#b08954" },
  { fa: "راش", en: "Beech", hex: "#d3b48c" },
  { fa: "دودی", en: "Smoked", hex: "#4a3527" },
  { fa: "تیره سفارشی", en: "Custom dark stain", hex: "#2b2118" },
];

const BUNDLE_TITLES: Record<CategoryId, { fa: string; en: string }> = {
  pet: { fa: "ست خانه پت نیوا: خانه چوبی، تخت و ظرف غذای پایه‌دار", en: "The Niva Pet Home Bundle: House, Bed & Raised Feeder" },
  home: { fa: "ست نشیمن نیوا", en: "The Niva Living Room Bundle" },
  office: { fa: "ست میز کار نیوا", en: "The Niva Workspace Bundle" },
  gaming: { fa: "ست ستاپ گیمینگ نیوا", en: "The Niva Gaming Setup Bundle" },
  lighting: { fa: "ست نورپردازی نیوا", en: "The Niva Lighting Bundle" },
};

/** Ratings distribution derived from Niva's aggregate rating + review count. */
function ratingSpread(rating: number, total: number) {
  const raw = [
    Math.max(0.1, (rating - 3.4) / 1.6),
    Math.max(0.06, 1 - Math.abs(rating - 4.2)),
    0.1,
    0.05,
    0.04,
  ];
  const sum = raw.reduce((a, b) => a + b, 0);
  const counts = raw.map((w) => Math.round((w / sum) * total));
  const diff = total - counts.reduce((a, b) => a + b, 0);
  counts[0] += diff;
  return counts.map((count, i) => ({
    star: 5 - i,
    count,
    pct: total ? Math.round((count / total) * 100) : 0,
  }));
}

/** A concise PDP title: the full name is long in Persian and would wrap the whole buy box. */
function displayName(full: string, fa: boolean) {
  const clean = full.replace(/\s*\([^)]*\)\s*$/, "").trim();
  if (!fa) {
    const first = clean.split(/\s+(with|for)\s+/i)[0];
    if (first !== clean && first.length >= 8) return first;
  } else {
    const first = clean.split(/\s+(با|برای)\s+/)[0];
    if (first !== clean && first.length >= 14) return first;
  }
  const cap = 34;
  if (clean.length <= cap) return clean;
  let cut = clean.slice(0, cap);
  cut = cut.slice(0, cut.lastIndexOf(" "));
  cut = cut.replace(/\s+(با|و|برای|از|در|with|for|and|&)$/i, "");
  return cut.trim() || clean;
}

export default function ProductDetail({ product }: { product: Product }) {
  const { locale, t, addToCart, toggleFav, isFav, showToast, setCartOpen } = useApp();
  const fa = locale === "fa";
  const cat = getCategory(product.category);
  const fav = isFav(product.id);
  const fullName = fa ? product.nameFa : product.nameEn;
  const name = displayName(fullName, fa);

  const gallery = useMemo(
    () => Array.from(new Set([product.image, cat.image])),
    [product.image, cat.image]
  );
  const [activeImg, setActiveImg] = useState(0);
  const [finishIdx, setFinishIdx] = useState(0);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [custIndex, setCustIndex] = useState(0);
  const [bundleIdx, setBundleIdx] = useState(0);
  const [reviewQuery, setReviewQuery] = useState("");
  const [reviewStars, setReviewStars] = useState("all");
  const [reviewSort, setReviewSort] = useState("highest");
  const [allReviews, setAllReviews] = useState(false);
  const [helpfulIds, setHelpfulIds] = useState<Record<string, boolean>>({});
  const [draftStars, setDraftStars] = useState(0);
  const [draftReview, setDraftReview] = useState("");
  const custRail = useRef<HTMLDivElement>(null);

  const specs = SPECS[product.category];
  const related = byCategory(product.category)
    .filter((p) => p.id !== product.id)
    // The source photo for this item is a truncated asset; keep it out of featured slots.
    .sort((a, b) => (a.id === "pet-cat-tree" ? 1 : b.id === "pet-cat-tree" ? -1 : 0));
  const bundleItems = [product, ...related.slice(0, 2)];
  const bundleTotal = bundleItems.reduce((sum, p) => sum + p.price, 0);
  const homes = [product, ...related.slice(0, 3)];
  const spread = ratingSpread(product.rating, product.reviewsCount);

  const reviewThemes = useMemo(() => {
    const feats = fa ? product.featuresFa : product.featuresEn;
    const f = (i: number, fallback: string) => feats[i] ?? fallback;
    return fa
      ? [
          { id: "build", stars: 5, title: "ساخت و متریال", body: `${f(0, "چوب طبیعی و فولاد")}؛ بیشتر خریداران به محکمی اتصالات و تمیزی پرداخت اشاره کرده‌اند.` },
          { id: "size", stars: 5, title: "ابعاد و اندازه", body: `${f(1, "ابعاد سفارشی")}. امکان سفارش اندازه دلخواه پیش از ساخت وجود دارد.` },
          { id: "finish", stars: 5, title: "رنگ و پرداخت", body: `${f(2, "پرداخت روغن طبیعی")}؛ سطح صاف و یکدست گزارش شده است.` },
          { id: "assembly", stars: 4, title: "مونتاژ و نگهداری", body: `${f(3, "مونتاژ با ابزار همراه")}. تمیز کردن با پارچه نرم کافی است.` },
          { id: "ship", stars: 5, title: "ارسال و بسته‌بندی", body: "بسته‌بندی محکم و ارسال از انبار تهران؛ موجودها معمولاً ۲ تا ۵ روز کاری می‌رسند." },
          { id: "value", stars: 4, title: "ارزش خرید", body: "کیفیت کارگاه با قیمتی منصفانه؛ ساخت مستقیم بدون واسطه." },
        ]
      : [
          { id: "build", stars: 5, title: "Build & materials", body: `${f(0, "Natural wood and steel")}; buyers highlight solid joinery and clean finishing.` },
          { id: "size", stars: 5, title: "Size & dimensions", body: `${f(1, "Custom dimensions")}. Made-to-measure sizes are available before building.` },
          { id: "finish", stars: 5, title: "Colour & finish", body: `${f(2, "Natural oil finish")}; an even, smooth surface is reported.` },
          { id: "assembly", stars: 4, title: "Assembly & care", body: `${f(3, "Assembly hardware included")}. A soft dry cloth is enough to clean it.` },
          { id: "ship", stars: 5, title: "Delivery & packaging", body: "Sturdy packaging and dispatch from the Tehran warehouse; in-stock pieces usually arrive in 2–5 business days." },
          { id: "value", stars: 4, title: "Value", body: "Workshop quality at a fair price, built directly without a middleman." },
        ];
  }, [fa, product]);

  const filteredReviews = useMemo(() => {
    const q = reviewQuery.trim().toLowerCase();
    const rows = reviewThemes.filter((r) => {
      const matchesStars = reviewStars === "all" || r.stars === Number(reviewStars);
      const matchesQuery = !q || `${r.title} ${r.body}`.toLowerCase().includes(q);
      return matchesStars && matchesQuery;
    });
    return [...rows].sort((a, b) => (reviewSort === "highest" ? b.stars - a.stars : a.stars - b.stars));
  }, [reviewThemes, reviewQuery, reviewStars, reviewSort]);
  const visibleReviews = allReviews ? filteredReviews : filteredReviews.slice(0, 5);

  const add = () => {
    addToCart(product.id, 1, true);
    showToast(t.addedToCart);
    setCartOpen(true);
  };

  const addBundle = () => {
    bundleItems.forEach((p) => addToCart(p.id, 1, true));
    showToast(fa ? "ست به سبد خرید اضافه شد" : "Bundle added to cart");
    setCartOpen(true);
  };

  const nextImg = () => setActiveImg((i) => (i + 1) % gallery.length);
  const prevImg = () => setActiveImg((i) => (i - 1 + gallery.length) % gallery.length);

  const scrollHomes = (index: number) => {
    const rail = custRail.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(homes.length - 1, index));
    setCustIndex(clamped);
    const card = rail.children[clamped] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const onHomesScroll = () => {
    const rail = custRail.current;
    if (!rail) return;
    const railBox = rail.getBoundingClientRect();
    const center = railBox.left + railBox.width / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(rail.children).forEach((child, i) => {
      const r = (child as HTMLElement).getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setCustIndex(best);
  };

  const crumbs = (
    <nav
      aria-label="breadcrumb"
      className="mb-[23px] flex flex-wrap items-center gap-2 pt-0.5 text-[12px] leading-[15.6px] text-[#2e2e2e]"
    >
      <Link href="/" className="hover:underline hover:underline-offset-2">
        {t.breadcrumbHome}
      </Link>
      {fa ? (
        <ChevronLeft size={10} className="hidden text-[#a7a7a7] sm:block" aria-hidden />
      ) : (
        <ChevronRight size={10} className="hidden text-[#a7a7a7] sm:block" aria-hidden />
      )}
      <Link
        href={`/category/${cat.id}`}
        className="hidden hover:underline hover:underline-offset-2 sm:inline"
      >
        {fa ? cat.fa : cat.en}
      </Link>
      {fa ? (
        <ChevronLeft size={10} className="text-[#a7a7a7]" aria-hidden />
      ) : (
        <ChevronRight size={10} className="text-[#a7a7a7]" aria-hidden />
      )}
      <span className="max-w-[190px] truncate sm:max-w-md">{fullName}</span>
    </nav>
  );

  const accordions = [
    {
      key: "desc",
      title: t.description,
      body: (
        <p className="text-[16px] leading-[21px] text-[#2e2e2e]">
          {fa ? product.descFa : product.descEn}
        </p>
      ),
    },
    {
      key: "feat",
      title: fa ? "ویژگی‌ها" : "Features",
      body: (
        <ul className="flex flex-col gap-0.5">
          {(fa ? product.featuresFa : product.featuresEn).map((f) => (
            <li key={f} className="flex items-start gap-2 text-[16px] leading-[21px] text-[#2e2e2e]">
              <Check size={16} strokeWidth={2.4} className="mt-1 shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      ),
    },
    {
      key: "spec",
      title: t.specs,
      body: (
        <dl>
          {(fa ? specs.fa : specs.en).map(([k, v]) => (
            <div key={k} className="flex gap-4 py-1.5 text-[16px] leading-[21px]">
              <dt className="w-48 shrink-0 text-[#626262]">{k}</dt>
              <dd className="text-[#2e2e2e]">{v}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      key: "care",
      title: fa ? "نگهداری و مونتاژ" : "Care & Assembly",
      body: (
        <div className="flex flex-col gap-0.5 text-[16px] leading-[21px] text-[#2e2e2e]">
          <p>{fa ? "با پارچه نرم و خشک تمیز کنید." : "Wipe with a clean soft cloth."}</p>
          <p>{fa ? "از مواد شوینده ساینده بپرهیزید." : "Use of abrasive cleaners is not advised."}</p>
          <p>
            {fa
              ? "مونتاژ با ابزار همراه در کمتر از ۲۰ دقیقه انجام می‌شود."
              : "Some assembly required (approximately 20 minutes)."}
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* ---------- Breadcrumbs + product ---------- */}
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-6 xl:px-10">{crumbs}</div>

      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-6 xl:px-10">
        <div className="mx-auto grid w-full max-w-[1036px] gap-8 min-[1024px]:grid-cols-[574fr_420fr] min-[1024px]:gap-[41px]">
          {/* Gallery */}
          <div>
            <div className="relative overflow-hidden bg-white max-md:-mx-5">
              <SmartImage
                key={gallery[activeImg]}
                src={gallery[activeImg]}
                alt={fullName}
                category={product.category}
                eager
                className="aspect-square w-full object-cover"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 md:inset-x-4 md:bottom-4">
                <button
                  type="button"
                  onClick={() =>
                    showToast(fa ? "نمایش واقعیت افزوده به‌زودی" : "Augmented reality preview coming soon")
                  }
                  className="flex h-10 items-center gap-2 rounded-full border border-[#efefef] bg-white px-4 text-[14px] font-bold text-[#1e1e1e] shadow-sm transition hover:bg-[#f2f2f2]"
                >
                  <ScanEye size={18} strokeWidth={1.6} />
                  {fa ? "مشاهده در فضای شما" : "View in your space"}
                </button>
                {gallery.length > 1 && (
                  <div className="flex items-center gap-2">
                    {activeImg > 0 && (
                      <button
                        type="button"
                        onClick={prevImg}
                        aria-label={fa ? "تصویر قبلی" : "Previous image"}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#efefef] bg-white text-[#2e2e2e] shadow-sm transition hover:bg-[#f2f2f2]"
                      >
                        {fa ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={nextImg}
                      aria-label={fa ? "تصویر بعدی" : "Next image"}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#efefef] bg-white text-[#2e2e2e] shadow-sm transition hover:bg-[#f2f2f2]"
                    >
                      {fa ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {gallery.length > 1 && (
              <>
                <div className="mt-2 flex flex-wrap gap-[2px] max-md:hidden">
                  {gallery.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      aria-label={(fa ? "تصویر" : "Photo") + ` ${i + 1}`}
                      aria-current={activeImg === i}
                      className={`h-[52px] w-[52px] rounded-lg border-[1.5px] bg-white p-[5px] transition ${
                        activeImg === i
                          ? "border-[#ff6458]"
                          : "border-transparent opacity-80 hover:opacity-100"
                      }`}
                    >
                      <SmartImage
                        src={src}
                        alt=""
                        category={product.category}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex justify-center gap-1.5 md:hidden">
                  {gallery.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      aria-label={(fa ? "تصویر" : "Photo") + ` ${i + 1}`}
                      className={`h-1.5 w-1.5 rounded-full transition ${
                        activeImg === i ? "bg-[#ff6458]" : "bg-[#c2c2c2]"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Buy box */}
          <div>
            <h1 className="text-[24px] font-bold leading-[31.2px] tracking-[-0.01em] text-[#2e2e2e] max-lg:mx-5 max-lg:mb-2 max-lg:mt-2 max-lg:text-center max-lg:text-[16px] max-lg:leading-[16px] max-lg:tracking-normal">
              {name}
            </h1>

            <div className="mt-[14px] flex min-h-[26px] flex-wrap items-baseline gap-x-1">
              <span className="text-[20px] font-bold leading-[26px] text-[#ff6458]">
                {formatPrice(product.price, locale)}
              </span>
              {fa && <span className="text-[14px] leading-[26px] text-[#626262]">تومان</span>}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Stars rating={product.rating} size={18} />
              <div className="flex items-baseline gap-3">
                <span className="text-[16px] font-bold leading-none tracking-[0.1em] text-[#ff6458]">
                  {num(Math.round(product.rating * 10) / 10, locale)}
                </span>
                <a
                  href="#reviews"
                  className="text-[16px] font-bold leading-none tracking-[0.1em] text-[#ff6458] hover:underline hover:underline-offset-2"
                >
                  ({num(product.reviewsCount, locale)})
                </a>
              </div>
            </div>

            {/* Finish selector */}
            <div className="mt-6 border-t border-[#f2f2f2] pb-[13px] pt-[21px]">
              <p className="text-[16px] leading-[20.8px] text-[#2e2e2e]">
                <span className="font-bold">{t.colors}:</span>{" "}
                <span>{fa ? FINISHES[finishIdx].fa : FINISHES[finishIdx].en}</span>
              </p>
              <div className="mt-2 flex h-[34px] items-center gap-2" role="radiogroup" aria-label={t.colors}>
                {FINISHES.map((o, i) => (
                  <button
                    key={o.en}
                    type="button"
                    role="radio"
                    aria-checked={finishIdx === i}
                    aria-label={fa ? o.fa : o.en}
                    onClick={() => setFinishIdx(i)}
                    className={`h-[30px] w-[30px] rounded-full border border-[#c2c2c2] transition ${
                      finishIdx === i
                        ? "ring-1 ring-[#2e2e2e] ring-offset-1"
                        : "hover:border-[#2e2e2e]"
                    }`}
                    style={{ background: o.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-[#f2f2f2] pt-[21px]">
              <div className="flex items-center gap-[22px]">
                <button
                  onClick={add}
                  disabled={product.stock === 0}
                  className={`h-[42px] flex-1 rounded-full bg-[#ff6458] text-[16px] font-bold text-white transition hover:bg-[#cc5046] disabled:opacity-40 ${
                    fa ? "" : "uppercase tracking-[1.4px]"
                  }`}
                >
                  {t.addToCart}
                </button>
                <button
                  onClick={() => {
                    toggleFav(product.id);
                    showToast(fav ? t.removedFromFav : t.addedToFav);
                  }}
                  aria-label={t.favorites}
                  aria-pressed={fav}
                  className="flex h-[26px] w-[26px] shrink-0 items-center justify-center text-[#2e2e2e] transition hover:text-[#ff6458]"
                >
                  <Heart size={24} strokeWidth={1.4} className={fav ? "fill-[#ff6458] text-[#ff6458]" : ""} />
                </button>
              </div>
            </div>

            {/* Delivery — Article's two plain rows: delivery estimate + guarantee */}
            <div className="mt-[26px] flex flex-col gap-[11px] text-[16px] leading-[20.8px] text-[#2e2e2e]">
              <div className="flex gap-2.5">
                <Truck size={22} strokeWidth={1.4} className="shrink-0" />
                <p>
                  {fa ? "ارسال به تهران، ایران: " : "Delivered to Tehran, Iran: "}
                  <span>{fa ? "۲ تا ۵ روز کاری" : "2–5 business days"}</span>
                </p>
              </div>
              <div className="flex gap-2.5">
                <ShieldCheck size={22} strokeWidth={1.4} className="shrink-0" />
                <p>
                  {fa ? "۳۰ روز " : "30 day "}
                  <Link href="/about#shipping" className="hover:underline hover:underline-offset-2">
                    {fa ? "ضمانت رضایت" : "satisfaction guarantee"}
                  </Link>
                  {fa ? "؛ بازگشت بدون دردسر." : "."}
                </p>
              </div>
            </div>

            {/* Finish the room */}
            {related[0] && (
              <div className="mt-[31px] rounded-lg border border-[#c2c2c2] px-5 pb-10 pt-4">
                <h3 className="text-[20px] font-bold leading-[26px] tracking-[-0.01em] text-[#2e2e2e]">
                  {fa ? "این فضا را کامل کنید" : "Finish the room with"}
                </h3>
                <div className="mt-3 flex items-center gap-2">
                  <Link href={`/product/${related[0].id}`} className="shrink-0">
                    <SmartImage
                      src={related[0].image}
                      alt={fa ? related[0].nameFa : related[0].nameEn}
                      category={related[0].category}
                      className="h-24 w-24 object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${related[0].id}`}
                      className="line-clamp-2 block text-[16px] leading-[20.8px] text-[#2e2e2e] hover:underline hover:underline-offset-2"
                    >
                      {fa ? related[0].nameFa : related[0].nameEn}
                    </Link>
                    <p className="mt-1 text-[16px] leading-[20.8px] text-[#ff6458]">
                      {formatPrice(related[0].price, locale)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(related[0].id, 1, true);
                      showToast(t.addedToCart);
                      setCartOpen(true);
                    }}
                    aria-label={fa ? "افزودن به سبد" : "Add to cart"}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff6458] text-[#ff6458] transition hover:bg-[#ff6458] hover:text-white"
                  >
                    <ShoppingCart size={16} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            )}

            {/* Accordions */}
            <section aria-label={fa ? "جزئیات محصول" : "Product details"}>
              {accordions.map(({ key, title, body }) => (
                <div key={key} className="border-b border-[#f2f2f2]">
                  <button
                    type="button"
                    onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}
                    aria-expanded={!!open[key]}
                    className="flex w-full items-center justify-between py-6 text-start"
                  >
                    <span className="text-[20px] font-bold leading-[26px] tracking-[-0.01em] text-[#2e2e2e]">
                      {title}
                    </span>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center text-[#2e2e2e]">
                      {open[key] ? <Minus size={20} strokeWidth={1.4} /> : <Plus size={20} strokeWidth={1.4} />}
                    </span>
                  </button>
                  {open[key] && <div className="pb-6">{body}</div>}
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>

      {/* ---------- In our customers' homes ---------- */}
      <section className="mt-[37px] border-t border-[#f2f2f2]">
        <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 md:px-6 xl:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-[24px] font-bold leading-[28.8px] tracking-[-0.01em] text-[#2e2e2e] md:text-[32px] md:leading-[35.2px]">
                {fa ? "در خانه‌های مشتریان ما" : "In our customers’ homes"}
              </h2>
              <p className="mt-1 text-[16px] font-medium leading-[20.8px] text-[#2e2e2e]">
                {fa
                  ? "ببینید مشتریان نیوا چطور این قطعه را در خانه خود چیده‌اند."
                  : "See how real people style their Niva furniture."}
              </p>
            </div>
            <div className="hidden shrink-0 gap-2 md:flex">
              <button
                type="button"
                onClick={() => scrollHomes(custIndex - 1)}
                disabled={custIndex === 0}
                aria-label={fa ? "قبلی" : "Previous"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c2c2c2] text-[#2e2e2e] transition hover:border-[#2e2e2e] disabled:opacity-30"
              >
                {fa ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              </button>
              <button
                type="button"
                onClick={() => scrollHomes(custIndex + 1)}
                disabled={custIndex >= homes.length - 1}
                aria-label={fa ? "بعدی" : "Next"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c2c2c2] text-[#2e2e2e] transition hover:border-[#2e2e2e] disabled:opacity-30"
              >
                {fa ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </button>
            </div>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-6 xl:px-10">
          <div
            ref={custRail}
            onScroll={onHomesScroll}
            className="no-scrollbar mt-[19px] flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1"
          >
            {homes.map((p) => (
              <div
                key={p.id}
                className="relative h-[240px] w-[82%] shrink-0 snap-start overflow-hidden bg-[#f2f2f2] md:h-[260px] md:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] xl:w-[calc((100%-48px)/4)]"
              >
                <SmartImage
                  src={p.image}
                  alt=""
                  category={product.category}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 flex justify-center gap-2">
          {homes.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => scrollHomes(i)}
              aria-label={`${fa ? "اسلاید" : "Slide"} ${i + 1}`}
              className={`h-1.5 w-1.5 rounded-full transition ${
                custIndex === i ? "bg-[#ff6458]" : "bg-[#c2c2c2]"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ---------- Editorial bundle ---------- */}
      <section className="mt-1 border-t border-[#f2f2f2]">
        <div className="mx-auto grid w-full max-w-[1140px] items-start gap-8 px-5 pb-[36px] pt-10 md:px-6 md:pt-16 lg:grid-cols-[698fr_402fr] lg:gap-10 lg:pt-16 xl:gap-[40px] xl:px-0 xl:pt-[84px]">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#f2f2f2] lg:aspect-square">
            <SmartImage
              src={bundleItems[bundleIdx]?.image ?? product.image}
              alt={
                bundleItems[bundleIdx]
                  ? fa
                    ? bundleItems[bundleIdx].nameFa
                    : bundleItems[bundleIdx].nameEn
                  : fa
                    ? BUNDLE_TITLES[product.category].fa
                    : BUNDLE_TITLES[product.category].en
              }
              category={product.category}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 start-4 flex gap-2">
              {bundleItems.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setBundleIdx(i)}
                  aria-label={fa ? `تصویر ${i + 1}` : `Image ${i + 1}`}
                  aria-pressed={bundleIdx === i}
                  className={`h-2.5 w-2.5 rounded-full border border-white transition ${
                    bundleIdx === i ? "bg-white" : "bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-[24px] font-bold leading-[31px] tracking-[-0.01em] text-[#2e2e2e]">
              {fa ? BUNDLE_TITLES[product.category].fa : BUNDLE_TITLES[product.category].en}
            </h2>
            <p className="mt-4 line-clamp-4 text-[16px] leading-[21px] text-[#2e2e2e] md:line-clamp-none">
              {fa
                ? `${product.descFa} این ست سه قطعه از کارگاه نیوا را کنار هم می‌چیند؛ هر قطعه از چوب طبیعی و فولاد رنگ پودری ساخته می‌شود، امکان سفارش ابعاد دلخواه دارد و با گارانتی ۵ ساله سازه عرضه می‌شود.`
                : `${product.descEn} This three-piece set brings Niva workshop pieces together — each made from natural wood and powder-coated steel, available in custom dimensions and covered by a 5-year frame warranty.`}
            </p>
            <Link
              href={`/category/${cat.id}`}
              className="mt-6 inline-block text-[16px] leading-[21px] text-[#ff6458] underline underline-offset-2"
            >
              {fa ? `مشاهده همه محصولات ${cat.fa}` : `Shop all ${cat.en.toLowerCase()}`}
            </Link>

            <ul className="mt-10 border-t border-[#efefef]">
              {bundleItems.map((p) => (
                <li
                  key={p.id}
                  className="flex items-start justify-between gap-4 border-b border-[#efefef] py-4 md:py-8"
                >
                  <div className="min-w-0">
                    <p className="text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">
                      {fa ? p.nameFa : p.nameEn}
                    </p>
                    <Link
                      href={`/product/${p.id}`}
                      className="mt-3 inline-block text-[14px] leading-[17px] text-[#2e2e2e] underline underline-offset-2"
                    >
                      {fa ? "مشاهده محصول" : "View Product"}
                    </Link>
                  </div>
                  <span className="shrink-0 text-[16px] leading-[20.8px] text-[#ff6458]">
                    {formatPrice(p.price, locale)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-[#efefef]"></div>
            <div className="mt-7 flex items-center justify-between text-[16px] leading-[20.8px] text-[#2e2e2e]">
              <span className="font-bold">{fa ? "جمع ست" : "Subtotal"}</span>
              <span className="font-bold">{formatPrice(bundleTotal, locale)}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[14px] leading-[17px] text-[#626262]">
              <span>{fa ? "ارسال" : "Shipping"}</span>
              <span>{fa ? "در سبد محاسبه می‌شود" : "Calculated in cart"}</span>
            </div>

            <button
              type="button"
              onClick={addBundle}
              className={`mt-6 h-[42px] w-full rounded-full bg-[#ff6458] text-[16px] font-bold text-white transition hover:bg-[#cc5046] ${
                fa ? "" : "uppercase tracking-[1.4px]"
              }`}
            >
              {fa ? "افزودن ست به سبد" : "Add bundle to cart"}
            </button>
          </div>
        </div>
      </section>

      {/* ---------- You might also like ---------- */}
      {related.length > 0 && (
        <section className="border-t border-[#f2f2f2]">
          <div className="mx-auto w-full max-w-[1440px] px-5 pt-[46px] md:px-6 xl:px-10">
            <h2 className="text-[24px] font-bold leading-[28.8px] tracking-[-0.01em] text-[#2e2e2e] md:text-[32px] md:leading-[35.2px]">
              {fa ? "شاید این‌ها را هم دوست داشته باشید" : "You might also like"}
            </h2>
          </div>
          <div className="mx-auto w-full max-w-[1440px] px-5 md:px-6 xl:px-10">
            <div className="no-scrollbar mt-1.5 flex gap-4 overflow-x-auto pb-1">
              {related.slice(0, 6).map((p) => {
                const label = p.isNew ? (fa ? "جدید" : "New") : p.isBest ? (fa ? "پرفروش" : "Best seller") : "";
                return (
                  <article key={p.id} className="w-[170px] shrink-0 md:w-[230px]">
                    <Link href={`/product/${p.id}`} className="group block">
                      <span className="block h-5 text-[12px] leading-5 text-[#626262]">{label}</span>
                      <span className="block overflow-hidden bg-[#f2f2f2]">
                        <SmartImage
                          src={p.image}
                          alt={fa ? p.nameFa : p.nameEn}
                          category={p.category}
                          className="aspect-square w-full object-cover transition duration-300 group-hover:opacity-90"
                        />
                      </span>
                      <span className="mt-3 line-clamp-2 block text-[16px] leading-[20.8px] text-[#2e2e2e] group-hover:underline group-hover:underline-offset-2">
                        {fa ? p.nameFa : p.nameEn}
                      </span>
                      <span className="mt-1 block text-[16px] leading-[20.8px] text-[#ff6458]">
                        {formatPrice(p.price, locale)}
                      </span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Reviews ---------- */}
      <section id="reviews" className="mx-auto mt-[56px] w-full max-w-[1020px] px-5 md:px-6 xl:px-0">
        <div className="mb-2 flex justify-end">
          <a
            href="#write-review"
            className="text-[14px] leading-[17px] text-[#ff6458] underline underline-offset-2"
          >
            {fa ? "ثبت دیدگاه" : "Write a review"}
          </a>
        </div>
        <div className="rounded-[2px] border border-[#c2c2c2] px-5 pb-10 pt-5">
          <h2 className="mt-3 text-[32px] font-bold leading-[35.2px] tracking-[-0.01em] text-[#2e2e2e]">
            {fa ? "دیدگاه خریداران" : "Reviews"}
          </h2>

          <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,328px)_minmax(0,1fr)] md:gap-0">
            <div>
              <h3 className="text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">
                {fa ? "خلاصه امتیازها" : "Rating Snapshot"}
              </h3>
              <p className="mt-1 text-[16px] leading-[20.8px] text-[#626262]">
                {fa ? "توزیع امتیازهای ثبت‌شده." : "Distribution of recorded ratings."}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {spread.map(({ star, count, pct }) => (
                  <div key={star} className="flex items-center gap-2.5 text-[16px] leading-[20.8px] text-[#2e2e2e]">
                    <span className="w-[52px] shrink-0">
                      {num(star, locale)} {fa ? "ستاره" : "star"}
                    </span>
                    <span className="h-3 flex-1 overflow-hidden rounded-full bg-[#efefef]">
                      <span
                        className="block h-full rounded-full bg-[#ff6458]"
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className="w-9 shrink-0 text-end text-[#626262]">{num(count, locale)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">
                {fa ? "نظر شما چیست؟" : "What Do You Think?"}
              </h3>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-[44px] leading-none text-[#2e2e2e]">
                  {num(Math.round(product.rating * 10) / 10, locale)}
                </span>
                <div>
                  <Stars rating={product.rating} size={18} />
                  <a
                    href="#reviews"
                    className="mt-1 block text-[16px] leading-[20.8px] text-[#ff6458] underline underline-offset-2"
                  >
                    {num(product.reviewsCount, locale)} {fa ? "دیدگاه" : "Reviews"}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-[#2e2e2e] pt-6">
            <div id="write-review" className="bg-[#f2f2f2] px-6 py-8">
              <h3 className="text-[20px] font-bold leading-[26px] tracking-[-0.01em] text-[#2e2e2e]">
                {fa ? "دیدگاه خود را بنویسید" : "Write a review"}
              </h3>
              <p className="mt-1 text-[14px] leading-[17px] text-[#626262]">
                {fa
                  ? "امتیاز و تجربه‌تان را ثبت کنید؛ پس از تأیید کارگاه نمایش داده می‌شود."
                  : "Add a rating and your experience; it appears after workshop approval."}
              </p>
              <div className="mt-4 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setDraftStars(star)}
                    aria-label={fa ? `${star} ستاره` : `${star} stars`}
                    aria-pressed={draftStars === star}
                    className={`text-[22px] leading-none transition ${
                      star <= draftStars ? "text-[#ff6458]" : "text-[#c2c2c2] hover:text-[#ff6458]"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
              <textarea
                value={draftReview}
                onChange={(e) => setDraftReview(e.target.value)}
                rows={4}
                placeholder={fa ? "از کیفیت ساخت، ابعاد یا ارسال بنویسید…" : "Tell us about the build, size or delivery…"}
                aria-label={fa ? "متن دیدگاه" : "Review text"}
                className="mt-4 w-full resize-none rounded-sm border border-[#c2c2c2] bg-white px-3 py-2 text-[14px] leading-[21px] text-[#2e2e2e] outline-none placeholder:text-[#828282] focus:border-[#2e2e2e]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!draftStars || draftReview.trim().length < 10) {
                    showToast(fa ? "امتیاز و متن دیدگاه را کامل کنید" : "Add a rating and at least 10 characters");
                    return;
                  }
                  showToast(
                    fa
                      ? "دیدگاه شما ثبت شد و پس از تأیید کارگاه نمایش داده می‌شود"
                      : "Review submitted; it appears after workshop approval"
                  );
                  setDraftStars(0);
                  setDraftReview("");
                }}
                className="mt-4 h-[42px] rounded-full bg-[#ff6458] px-8 text-[16px] font-bold text-white transition hover:bg-[#cc5046]"
              >
                {fa ? "ثبت دیدگاه" : "Submit review"}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">
                {fa ? "فیلتر دیدگاه‌ها" : "Filter Reviews"}
              </h3>
              <p className="text-[12px] leading-[15.6px] text-[#626262]">
                {fa
                  ? "خلاصه موضوع‌های پرتکرار؛ بدون نام و تاریخ."
                  : "Recurring themes only; no names or dates."}
              </p>
            </div>

            <div className="relative mt-3">
              <input
                type="search"
                value={reviewQuery}
                onChange={(e) => setReviewQuery(e.target.value)}
                placeholder={fa ? "جستجو در موضوع‌ها" : "Search topics and reviews"}
                aria-label={fa ? "جستجو در دیدگاه‌ها" : "Search reviews"}
                className="h-10 w-full rounded-sm border border-[#c2c2c2] bg-white px-3 pe-10 text-[14px] text-[#2e2e2e] outline-none placeholder:text-[#828282] focus:border-[#2e2e2e]"
              />
              <Search size={16} strokeWidth={1.6} className="pointer-events-none absolute end-3 top-3 text-[#626262]" />
            </div>

            <div className="mt-3 flex flex-wrap gap-3">
              <select
                value={reviewStars}
                onChange={(e) => setReviewStars(e.target.value)}
                aria-label={fa ? "امتیاز" : "Rating"}
                className="h-10 rounded-sm border border-[#c2c2c2] bg-white px-3 text-[14px] text-[#2e2e2e] outline-none focus:border-[#2e2e2e]"
              >
                <option value="all">{fa ? "همه امتیازها" : "All ratings"}</option>
                <option value="5">{fa ? "۵ ستاره" : "5 stars"}</option>
                <option value="4">{fa ? "۴ ستاره" : "4 stars"}</option>
              </select>
              <select
                value={reviewSort}
                onChange={(e) => setReviewSort(e.target.value)}
                aria-label={fa ? "مرتب‌سازی" : "Sort by"}
                className="h-10 rounded-sm border border-[#c2c2c2] bg-white px-3 text-[14px] text-[#2e2e2e] outline-none focus:border-[#2e2e2e]"
              >
                <option value="highest">{fa ? "بالاترین امتیاز" : "Highest to Lowest"}</option>
                <option value="lowest">{fa ? "پایین‌ترین امتیاز" : "Lowest to Highest"}</option>
              </select>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[14px] leading-[17px] text-[#626262]">
              <span>
                {fa
                  ? `${num(visibleReviews.length, locale)} از ${num(filteredReviews.length, locale)} موضوع`
                  : `${visibleReviews.length} of ${filteredReviews.length} themes`}
              </span>
              <span>
                {fa
                  ? `از مجموع ${num(product.reviewsCount, locale)} دیدگاه ثبت‌شده`
                  : `from ${num(product.reviewsCount, locale)} recorded reviews`}
              </span>
            </div>

            {visibleReviews.length === 0 ? (
              <p className="mt-6 border-t border-[#f2f2f2] pt-6 text-[16px] leading-[21px] text-[#626262]">
                {fa ? "موضوعی با این فیلتر پیدا نشد." : "No themes match this filter."}
              </p>
            ) : (
              <ul className="mt-4 border-t border-[#f2f2f2]">
                {visibleReviews.map((r) => (
                  <li key={r.id} className="border-b border-[#f2f2f2] py-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Stars rating={r.stars} size={14} />
                      <span className="text-[12px] leading-[15.6px] text-[#626262]">
                        {fa ? "موضوع پرتکرار" : "Recurring theme"}
                      </span>
                    </div>
                    <h4 className="mt-2 text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">{r.title}</h4>
                    <p className="mt-2 max-w-3xl text-[16px] leading-[21px] text-[#2e2e2e]">{r.body}</p>
                    <div className="mt-3 flex items-center gap-5 text-[14px] leading-[17px] text-[#626262]">
                      <button
                        type="button"
                        onClick={() => setHelpfulIds((h) => ({ ...h, [r.id]: true }))}
                        className={`transition hover:text-[#2e2e2e] ${helpfulIds[r.id] ? "text-[#ff6458]" : ""}`}
                      >
                        {helpfulIds[r.id]
                          ? fa ? "ثبت شد" : "Thanks"
                          : fa ? "مفید بود" : "Helpful"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(fa ? "این موضوع برای بازبینی ثبت شد" : "This theme was sent for review")
                        }
                        className="transition hover:text-[#2e2e2e]"
                      >
                        {fa ? "گزارش" : "Report"}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {filteredReviews.length > 5 && !allReviews && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setAllReviews(true)}
                  className={`h-[42px] rounded-full bg-[#ff6458] px-8 text-[16px] font-bold text-white transition hover:bg-[#cc5046] ${
                    fa ? "" : "uppercase tracking-[1.4px]"
                  }`}
                >
                  {fa ? "بیشتر بخوانید" : "Read more reviews"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Why buy from Niva ---------- */}
      <section className="mt-16">
        <div className="mx-auto w-full max-w-[1440px] px-5 pb-[50px] md:px-6 xl:px-10">
          <h2 className="text-[32px] font-bold leading-[35.2px] tracking-[-0.01em] text-[#2e2e2e]">
            {fa ? "چرا از نیوا بخریم؟" : "Why buy from Niva?"}
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: BadgeDollarSign,
                title: fa ? "مبلمان به قیمت کارگاه" : "Modern Furniture at Fair Prices",
                text: fa
                  ? "کیفیت ممتاز با قیمتی منصفانه؛ بدون واسطه، مستقیم از کارگاه."
                  : "Our premium-quality furniture is priced lower than comparable retailers.",
                link: fa ? "بیشتر بدانید" : "Learn more",
              },
              {
                icon: ShieldCheck,
                title: fa ? "۳۰ روز ضمانت رضایت" : "30-Day Satisfaction Guarantee",
                text: fa
                  ? "اگر راضی نبودید، تا ۳۰ روز بازگشت بدون دردسر."
                  : "If you're not satisfied, return it within 30 days for an easy, full refund.",
                link: fa ? "بیشتر بدانید" : "Learn more",
              },
              {
                icon: Headphones,
                title: fa ? "همیشه در دسترس" : "We’re Here To Help",
                text: fa
                  ? "تیم پشتیبانی ما با تلفن، چت یا ایمیل پاسخ می‌دهد."
                  : "Our friendly team is available by phone, chat, or email, ready to help.",
                link: fa ? "تماس با ما" : "Contact us",
              },
            ].map(({ icon: Icon, title, text, link }) => (
              <div key={title}>
                <Icon size={28} strokeWidth={1.1} className="text-[#2e2e2e]" />
                <h3 className="mt-10 text-[20px] font-bold leading-[26px] tracking-[-0.01em] text-[#2e2e2e]">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-[20px] text-[#2e2e2e]">{text}</p>
                <Link
                  href="/about#shipping"
                  className="mt-1 inline-block text-[14px] leading-[17px] text-[#ff6458] underline underline-offset-2"
                >
                  {link}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
