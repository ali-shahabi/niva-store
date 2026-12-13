"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { formatPrice, type Product } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { SmartImage } from "./ui";

/** Wood & steel workshop finishes shown as Article-style swatch dots. */
const FINISHES = ["#6b4a2f", "#c9a87c", "#2e2e2e"];

/** Article.com browse card: square image, finish swatches, name, price. */
export default function ProductCard({
  product,
  swatches = false,
  plp = false,
}: {
  product: Product;
  swatches?: boolean;
  /** PLP cards bleed to the screen edge on mobile; text keeps the page gutter. */
  plp?: boolean;
}) {
  const { locale, t, toggleFav, isFav, showToast } = useApp();
  const fa = locale === "fa";
  const fav = isFav(product.id);
  const name = fa ? product.nameFa : product.nameEn;
  const pad = plp ? "px-5 md:px-0" : "";

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleFav(product.id);
    showToast(fav ? t.removedFromFav : t.addedToFav);
  };

  return (
    <article className="group relative">
      <Link href={`/product/${product.id}`} className="block">
        <span className="relative block overflow-hidden bg-[#f2f2f2]">
          <SmartImage
            src={product.image}
            alt={name}
            category={product.category}
            className="aspect-square w-full object-cover"
          />
        </span>
        {swatches && (
          <span className={`mt-4 flex items-center gap-3 md:mt-3.5 ${pad}`}>
            {FINISHES.map((color, i) => (
              <span
                key={color}
                className={`h-[22px] w-[22px] rounded-full ${
                  i === 0 ? "" : "border border-[#e5e5e5]"
                }`}
                style={
                  i === 0
                    ? { background: color, boxShadow: "0 0 0 2px #fff, 0 0 0 3px #ff6458" }
                    : { background: color }
                }
              />
            ))}
          </span>
        )}
        <span
          className={`mt-3 line-clamp-2 block text-[16px] font-bold leading-[20.8px] tracking-[-0.01em] text-[#2e2e2e] group-hover:underline group-hover:underline-offset-4 ${pad}`}
        >
          {name}
        </span>
        <span
          className={`mt-2 block text-[16px] font-normal leading-[20.8px] text-[#ff6458] ${pad}`}
        >
          {formatPrice(product.price, locale)}
        </span>
      </Link>

      <button
        onClick={handleFav}
        aria-label={t.favorites}
        className={`absolute end-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2e2e2e] shadow-sm transition-opacity duration-150 md:opacity-0 md:group-hover:opacity-100 ${
          fav ? "opacity-100" : ""
        }`}
      >
        <Heart size={18} strokeWidth={1.5} className={fav ? "fill-[#ff6458] text-[#ff6458]" : ""} />
      </button>
    </article>
  );
}
