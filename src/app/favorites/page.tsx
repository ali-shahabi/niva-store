"use client";

import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import ProductCard from "@/components/ProductCard";

export default function FavoritesPage() {
  const { t, favorites } = useApp();
  const items = PRODUCTS.filter((p) => favorites.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center px-5 py-16 text-center md:py-24">
        <h1 className="text-[32px] font-normal leading-[40px] text-[#2e2e2e]">{t.favEmpty}</h1>
        <p className="mt-3 max-w-[420px] text-[16px] font-normal leading-[20.8px] text-[#626262]">{t.favEmptyHint}</p>
        <Link
          href="/shop"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-[#ff6458] px-8 text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
        >
          {t.shopNow}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-8 md:py-10 lg:px-10">
      <h1 className="text-[32px] font-normal leading-[40px] text-[#2e2e2e]">{t.favTitle}</h1>
      <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
