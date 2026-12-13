"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { formatPrice } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { SmartImage, num } from "./ui";

export default function CartDrawer() {
  const { locale, t, cartOpen, setCartOpen, cartDetailed, cartSubtotal, setQty, removeFromCart } = useApp();
  const fa = locale === "fa";

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        aria-label="Close"
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
      />
      <aside className="animate-slide-in absolute inset-y-0 end-0 flex w-full max-w-[400px] flex-col bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-3 px-5 pb-4 pt-5">
          <div>
            <h2 className="text-[24px] font-bold leading-[30px] text-[#2e2e2e]">{t.cartTitle}</h2>
            <p className="mt-1 text-[14px] font-normal leading-[18.2px] text-[#626262]">
              {num(cartDetailed.reduce((s, i) => s + i.qty, 0), locale)} {t.itemsCount}
            </p>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="-me-1 flex h-9 w-9 shrink-0 items-center justify-center text-[#626262] transition hover:text-[#2e2e2e]"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {cartDetailed.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-2 pb-16 text-center">
              <p className="text-[20px] font-normal leading-[30px] text-[#2e2e2e]">{t.cartEmpty}</p>
              <p className="mt-2 text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.cartEmptyHint}</p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#ff6458] px-8 text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
              >
                {t.continueShopping}
              </Link>
            </div>
          ) : (
            <ul className="border-t border-[#c2c2c2]">
              {cartDetailed.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3 border-b border-[#c2c2c2] py-4">
                  <Link href={`/product/${product.id}`} onClick={() => setCartOpen(false)} className="shrink-0">
                    <SmartImage
                      src={product.image}
                      alt=""
                      category={product.category}
                      className="h-20 w-20 object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        href={`/product/${product.id}`}
                        onClick={() => setCartOpen(false)}
                        className="line-clamp-2 text-[14px] font-normal leading-[18.2px] text-[#2e2e2e] hover:underline"
                      >
                        {fa ? product.nameFa : product.nameEn}
                      </Link>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        aria-label={t.remove}
                        className="shrink-0 text-[14px] font-normal leading-[18.2px] text-[#626262] underline underline-offset-4 transition hover:text-[#2e2e2e]"
                      >
                        {t.remove}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex h-9 items-center rounded border border-[#c2c2c2]">
                        <button
                          onClick={() => setQty(product.id, qty - 1)}
                          className="flex h-9 w-7 items-center justify-center text-[#626262] transition hover:text-[#2e2e2e]"
                          aria-label="-"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-6 text-center text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]">
                          {num(qty, locale)}
                        </span>
                        <button
                          onClick={() => setQty(product.id, qty + 1)}
                          className="flex h-9 w-7 items-center justify-center text-[#626262] transition hover:text-[#2e2e2e]"
                          aria-label="+"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <p className="shrink-0 text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]">
                        {formatPrice(product.price * qty, locale)}
                        {fa ? " تومان" : ""}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartDetailed.length > 0 && (
          <div className="border-t border-[#c2c2c2] px-5 py-5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">{t.subtotal}</span>
              <span className="text-[20px] font-bold leading-[26px] text-[#2e2e2e]">
                {formatPrice(cartSubtotal, locale)}
                {fa ? <span className="ms-1 text-[14px] font-normal leading-[18.2px] text-[#626262]">تومان</span> : ""}
              </span>
            </div>
            <p className="mt-1 text-[14px] font-normal leading-[18.2px] text-[#626262]">
              {fa ? "هزینه ارسال در مرحله پرداخت محاسبه می‌شود" : "Shipping is calculated at checkout"}
            </p>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-[#ff6458] text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
            >
              {t.checkout}
            </Link>
            <Link
              href="/cart"
              onClick={() => setCartOpen(false)}
              className="mt-2 flex h-11 w-full items-center justify-center rounded-full border-2 border-[#ff6458] text-[14px] font-normal text-[#ff6458] transition hover:bg-[#ff6458] hover:text-white"
            >
              {fa ? "مشاهده سبد خرید" : "View cart"}
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
