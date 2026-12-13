"use client";

import Link from "next/link";
import { useApp } from "@/lib/app-context";

export default function NotFound() {
  const { t, locale } = useApp();
  const fa = locale === "fa";

  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col items-center px-5 py-16 text-center md:py-24">
      <h1 className="text-[32px] font-normal leading-[40px] text-[#2e2e2e]">
        {fa ? "این صفحه پیدا نشد" : "Page not found"}
      </h1>
      <p className="mt-3 max-w-[420px] text-[16px] font-normal leading-[20.8px] text-[#626262]">
        {fa
          ? "ممکن است آدرس را اشتباه وارد کرده باشید یا محصول حذف شده باشد."
          : "The address may be wrong or the product may have been removed."}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-[#ff6458] px-8 text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
      >
        {t.backHome}
      </Link>
      <Link
        href="/shop"
        className="mt-4 text-[14px] font-normal leading-[18.2px] text-[#626262] underline underline-offset-4 transition hover:text-[#2e2e2e]"
      >
        {t.shop}
      </Link>
    </div>
  );
}
