"use client";

import { useEffect, useState } from "react";
import { Star, StarHalf, PawPrint, Home, Briefcase, Gamepad2, Lightbulb, ImageOff } from "lucide-react";
import { formatPrice, getCategory, type CategoryId, type Product } from "@/lib/data";
import { useApp } from "@/lib/app-context";

export const CATEGORY_ICONS: Record<CategoryId, typeof PawPrint> = {
  pet: PawPrint,
  home: Home,
  office: Briefcase,
  gaming: Gamepad2,
  lighting: Lightbulb,
};

export function SmartImage({
  src,
  alt,
  category,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  category?: CategoryId;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const Icon = category ? CATEGORY_ICONS[category] : ImageOff;
  const color = category ? getCategory(category).color : "#2e2e2e";
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const resolvedSrc = src.startsWith("/") && basePath ? `${basePath}${src}` : src;

  // A new src deserves a fresh attempt; otherwise one aborted lazy request
  // permanently pins the fallback icon across client-side navigations.
  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={{ background: `linear-gradient(135deg, ${color}22, ${color}44)` }}
        aria-label={alt}
        role="img"
      >
        <Icon size={56} style={{ color }} strokeWidth={1.4} />
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolvedSrc}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4;
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating}`}>
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full)
          return <Star key={i} size={size} className="fill-[#ff6458] text-[#ff6458]" />;
        if (i === full && half)
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star size={size} className="absolute inset-0 text-[#ff6458]" />
              <StarHalf size={size} className="absolute inset-0 fill-[#ff6458] text-[#ff6458]" />
            </span>
          );
        return <Star key={i} size={size} className="text-[#ff6458]" />;
      })}
    </span>
  );
}

export function Price({ product }: { product: Product; large?: boolean }) {
  const { locale } = useApp();
  return (
    <span
      className={`block text-[16px] font-normal leading-[20.8px] ${
        product.oldPrice ? "text-[#ff6458]" : "text-[#2e2e2e]"
      }`}
    >
      {formatPrice(product.price, locale)}
    </span>
  );
}

export function DiscountBadge({ product }: { product: Product }) {
  const { locale } = useApp();
  if (!product.oldPrice) return null;
  const pct = Math.round((1 - product.price / product.oldPrice) * 100);
  return (
    <span className="rounded-full bg-[#cc5046] px-2 py-0.5 text-[11px] font-normal text-white shadow">
      {locale === "fa" ? `${new Intl.NumberFormat("fa-IR").format(pct)}٪` : `${pct}%`}
    </span>
  );
}

export function num(v: number, locale: "fa" | "en") {
  return locale === "fa" ? new Intl.NumberFormat("fa-IR").format(v) : v.toLocaleString("en-US");
}
