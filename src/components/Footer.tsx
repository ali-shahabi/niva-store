"use client";

import { useState } from "react";
import Link from "next/link";
import { AtSign, Globe, MessageCircle, Pin, Play, Send } from "lucide-react";
import { useApp } from "@/lib/app-context";

const SHELL = "px-5 md:px-6 xl:px-10";

export default function Footer() {
  const { locale, t, showToast } = useApp();
  const fa = locale === "fa";
  const [email, setEmail] = useState("");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setEmail("");
    showToast(t.subscribed);
  };

  const columns = [
    {
      title: fa ? "پشتیبانی" : "Help",
      links: [
        { href: "/about#faq", label: fa ? "مرکز پشتیبانی" : "Help Center" },
        { href: "/about#shipping", label: fa ? "ارسال و تحویل" : "Shipping" },
        { href: "/about#returns", label: fa ? "بازگشت کالا" : "Returns" },
        { href: "/about#recalls", label: fa ? "فراخوان محصول" : "Product Recalls" },
        { href: "/about", label: fa ? "مسئولیت اجتماعی" : "Corporate Responsibility" },
        { href: "/about#contact", label: fa ? "تماس با ما" : "Contact Us" },
        { href: "/about#custom", label: fa ? "خدمات طراحی رایگان" : "Free Interior Design Services" },
      ],
    },
    {
      title: fa ? "کاوش" : "Explore",
      links: [
        { href: "/shop", label: fa ? "ایده و الهام" : "Ideas & Inspiration" },
        { href: "/shop", label: fa ? "کارت هدیه" : "Gift Cards" },
        { href: "/about#faq", label: fa ? "خرید اعتباری" : "Financing" },
        { href: "/shop?sort=newest", label: fa ? "تازه‌ترین‌ها" : "New Arrivals" },
        { href: "/shop?sort=popular", label: fa ? "پرفروش‌ترین‌ها" : "Best Sellers" },
        { href: "/about", label: fa ? "درباره نیوا" : "About Us" },
        { href: "/shop", label: fa ? "همه محصولات" : "Shop All" },
      ],
    },
    {
      title: fa ? "حساب من" : "Account",
      links: [
        { href: "/login", label: fa ? "ورود / ثبت‌نام" : "Login / Register" },
        { href: "/favorites", label: fa ? "علاقه‌مندی‌ها" : "My Favourites" },
        { href: "/orders", label: fa ? "سفارش‌های من" : "My Orders" },
        { href: "/cart", label: fa ? "سبد خرید" : "My Cart" },
      ],
    },
    {
      title: fa ? "برای حرفه‌ای‌ها" : "For Professionals",
      links: [
        { href: "/about", label: fa ? "نیوا پرو" : "Niva Pro" },
        { href: "/about#custom", label: fa ? "ساخت سفارشی" : "Custom Builds" },
        { href: "/about", label: fa ? "همکاری با ما" : "Work With Us" },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-[#2e2e2e] text-white">
      <div className={`${SHELL} pb-10 pt-10`}>
        <Link href="/" aria-label="NIVA" className="flex h-9 select-none items-start">
          <span
            className={`inline-block text-[30px] font-normal leading-[30px] text-white ${
              fa ? "tracking-[0.12em]" : "tracking-[0.34em]"
            }`}
          >
            {fa ? "نیـوا" : "NIVA"}
            <span className="text-[#ff6458]">.</span>
          </span>
        </Link>

        <div className="flex h-[70px] items-start gap-5 pt-5">
          {[AtSign, Pin, MessageCircle, Send, Play].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="Social"
              className="flex h-[29px] w-[29px] items-center justify-center rounded-full border border-white text-white transition hover:bg-white/10"
            >
              <Icon size={14} strokeWidth={1.6} />
            </a>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-10 lg:flex-row">
          <div className="order-2 grid max-w-[830px] grid-cols-2 gap-x-2 gap-y-6 md:min-h-[324.5px] md:grid-cols-4 md:gap-x-10 md:gap-y-8 lg:order-none lg:w-[830px] xl:min-h-[306px] min-[1440px]:!min-h-0">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="min-w-0 md:mb-3">
                <h4 className="text-[16px] font-bold leading-[20.8px] tracking-[-0.01em] text-white">
                  {col.title}
                </h4>
                <ul className="mt-4">
                  {col.links.map((link) => (
                    <li key={link.label} className="mb-4">
                      <Link
                        href={link.href}
                        className="block py-1 text-[14px] leading-[18.2px] text-white transition hover:underline hover:underline-offset-4 md:py-0"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="order-1 w-full max-w-[352px] md:min-h-[174px] lg:order-none lg:ms-auto lg:w-[352px]">
            <p className="max-w-[352px] text-[20px] leading-[26px] text-white">
              {fa ? "از محصولات و تخفیف‌های تازه باخبر شوید." : "Get new products and promotions in your inbox."}
            </p>
            <form onSubmit={subscribe} className="mt-6">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={fa ? "ایمیل شما" : "Your email"}
                type="email"
                dir="ltr"
                className={`h-10 w-full rounded border border-[#c2c2c2] bg-white px-3 py-2 text-[16px] text-[#2e2e2e] outline-none placeholder:text-[#a7a7a7] focus:border-[#2e2e2e] ${fa ? "text-right" : ""}`}
              />
              <button
                type="submit"
                className="mt-4 inline-block rounded-full border-2 border-[#ff6458] bg-[#ff6458] px-[15px] py-[11px] text-[16px] font-bold uppercase leading-[16px] tracking-[1.6px] text-white transition hover:bg-[#cc5046]"
              >
                {fa ? "عضویت" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-5 pb-[18px]">
          <div className="flex items-center gap-[10px] text-[16px] leading-[22px] text-white">
            <Globe size={18} strokeWidth={1.5} />
            <span>{fa ? "ایران | فارسی" : "US | CA"}</span>
          </div>
          <div className="mt-[10px] flex flex-wrap items-center text-[14px] leading-[18.2px] text-white">
            {(fa
              ? ["قوانین استفاده", "حریم خصوصی", "کوکی‌ها", "دسترس‌پذیری", "فروشگاه"]
              : ["Terms of Use", "Privacy Policy", "Cookies", "Accessibility", "Shop"]
            ).map((label, i, arr) => (
              <span key={label} className="inline-flex items-center">
                <a href="#" className="underline-offset-2 hover:underline">
                  {label}
                </a>
                {i < arr.length - 1 && <span className="mx-1">-</span>}
              </span>
            ))}
          </div>
          <p className="text-[14px] leading-[18.2px] text-white">
            {fa ? "© ۲۰۲۶ نیوا. تمامی حقوق محفوظ است." : "© 2026 Niva. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
