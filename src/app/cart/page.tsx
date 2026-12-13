"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { formatPrice } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { SmartImage, num } from "@/components/ui";

const PROMOS: Record<string, number> = { NIVA10: 0.1, WELCOME15: 0.15 };

const textLink =
  "text-[14px] font-normal leading-[18.2px] text-[#626262] underline underline-offset-4 transition hover:text-[#2e2e2e]";

export default function CartPage() {
  const { locale, t, cartDetailed, cartSubtotal, setQty, removeFromCart, clearCart, showToast } = useApp();
  const fa = locale === "fa";
  const [promo, setPromo] = useState("");
  const [promoPct, setPromoPct] = useState(0);

  const discount = Math.round(cartSubtotal * promoPct);
  const total = cartSubtotal - discount;
  const count = cartDetailed.reduce((s, i) => s + i.qty, 0);

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (PROMOS[code]) {
      setPromoPct(PROMOS[code]);
      showToast(t.promoOk);
    } else {
      setPromoPct(0);
      showToast(t.promoBad);
    }
  };

  if (cartDetailed.length === 0) {
    return (
      <div className="bg-[#f2f2f2]">
        <div className="mx-auto flex w-full max-w-[760px] flex-col items-center px-5 py-16 text-center md:py-24">
          <h1 className="text-[32px] font-normal leading-[40px] text-[#2e2e2e]">{t.cartEmpty}</h1>
          <p className="mt-3 max-w-[420px] text-[16px] font-normal leading-[20.8px] text-[#626262]">
            {t.cartEmptyHint}
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-[#ff6458] px-8 text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
          >
            {t.continueShopping}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f2f2f2]">
      <div className="mx-auto max-w-[1330px] px-0 py-2 lg:px-5 lg:py-5">
        <div className="grid items-start gap-2 lg:grid-cols-[minmax(0,1fr)_383px] lg:gap-4">
          <section className="bg-white p-5">
            <h1 className="text-[24px] font-bold leading-[30px] text-[#2e2e2e]">{t.cartTitle}</h1>
            <p className="mt-1 text-[14px] font-normal leading-[18.2px] text-[#626262]">
              {num(count, locale)} {t.itemsCount}
            </p>

            <ul className="mt-5 border-t border-[#c2c2c2]">
              {cartDetailed.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4 border-b border-[#c2c2c2] py-5">
                  <Link href={`/product/${product.id}`} className="shrink-0">
                    <SmartImage
                      src={product.image}
                      alt=""
                      category={product.category}
                      className="h-24 w-24 object-cover"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="min-w-0">
                      <Link
                        href={`/product/${product.id}`}
                        className="block text-[16px] font-normal leading-[20.8px] text-[#2e2e2e] hover:underline"
                      >
                        {fa ? product.nameFa : product.nameEn}
                      </Link>
                      <p className="mt-1 text-[14px] font-normal leading-[18.2px] text-[#828282]">
                        {fa ? product.brandFa : product.brandEn}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <div className="inline-flex h-10 items-center rounded border border-[#c2c2c2]">
                          <button
                            onClick={() => setQty(product.id, qty - 1)}
                            className="flex h-10 w-8 items-center justify-center text-[#626262] transition hover:text-[#2e2e2e]"
                            aria-label="-"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-7 text-center text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                            {num(qty, locale)}
                          </span>
                          <button
                            onClick={() => setQty(product.id, qty + 1)}
                            className="flex h-10 w-8 items-center justify-center text-[#626262] transition hover:text-[#2e2e2e]"
                            aria-label="+"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button onClick={() => removeFromCart(product.id)} className={textLink}>
                          {t.remove}
                        </button>
                      </div>
                    </div>
                    <p className="shrink-0 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e] sm:text-end">
                      {formatPrice(product.price * qty, locale)}
                      {fa ? <span className="ms-1 text-[14px] leading-[18.2px] text-[#626262]">تومان</span> : ""}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
              <button onClick={clearCart} className={textLink}>
                {fa ? "خالی کردن سبد" : "Clear cart"}
              </button>
              <Link href="/shop" className={textLink}>
                {t.continueShopping}
              </Link>
            </div>
          </section>

          <aside className="bg-white p-5 lg:sticky lg:top-24">
            <h2 className="text-[24px] font-bold leading-[30px] text-[#2e2e2e]">
              {fa ? "خلاصه سفارش" : "Order summary"}
            </h2>

            <div className="mt-5">
              <label
                htmlFor="promo"
                className="mb-1 block text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]"
              >
                {t.promo}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="promo"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder={t.promoPlaceholder}
                  dir="ltr"
                  className="h-10 w-full min-w-0 rounded border border-[#c2c2c2] bg-white px-3 py-2 text-start text-[16px] font-normal leading-[20.8px] text-[#2e2e2e] outline-none transition placeholder:text-[#a7a7a7] focus:border-[#2e2e2e]"
                />
                <button
                  onClick={applyPromo}
                  className="h-10 shrink-0 rounded-full border-2 border-[#ff6458] px-4 text-[14px] font-normal leading-[18.2px] text-[#ff6458] transition hover:bg-[#ff6458] hover:text-white"
                >
                  {t.promoApply}
                </button>
              </div>
              {promoPct > 0 && (
                <p className="mt-2 text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]">
                  {t.promoOk} · {num(promoPct * 100, locale)}٪
                </p>
              )}
            </div>

            <dl className="mt-5 flex flex-col gap-3 border-t border-[#c2c2c2] pt-4">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.subtotal}</dt>
                <dd className="text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                  {formatPrice(cartSubtotal, locale)}
                  {fa ? " تومان" : ""}
                </dd>
              </div>
              {discount > 0 && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.discount}</dt>
                  <dd className="text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                    −{formatPrice(discount, locale)}
                    {fa ? " تومان" : ""}
                  </dd>
                </div>
              )}
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.shipping}</dt>
                <dd className="max-w-[60%] text-end text-[14px] font-normal leading-[18.2px] text-[#626262]">
                  {fa ? "در مرحله پرداخت محاسبه می‌شود" : "Calculated at checkout"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t border-[#c2c2c2] pt-4">
                <dt className="text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">{t.total}</dt>
                <dd className="text-[20px] font-bold leading-[26px] text-[#2e2e2e]">
                  {formatPrice(total, locale)}
                  {fa ? <span className="ms-1 text-[14px] font-normal leading-[18.2px] text-[#626262]">تومان</span> : ""}
                </dd>
              </div>
            </dl>

            <Link
              href="/checkout"
              className="mt-5 flex h-11 w-full items-center justify-center rounded-full bg-[#ff6458] text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
            >
              {t.checkout}
            </Link>
            <p className="mt-3 text-[14px] font-normal leading-[18.2px] text-[#626262]">
              {fa
                ? "با ثبت سفارش، قوانین نیوا و شرایط بازگشت ۳۰ روزه را می‌پذیرید."
                : "Placing an order accepts Niva's terms and 30-day returns."}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
