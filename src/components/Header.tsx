"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, CircleHelp, CircleUser, Heart, Menu, Package, Search, ShoppingCart, User, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, formatPrice } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { SmartImage } from "./ui";

export default function Header() {
  const { locale, t, cartCount, setCartOpen, user, logout } = useApp();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [promoVisible, setPromoVisible] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
  }

  const suggestions = useMemo(() => {
    const query = q.trim();
    if (query.length < 2) return [];
    return PRODUCTS.filter(
      (p) =>
        p.nameFa.includes(query) ||
        p.nameEn.toLowerCase().includes(query.toLowerCase()) ||
        p.brandFa.includes(query) ||
        p.brandEn.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 7);
  }, [q]);

  const popular = useMemo(() => [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 4), []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
  };

  const fa = locale === "fa";
  const count = (n: number) => (fa ? new Intl.NumberFormat("fa-IR").format(n) : String(n));

  const promoIdx = t.topStrip.search(/[:：]/);
  const promoLead = promoIdx > -1 ? t.topStrip.slice(0, promoIdx + 1) : "";
  const promoLink = promoIdx > -1 ? t.topStrip.slice(promoIdx + 1).trim() : t.topStrip;

  const navLinks = [
    { href: "/category/pet", label: fa ? "حیوانات خانگی" : "Pets" },
    { href: "/category/home", label: fa ? "خانگی" : "Home" },
    { href: "/category/office", label: fa ? "اداری" : "Office" },
    { href: "/category/gaming", label: fa ? "گیمینگ" : "Gaming" },
    { href: "/category/lighting", label: fa ? "نورپردازی" : "Lighting" },
    { href: "/shop", label: fa ? "همه محصولات" : "All Products" },
    { href: "/shop?sort=popular", label: fa ? "مجموعه‌ها" : "Furniture Collections" },
    { href: "/shop?sort=popular", label: fa ? "پرفروش‌ترین‌ها" : "Best Sellers" },
    { href: "/shop?sort=newest", label: fa ? "تازه‌ترین‌ها" : "New Arrivals" },
    { href: "/shop", label: fa ? "باندل‌ها" : "Bundles" },
    { href: "/about#custom", label: fa ? "طراحی رایگان" : "Free Design" },
    { href: "/shop?discount=1", label: fa ? "حراج" : "Sale", sale: true },
  ];

  return (
    <header className="relative z-50 bg-white">
      {promoVisible && (
        <div className="relative bg-[#141414] text-white">
          <p className="mx-auto px-5 py-3 pe-14 text-start text-[14px] font-bold leading-[18.2px] md:px-6 md:pe-6 md:text-center xl:px-10 xl:pe-10">
            {promoLead ? <span>{promoLead} </span> : null}
            <Link href="/about#custom" className="underline decoration-white/70 underline-offset-2 hover:decoration-white">
              {promoLink}
            </Link>
          </p>
          <button
            onClick={() => setPromoVisible(false)}
            aria-label="Close"
            className="absolute end-5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-white transition hover:opacity-70 md:end-6 xl:end-10"
          >
            <X className="h-2.5 w-2.5 xl:h-3.5 xl:w-3.5" strokeWidth={1.4} />
          </button>
        </div>
      )}

      <div>
        <div className="mx-auto w-full px-5 md:px-6 xl:px-10">
          {/* Row 1: logo · search · icons */}
          <div className="flex items-center pt-[10px] pb-px md:pt-4 md:pb-2">
            <button
              className="-ms-3 me-1 flex h-10 w-10 items-center justify-center text-[#2e2e2e] transition hover:opacity-60 md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={16} strokeWidth={1.4} /> : <Menu size={16} strokeWidth={1.4} />}
            </button>

            <Link
              href="/"
              className="flex h-[17.5px] w-[140px] shrink-0 select-none items-center md:me-2 md:h-[20.8px] md:w-[161px] xl:h-[23.4px] xl:w-[185px]"
              aria-label="NIVA"
            >
              <span className={`text-[19px] font-normal leading-none text-[#8a8a8d] md:text-[23px] xl:text-[26px] ${fa ? "tracking-[0.12em]" : "tracking-[0.34em]"}`}>
                {fa ? "نیـوا" : "NIVA"}
                <span className="text-[#ff6458]">.</span>
              </span>
            </Link>

            {/* Search */}
            <div ref={searchRef} className="relative me-auto hidden w-full max-w-none flex-1 md:mx-5 md:block">
              <form onSubmit={submitSearch}>
                <div className="flex h-10 items-center rounded border border-[#c2c2c2] bg-white p-2 px-3 transition focus-within:border-[#2e2e2e]">
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    onFocus={() => setFocused(true)}
                    placeholder={fa ? "جستجوی محصول…" : "Search products & help …"}
                    className="h-[22px] w-full min-w-0 flex-1 border-0 bg-transparent ps-[34px] pe-[2px] py-px text-[16px] leading-[22px] text-[#2e2e2e] outline-none placeholder:text-[#a7a7a7]"
                  />
                  <button type="submit" aria-label={t.search} className="flex h-[22px] w-8 shrink-0 items-center justify-center ps-4 pe-0 text-[#2e2e2e] transition hover:opacity-60">
                    <Search size={16} strokeWidth={1.4} />
                  </button>
                </div>
              </form>

              {focused && (
                <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-[#efefef] bg-white shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
                  {q.trim().length >= 2 ? (
                    suggestions.length ? (
                      <ul className="max-h-96 overflow-y-auto py-2">
                        {suggestions.map((p) => (
                          <li key={p.id}>
                            <Link
                              href={`/product/${p.id}`}
                              onClick={() => setFocused(false)}
                              className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-[#f2f2f2]"
                            >
                              <SmartImage src={p.image} alt="" category={p.category} className="h-11 w-11 rounded object-cover" />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-normal text-[#2e2e2e]">{fa ? p.nameFa : p.nameEn}</span>
                                <span className="text-[11px] text-[#828282]">{fa ? p.brandFa : p.brandEn}</span>
                              </span>
                              <span className="text-sm font-normal text-[#2e2e2e]">
                                {formatPrice(p.price, locale)}{fa ? " تومان" : ""}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="px-4 py-5 text-center text-sm text-[#626262]">{t.noResults}</p>
                    )
                  ) : (
                    <div className="p-4">
                      <p className="mb-3 text-[11px] font-normal uppercase tracking-[0.14em] text-[#828282]">{t.searchPopular}</p>
                      <div className="flex flex-col gap-1">
                        {popular.map((p) => (
                          <Link key={p.id} href={`/product/${p.id}`} onClick={() => setFocused(false)} className="flex items-center gap-3 rounded-md px-2 py-2 transition hover:bg-[#f2f2f2]">
                            <SmartImage src={p.image} alt="" category={p.category} className="h-10 w-10 rounded object-cover" />
                            <span className="truncate text-sm text-[#2e2e2e]">{fa ? p.nameFa : p.nameEn}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Icons */}
            <div className="ms-auto flex w-32 items-center gap-0 md:ms-0 md:w-[200px] md:justify-end">
              <Link
                href="/about#faq"
                aria-label={t.faq}
                className="flex h-8 w-8 items-center justify-end text-[#2e2e2e] transition hover:opacity-60 md:h-10 md:w-10 md:justify-center"
              >
                <CircleHelp size={16} strokeWidth={1.3} />
              </Link>

              {user ? (
                <div className="group relative">
                  <button className="flex h-8 w-8 items-center justify-end text-[#2e2e2e] transition hover:opacity-60 md:h-10 md:w-10 md:justify-center" aria-label={user.name}>
                    <CircleUser size={16} strokeWidth={1.3} />
                  </button>
                  <div className="invisible absolute end-0 top-full z-50 w-52 translate-y-1 pt-2 opacity-0 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="overflow-hidden rounded-lg border border-[#efefef] bg-white py-2 shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
                      <p className="truncate px-4 py-2 text-sm font-normal text-[#2e2e2e]">{user.name || user.phone}</p>
                      <Link href="/orders" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#2e2e2e] hover:bg-[#f2f2f2]">
                        <Package size={16} /> {t.myOrders}
                      </Link>
                      <Link href="/favorites" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#2e2e2e] hover:bg-[#f2f2f2]">
                        <Heart size={16} /> {t.favorites}
                      </Link>
                      <button onClick={logout} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-[#2e2e2e] hover:bg-[#f2f2f2]">
                        <X size={16} /> {t.logout}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <Link href="/login" aria-label={t.login} className="flex h-8 w-8 items-center justify-end text-[#2e2e2e] transition hover:opacity-60 md:h-10 md:w-10 md:justify-center">
                  <CircleUser size={16} strokeWidth={1.3} />
                </Link>
              )}

              <Link href="/favorites" aria-label={t.favorites} className="flex h-8 w-8 items-center justify-end text-[#2e2e2e] transition hover:opacity-60 md:h-10 md:w-10 md:justify-center">
                <Heart size={16} strokeWidth={1.3} />
              </Link>

              <button
                onClick={() => setCartOpen(true)}
                aria-label={t.cart}
                className="relative flex h-8 w-8 items-center justify-end text-[#2e2e2e] transition hover:opacity-60 md:h-10 md:w-10 md:justify-center"
              >
                <ShoppingCart size={16} strokeWidth={1.3} />
                {cartCount > 0 && (
                  <span className="absolute -end-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2e2e2e] px-0.5 text-[11px] font-normal leading-none text-white md:end-0 md:top-1">
                    {count(cartCount)}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile search */}
          <div className="pb-2.5 md:hidden">
            <form onSubmit={submitSearch}>
              <div className="flex items-center rounded border border-[#c2c2c2] p-2 px-3 focus-within:border-[#2e2e2e]">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={fa ? "جستجوی محصول…" : "Search products & help …"}
                  className="h-[22px] w-full min-w-0 flex-1 border-0 bg-transparent px-[2px] py-px text-[16px] leading-[22px] outline-none placeholder:text-[#a7a7a7]"
                />
                <button type="submit" aria-label={t.search} className="flex h-[22px] w-8 shrink-0 items-center justify-center ps-4 pe-0 text-[#2e2e2e]">
                  <Search size={16} strokeWidth={1.4} />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Nav row (desktop) */}
        <nav className="hidden pb-2 md:block" aria-label="Primary">
          <div className="mx-auto flex w-full max-w-none flex-wrap items-center gap-x-0 ps-2 md:ps-3 xl:ps-[28px]">
            {navLinks.map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                className="px-3 py-3 text-[16px] leading-[20.8px] text-[#2e2e2e] transition hover:underline"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-menu" className="absolute inset-x-0 top-full z-40 max-h-[80dvh] overflow-y-auto border-t border-[#efefef] bg-white shadow-[0_24px_40px_rgba(0,0,0,0.16)] md:hidden">
            <div className="px-5 py-3">
              {navLinks.map((l) => (
                <Link
                  key={l.href + l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between border-b border-[#f2f2f2] py-3.5 text-[16px] ${l.sale ? "font-normal text-[#ff6458]" : "text-[#2e2e2e]"}`}
                >
                  {l.label}
                  <ChevronDown size={16} className="-rotate-90 text-[#a7a7a7] rtl:rotate-90" />
                </Link>
              ))}
              <div className="flex gap-2 py-4">
                <Link href="/orders" className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#2e2e2e] px-4 py-3 text-sm font-normal text-[#2e2e2e]">
                  <Package size={16} /> {t.myOrders}
                </Link>
                {!user && (
                  <Link href="/login" className="flex flex-1 items-center justify-center gap-2 rounded-md bg-[#2e2e2e] px-4 py-3 text-sm font-normal text-white">
                    <User size={16} /> {t.login}
                  </Link>
                )}
              </div>
              <div className="hidden">
                {CATEGORIES.map((c) => (
                  <Link key={c.id} href={`/category/${c.id}`}>{fa ? c.fa : c.en}</Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
