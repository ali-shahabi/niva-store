"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  formatPrice,
  getCategory,
  type CategoryId,
} from "@/lib/data";
import { useApp } from "@/lib/app-context";
import ProductCard from "./ProductCard";
import { SmartImage, num } from "./ui";

type SortKey = "popular" | "expensive" | "cheap" | "newest";

const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

/** Article's filter rows use short category nouns, so the count stays inline. */
const FILTER_LABEL: Record<CategoryId, { fa: string; en: string }> = {
  pet: { fa: "حیوانات خانگی", en: "Pets" },
  home: { fa: "خانه و آشپزخانه", en: "Home & Kitchen" },
  office: { fa: "اداری", en: "Office" },
  gaming: { fa: "گیمینگ", en: "Gaming" },
  lighting: { fa: "نورپردازی", en: "Lighting" },
};

function FilterSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-[#e5e5e5]">
      <div className="flex items-center justify-between py-3.5">
        <h3 className="text-[16px] font-bold leading-[20.8px] tracking-[-0.01em] text-[#2e2e2e]">
          {title}
        </h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="-me-1 flex h-6 w-6 items-center justify-center text-[#2e2e2e]"
        >
          {open ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
        </button>
      </div>
      {open && <div className="pb-4">{children}</div>}
    </div>
  );
}

export default function ShopClient({ initialCategory }: { initialCategory?: CategoryId }) {
  const { locale, t } = useApp();
  const fa = locale === "fa";
  const searchParams = useSearchParams();

  const [cats, setCats] = useState<CategoryId[]>(
    initialCategory ? [initialCategory] : []
  );
  const [query] = useState(searchParams.get("q") ?? "");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sort, setSort] = useState<SortKey>(
    (searchParams.get("sort") as SortKey) || "popular"
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visible, setVisible] = useState(12);
  const [closed, setClosed] = useState<Record<string, boolean>>({});

  const activeCat = initialCategory ? getCategory(initialCategory) : null;
  const chipCats = initialCategory
    ? [
        ...CATEGORIES.filter((c) => c.id === initialCategory),
        ...CATEGORIES.filter((c) => c.id !== initialCategory),
      ]
    : CATEGORIES;

  const toggleCat = (id: CategoryId) =>
    setCats((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (p.price > maxPrice) return false;
      if (q) {
        const hay = `${p.nameFa} ${p.nameEn} ${p.brandFa} ${p.brandEn} ${getCategory(p.category).fa} ${getCategory(p.category).en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "cheap": return a.price - b.price;
        case "expensive": return b.price - a.price;
        case "newest": return Number(b.isNew ?? false) - Number(a.isNew ?? false) || b.sold - a.sold;
        default: return b.sold - a.sold;
      }
    });
    return list;
  }, [cats, maxPrice, query, sort]);

  // Article's PLP sort list has exactly four options.
  const sortOptions: { key: SortKey; label: string }[] = [
    { key: "popular", label: t.sortPopular },
    { key: "expensive", label: t.sortExpensive },
    { key: "cheap", label: t.sortCheap },
    { key: "newest", label: t.sortNewest },
  ];

  const clearAll = () => {
    setCats(initialCategory ? [initialCategory] : []);
    setMaxPrice(MAX_PRICE);
    setVisible(12);
  };

  const toggleSection = (id: string) =>
    setClosed((prev) => ({ ...prev, [id]: !prev[id] }));

  const filterPanel = (
    <div>
      <FilterSection
        title={t.sortLabel}
        open={!closed.sort}
        onToggle={() => toggleSection("sort")}
      >
        <div className="flex flex-col">
          {sortOptions.map((o) => (
            <label
              key={o.key}
              className="flex cursor-pointer items-center gap-3.5 py-2.5 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]"
            >
              <input
                type="radio"
                name="shop-sort"
                checked={sort === o.key}
                onChange={() => { setSort(o.key); setVisible(12); }}
                className="article-radio cursor-pointer"
              />
              {o.label}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title={t.categories}
        open={!closed.cats}
        onToggle={() => toggleSection("cats")}
      >
        <ul className="flex flex-col">
          {CATEGORIES.map((c) => {
            const active = cats.includes(c.id);
            return (
              <li key={c.id}>
                <button
                  onClick={() => { toggleCat(c.id); setVisible(12); }}
                  className="flex w-full items-center gap-3.5 py-[11px] text-start text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]"
                >
                  <span
                    className={`flex h-4 w-4 flex-none items-center justify-center border transition ${
                      active ? "border-[#2e2e2e] bg-[#2e2e2e] text-white" : "border-[#c2c2c2] bg-white"
                    }`}
                  >
                    {active && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className="min-w-0">
                    {fa ? FILTER_LABEL[c.id].fa : FILTER_LABEL[c.id].en}{" "}
                    <span className="whitespace-nowrap">
                      ({num(PRODUCTS.filter((p) => p.category === c.id).length, locale)})
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </FilterSection>

      <FilterSection
        title={t.priceUpTo}
        open={!closed.price}
        onToggle={() => toggleSection("price")}
      >
        <input
          type="range"
          min={100000}
          max={MAX_PRICE}
          step={100000}
          value={maxPrice}
          onChange={(e) => { setMaxPrice(Number(e.target.value)); setVisible(12); }}
          className="w-full"
          aria-label={t.priceUpTo}
        />
        <div className="mt-2 flex items-center justify-between text-[12px] font-normal leading-[15.6px] text-[#828282]">
          <span>{fa ? "۰" : "$0"}</span>
          <span>{formatPrice(maxPrice, locale)}</span>
        </div>
      </FilterSection>
    </div>
  );

  return (
    <div className="w-full bg-white px-5 pb-10 md:px-6 xl:px-10">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-[14px] font-normal leading-[17px] text-[#a7a7a7]" aria-label="breadcrumb">
        <Link href="/" className="transition hover:text-[#2e2e2e]">
          {t.breadcrumbHome}
        </Link>
        <span className="text-[#c2c2c2]">{fa ? <ChevronLeft size={13} /> : <ChevronRight size={13} />}</span>
        {activeCat ? (
          <>
            <span className="text-[#a7a7a7]">{fa ? activeCat.fa : activeCat.en}</span>
          </>
        ) : (
          <Link href="/shop" className="transition hover:text-[#2e2e2e]">{t.shop}</Link>
        )}
      </nav>

      {/* Room/category chips (Article listing signature) */}
      <div className="no-scrollbar -mx-5 mt-[23px] flex gap-4 overflow-x-auto px-5 md:-mx-6 md:px-6 xl:-mx-10 xl:px-10 min-[1280px]:flex-wrap min-[1280px]:overflow-visible">
        {chipCats.map((c) => {
          const active = initialCategory === c.id;
          return (
            <Link
              key={c.id}
              href={`/category/${c.id}`}
              className={`flex h-[82px] w-[180px] shrink-0 items-stretch overflow-hidden rounded-lg border bg-white transition ${
                active ? "border-[#a7a7a7]" : "border-[#e5e5e5] hover:border-[#c2c2c2]"
              }`}
            >
              <SmartImage src={c.image} alt="" category={c.id} className="h-20 w-20 shrink-0 object-cover" />
              <span className="flex min-w-0 flex-1 items-center overflow-hidden ps-3.5 pe-2.5 text-[14px] font-bold leading-[16px] text-[#2e2e2e]">
                {fa
                  ? ({ pet: "پت", home: "خانگی", office: "اداری", gaming: "گیمینگ", lighting: "نورپردازی" } as const)[c.id]
                  : ({ pet: "Pets", home: "Home", office: "Office", gaming: "Gaming", lighting: "Lighting" } as const)[c.id]}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Category title */}
      <div className="mb-7 mt-[29px] flex items-center justify-between gap-4 md:mb-[28px] lg:mb-[34px] lg:mt-[20px] min-[1440px]:!mb-[28px]">
        <h1 className="text-[20px] font-bold leading-[22px] tracking-[-0.01em] text-[#2e2e2e] md:text-[32px] md:leading-[41.6px] min-[1440px]:!text-[40px] min-[1440px]:!leading-[48px]">
          {activeCat ? (fa ? activeCat.fa : activeCat.en) : t.shop}
        </h1>
        <button
          onClick={() => setFiltersOpen(true)}
          className="flex h-[41px] shrink-0 items-center gap-1.5 rounded-full bg-[#ff6458] px-5 text-[14px] font-normal text-white lg:hidden"
        >
          {t.filters}
          <ChevronLeft size={15} />
        </button>
      </div>

      <div className="flex items-start gap-5">
        {/* Sidebar (desktop) */}
        <aside className="no-scrollbar sticky top-4 hidden max-h-[calc(100vh-2rem)] shrink-0 self-start overflow-y-auto pb-6 pt-2 lg:block lg:w-[224px] xl:w-[280px] min-[1440px]:!w-[215px] min-[1600px]:!w-[235px]">
          <h2 className="text-[20px] font-bold leading-[26px] tracking-[-0.01em] text-[#2e2e2e]">
            {fa ? "مرتب‌سازی و فیلتر" : "Sort & Filter"}
          </h2>
          <p className="mt-0.5 text-[12px] font-normal leading-[15.6px] text-[#2e2e2e]">
            {num(results.length, locale)} {t.results}
          </p>
          <div className="mt-2.5 border-t border-[#e5e5e5]" />
          {filterPanel}
        </aside>

        <div className="min-w-0 flex-1">
          {/* Results */}
          {results.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-24 text-center">
              <p className="text-[20px] font-normal leading-[26px] text-[#2e2e2e]">{t.noResults}</p>
              <p className="mt-2 max-w-xs text-[14px] leading-[20px] text-[#626262]">{t.noResultsHint}</p>
              <button
                onClick={clearAll}
                className="mt-6 flex h-[41px] items-center rounded-full bg-[#ff6458] px-6 text-[14px] font-normal text-white transition hover:bg-[#f25044]"
              >
                {t.clearFilters}
              </button>
            </div>
          ) : (
            <>
              <div className="-mx-5 grid grid-cols-1 gap-x-6 gap-y-8 md:mx-0 md:grid-cols-2 min-[1367px]:!grid-cols-3 min-[1600px]:!grid-cols-4">
                {results.slice(0, visible).map((p) => (
                  <ProductCard key={p.id} product={p} swatches plp />
                ))}
              </div>
              {visible < results.length && (
                <div className="mt-12 text-center">
                  <button
                    onClick={() => setVisible((v) => v + 12)}
                    className="h-[41px] rounded-full border border-[#2e2e2e] px-6 text-[14px] font-normal text-[#2e2e2e] transition hover:bg-[#2e2e2e] hover:text-white"
                  >
                    {fa ? "نمایش بیشتر" : "Load more"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button aria-label="Close" onClick={() => setFiltersOpen(false)} className="absolute inset-0 bg-black/45" />
          <aside className="animate-slide-in absolute inset-y-0 start-0 w-80 max-w-[85vw] overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[20px] font-bold leading-[26px] text-[#2e2e2e]">
                {t.filters}
              </h2>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#f2f2f2]">
                <X size={19} />
              </button>
            </div>
            {filterPanel}
            <button
              onClick={() => setFiltersOpen(false)}
              className="mt-6 h-[41px] w-full rounded-full bg-[#ff6458] text-[14px] font-normal text-white"
            >
              {t.showing} {num(results.length, locale)} {t.results}
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
