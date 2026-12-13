"use client";

import Link from "next/link";
import { formatPrice, getProduct } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { SmartImage, num } from "@/components/ui";

export default function OrdersPage() {
  const { locale, t, orders, user } = useApp();
  const fa = locale === "fa";

  if (orders.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center px-5 py-16 text-center md:py-24">
        <h1 className="text-[32px] font-normal leading-[40px] text-[#2e2e2e]">{t.myOrders}</h1>
        <p className="mt-3 max-w-[420px] text-[16px] font-normal leading-[20.8px] text-[#626262]">
          {fa ? "هنوز سفارشی ثبت نکرده‌اید. سفارش‌های شما اینجا نمایش داده می‌شوند." : "No orders yet. Your orders will appear here."}
        </p>
        {!user && (
          <p className="mt-2 text-[14px] font-normal leading-[18.2px] text-[#626262]">
            {fa ? "برای مشاهده سفارش‌های قبلی وارد حساب خود شوید." : "Sign in to see your previous orders."}{" "}
            <Link href="/login" className="text-[#ff6458] underline underline-offset-4 hover:text-[#cc5046]">
              {t.login}
            </Link>
          </p>
        )}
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
    <div className="mx-auto max-w-[960px] px-5 py-8 md:py-10">
      <h1 className="text-[32px] font-normal leading-[40px] text-[#2e2e2e]">{t.myOrders}</h1>

      <div className="mt-6 border-t border-[#c2c2c2]">
        {orders.map((o) => (
          <article key={o.code} className="border-b border-[#c2c2c2] py-5">
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <p className="text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]" dir="ltr">
                {o.code}
              </p>
              <p className="text-[14px] font-normal leading-[18.2px] text-[#626262]">
                {t.orderDate} {o.date}
              </p>
              <p className="text-[14px] font-normal leading-[18.2px] text-[#626262]">{o.city}</p>
              <p className="ms-auto text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.processing}</p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                {o.items.slice(0, 4).map((i) => {
                  const p = getProduct(i.productId);
                  if (!p) return null;
                  return (
                    <SmartImage
                      key={i.productId}
                      src={p.image}
                      alt=""
                      category={p.category}
                      className="h-16 w-16 object-cover"
                    />
                  );
                })}
              </div>
              <p className="text-[14px] font-normal leading-[18.2px] text-[#626262]">
                {num(o.items.reduce((s, i) => s + i.qty, 0), locale)} {t.itemsCount}
              </p>
              <p className="ms-auto text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                {formatPrice(o.total, locale)}
                {fa ? <span className="ms-1 text-[14px] leading-[18.2px] text-[#626262]">تومان</span> : ""}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
