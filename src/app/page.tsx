"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, Play } from "lucide-react";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import ProductCard from "@/components/ProductCard";
import { SmartImage } from "@/components/ui";

const CAT_LABEL: Record<CategoryId, { fa: string; en: string }> = {
  pet: { fa: "حیوانات خانگی", en: "Pets" },
  home: { fa: "خانه و آشپزخانه", en: "Home & Kitchen" },
  office: { fa: "اداری", en: "Home Office" },
  gaming: { fa: "گیمینگ", en: "Gaming" },
  lighting: { fa: "نورپردازی", en: "Lighting" },
};

/** Article.com shell: 20px mobile, 24px tablet, 40px desktop gutters. */
const SHELL = "px-5 md:px-6 xl:px-10";

function Pill({
  href,
  children,
  small = false,
}: {
  href: string;
  children: React.ReactNode;
  small?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-block rounded-full border-2 border-transparent bg-white text-center font-bold text-[#1e1e1e] transition hover:bg-[#f2f2f2] ${
        small
          ? "px-[21px] py-[10.5px] text-[14px] leading-[14px] tracking-[1.4px]"
          : "px-6 py-3 text-[16px] leading-[16px] tracking-[1.6px]"
      }`}
    >
      {children}
    </Link>
  );
}

function Banner({
  src,
  title,
  sub,
  cta,
  href,
  aspect,
  subClass = "",
  headClass = "",
  eager = false,
  hero = false,
}: {
  src: string;
  title: string;
  sub: string;
  cta: string;
  href: string;
  aspect: string;
  subClass?: string;
  headClass?: string;
  eager?: boolean;
  hero?: boolean;
}) {
  const Heading = hero ? "h1" : "h2";
  return (
    <section className={`relative mt-4 w-full overflow-hidden bg-[#2e2e2e] ${aspect}`}>
      <SmartImage
        src={src}
        alt=""
        category="home"
        eager={eager}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.22)_25%,rgba(0,0,0,0)_46%)]" />
      <div className={`relative flex h-full flex-col items-center pt-10 text-center text-white ${SHELL} ${headClass}`}>
        <Heading className="mt-5 text-[32px] font-bold leading-[32px] tracking-[-0.01em] min-[1800px]:text-[48px] min-[1800px]:leading-[48px]">
          {title}
        </Heading>
        <p className={`mt-2 text-[16px] font-normal leading-[20.8px] min-[1800px]:text-[24px] min-[1800px]:leading-[31px] ${subClass}`}>
          {sub}
        </p>
        <div className="mt-6">
          <Pill href={href} small>
            {cta}
          </Pill>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { locale, t } = useApp();
  const fa = locale === "fa";

  const bestSellers = useMemo(
    () => [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 12),
    []
  );

  const railRef = useRef<HTMLDivElement>(null);

  const ugc = useMemo(
    () =>
      [
        "/products/1497366672149-e5e4b4d34eb3.jpg",
        "/products/1586023492125-27b2c045efd7.jpg",
        "/products/1524758631624-e2822e304c36.jpg",
        "/products/1519710164239-da123dc03ef4.jpg",
        "/products/1510074468346-504b4d8a8630.jpg",
        "/products/1507473885765-e6ed057f782c.jpg",
        "/products/1518455027359-f3f8164ba6bd.jpg",
        "/products/1496181133206-80ce9b88a853.jpg",
      ].map((src, i) => ({
        src,
        category: (["home", "lighting", "office", "gaming"] as CategoryId[])[i % 4],
      })),
    []
  );

  const tiles = useMemo(
    () => [
      ...CATEGORIES.map((c) => ({
        href: `/category/${c.id}`,
        label: fa ? CAT_LABEL[c.id].fa : CAT_LABEL[c.id].en,
        image: c.image,
        category: c.id as CategoryId,
      })),
      {
        href: "/shop",
        label: fa ? "همه محصولات" : "Shop All",
        image: "/products/1586023492125-27b2c045efd7.jpg",
        category: "lighting" as CategoryId,
      },
    ],
    [fa]
  );

  return (
    <div className="animate-fade-up bg-white">
      {/* ---------- HERO ---------- */}
      <Banner
        src="/products/1616486338812-3dadae4b4ace.jpg"
        title={fa ? "ساخته‌شده برای ماندن" : "Furniture built to be kept"}
        sub={
          fa
            ? "هر قطعه در کارگاه ما از چوب طبیعی و فولاد دست‌ساز ساخته می‌شود؛ ساده، محکم و ماندگار."
            : "Every piece is handmade in our workshop from natural wood and steel — simple, solid and made to last."
        }
        cta={fa ? "مشاهده کالکشن" : "SHOP THE COLLECTION"}
        href="/shop"
        aspect="aspect-[1707/2560] md:aspect-[2560/984]"
        eager
        hero
      />

      {/* ---------- SHOP BY CATEGORY ---------- */}
      <section className={`${SHELL} pb-[18px] pt-4 md:pb-[18.8px]`}>
        <h2 className="mb-6 text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-[#2e2e2e]">
          {t.shopByCat}
        </h2>
        <div className="grid grid-cols-2 gap-x-6 gap-y-[19px] md:grid-cols-3 xl:grid-cols-6">
          {tiles.map((c) => (
            <Link key={c.href} href={c.href} className="group block">
              <span className="block overflow-hidden bg-[#f2f2f2]">
                <SmartImage
                  src={c.image}
                  alt={c.label}
                  category={c.category}
                  className="aspect-square w-full object-cover"
                />
              </span>
              <span className="mt-[10px] block text-[16px] font-normal leading-[16px] text-[#2e2e2e] group-hover:underline group-hover:underline-offset-4">
                {c.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- FULL-BLEED STORY BANNER ---------- */}
      <Banner
        src="/products/1579283111509-855c7eea1c49.jpg"
        title={fa ? "پنهان در دید." : "Hidden in plain sight."}
        sub={
          fa
            ? "وسایلتان را در طرح‌های ذخیره‌ساز نیوا بگذارید؛ هوشمند و خوش‌ساخت."
            : "Stash your stuff in Niva's storage-savvy, good-looking designs."
        }
        cta={fa ? "مشاهده محصولات" : "SHOP NOW"}
        href="/shop"
        aspect="aspect-[1707/2560] md:aspect-[2560/984]"
        subClass="max-w-[22em]"
        headClass="max-xl:pt-5"
      />

      {/* ---------- TWO FEATURE CARDS ---------- */}
      <section className="mx-auto mt-5 grid w-full max-w-[1120px] gap-0 px-0 md:grid-cols-2 md:gap-5 md:px-5 xl:mt-10 xl:gap-10 xl:px-0">
        {[
          {
            src: "/products/1518455027359-f3f8164ba6bd.jpg",
            title: fa ? "چندکاره‌های حرفه‌ای." : "Multitasking pros.",
            sub: fa ? "ذخیره یا نمایش؛ انتخاب با شماست." : "A stash or a statement. Your call.",
            cta: fa ? "مشاهده میزهای اداری" : "SHOP MEDIA UNITS",
            href: "/category/office",
          },
          {
            src: "/products/1510074468346-504b4d8a8630.jpg",
            title: fa ? "برای هر حال‌وهوا." : "For every mood.",
            sub: fa
              ? "از نور ملایم تا حالت تمرکز؛ نور درست را پیدا کنید."
              : "From soft glow to focus mode, find the light that feels right.",
            cta: fa ? "مشاهده نورپردازی" : "SHOP LIGHTING",
            href: "/category/lighting",
          },
        ].map((card, i) => (
          <Link
            key={card.href}
            href={card.href}
            className={`group relative block aspect-square overflow-hidden bg-[#2e2e2e] ${
              i === 1 ? "max-md:mt-[-21.0526%]" : ""
            }`}
          >
            <SmartImage
              src={card.src}
              alt=""
              category="home"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0)_55%)]" />
            <div
              className={`relative h-full px-5 text-start text-white md:p-5 xl:p-10 ${
                i === 1 ? "max-md:flex max-md:flex-col max-md:items-end max-md:justify-end max-md:pb-8" : ""
              }`}
            >
              <h2 className="text-[32px] font-bold leading-[40px] tracking-[-0.01em] max-md:pt-5">
                {card.title}
              </h2>
              <p className="hidden py-2 text-[16px] font-normal leading-[20.8px] lg:block">{card.sub}</p>
              <span className="mt-4 inline-block rounded-full border-2 border-transparent bg-white px-6 py-3 text-[16px] font-bold leading-[16px] tracking-[1.6px] text-[#1e1e1e] transition group-hover:bg-[#f2f2f2]">
                {card.cta}
              </span>
            </div>
          </Link>
        ))}
      </section>

      {/* ---------- FREE DESIGN PLAN ---------- */}
      <section className="relative mt-[61px] h-[390px] w-full overflow-hidden bg-[#2e2e2e] md:h-[192px] lg:h-[256px] xl:h-[300px]">
        <SmartImage
          src="/products/1497366811353-6870744d04b2.jpg"
          alt=""
          category="office"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.55),rgba(0,0,0,0.18))]" />
        <div className={`relative flex h-full flex-col items-start pt-6 text-white xl:pt-10 ${SHELL}`}>
          <div className="max-w-[347px]">
            <h2 className="text-[32px] font-bold leading-[32px] tracking-[-0.01em] md:text-[24px] md:leading-[24px] xl:text-[32px] xl:leading-[32px]">
              {fa ? "یک طرح رایگان بگیرید." : "Get a free design plan."}
            </h2>
            <p className="mt-2 text-[16px] font-normal leading-[20.8px]">
              {fa
                ? "فرم کوتاه را پر کنید تا طرح اختصاصی خودتان را بگیرید."
                : "Complete a short form to get your custom design."}
            </p>
            <div className="mt-5">
              <Pill href="/about#custom">{fa ? "شروع کنید" : "Get started"}</Pill>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TOP SELLERS ---------- */}
      <section className={`${SHELL} mt-[61px]`}>
        <h2 className="mb-4 text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-[#2e2e2e]">
          {t.bestSellers}
        </h2>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-[19.2px] ps-2.5">
          {bestSellers.map((p) => (
            <div key={p.id} className="w-[230px] shrink-0">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- GREAT STYLE IN THE WILD (UGC) ---------- */}
      <section className={`relative ${SHELL} mt-10 pb-[49px] pt-11 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-[#f2f2f2] before:content-[''] md:pb-[52px] md:before:inset-x-6 xl:pb-[42px] xl:before:inset-x-10 2xl:pb-[52px]`}>
        <h2 className="mb-2 text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-[#2e2e2e]">
          {fa ? "استایل نیوا در خانه‌ها." : "Great style in the wild."}
        </h2>
        <p className="text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
          {fa
            ? "دنبال ایده هستید؟ ببینید مشتریان نیوا چطور مبلمانشان را چیده‌اند. "
            : "Looking for inspo? Check out how our customers have styled their own Niva furniture. "}
          <Link href="/shop" className="text-[#ff6458] underline underline-offset-2">
            {fa ? "بیشتر ببینید." : "See more."}
          </Link>
        </p>

        <div className="relative mt-5 xl:mt-[27px] 2xl:mt-5">
          <div
            ref={railRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto ps-1 md:gap-4"
          >
            {ugc.map((item) => (
              <Link
                key={item.src}
                href="/shop"
                aria-label={fa ? "مشاهده استایل در فروشگاه" : "See this style in the shop"}
                className="group relative block aspect-[462/821] w-[calc((100vw-18px)/3)] shrink-0 snap-start overflow-hidden rounded-lg bg-[#f2f2f2] md:w-[calc((100%-24px)/2)] lg:aspect-[313/552] lg:w-[calc((100%-32px)/3)] xl:aspect-[462/821] xl:w-[calc((100%-48px)/4)] 2xl:w-[calc((100%-56px)/4)]"
              >
                <SmartImage
                  src={item.src}
                  alt=""
                  category={item.category}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#2e2e2e] shadow-sm">
                  <Play size={16} className="ms-0.5 fill-[#2e2e2e]" />
                </span>
              </Link>
            ))}
          </div>

          <button
            onClick={() => railRef.current?.scrollBy({ left: -340, behavior: "smooth" })}
            aria-label="Previous"
            className="absolute end-0 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#2e2e2e] shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition hover:bg-[#f2f2f2] sm:flex"
          >
            <ChevronLeft size={20} className="rtl:rotate-180" />
          </button>
        </div>
      </section>
    </div>
  );
}
