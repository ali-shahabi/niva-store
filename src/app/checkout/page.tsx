"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { formatPrice } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { SmartImage, num } from "@/components/ui";

const textLink =
  "text-[14px] font-normal leading-[18.2px] text-[#626262] underline underline-offset-4 transition hover:text-[#2e2e2e]";

export default function CheckoutPage() {
  const { locale, t, cartDetailed, cartSubtotal, clearCart, addOrder, user } = useApp();
  const fa = locale === "fa";
  const router = useRouter();

  const [form, setForm] = useState({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
    city: "",
    address: "",
    postal: "",
  });
  const [delivery, setDelivery] = useState<"post" | "express" | "courier">("post");
  const [payment, setPayment] = useState<"online" | "cod" | "installment">("online");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placedCode, setPlacedCode] = useState<string | null>(null);
  const [placedTotal, setPlacedTotal] = useState(0);

  const deliveryFee = useMemo(
    () => (delivery === "post" ? 49000 : delivery === "express" ? 89000 : 69000),
    [delivery]
  );

  const total = cartSubtotal + deliveryFee;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 3) errs.name = fa ? "نام کامل را وارد کنید" : "Enter your full name";
    const digits = form.phone.replace(/[^0-9]/g, "");
    if (digits.length < 10) errs.phone = t.invalidPhone;
    if (form.city.trim().length < 2) errs.city = fa ? "شهر را وارد کنید" : "Enter your city";
    if (form.address.trim().length < 10) errs.address = fa ? "آدرس کامل را بنویسید" : "Enter a full address";
    if (form.postal.replace(/[^0-9]/g, "").length < 10)
      errs.postal = fa ? "کد پستی ۱۰ رقمی وارد کنید" : "Enter a 10-digit postal code";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const code = `NV-${Math.floor(100000 + Math.random() * 900000)}`;
    addOrder({
      code,
      date: fa ? new Date().toLocaleDateString("fa-IR") : new Date().toLocaleDateString("en-US"),
      items: cartDetailed.map((i) => ({ productId: i.product.id, qty: i.qty })),
      total,
      name: form.name,
      city: form.city,
    });
    setPlacedCode(code);
    setPlacedTotal(total);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placedCode) {
    return (
      <div className="bg-[#f2f2f2]">
        <div className="mx-auto max-w-[760px] px-5 py-16 md:py-24">
          <h1 className="text-[32px] font-normal leading-[40px] text-[#2e2e2e]">{t.orderSuccess}</h1>
          <p className="mt-3 text-[16px] font-normal leading-[20.8px] text-[#626262]">{t.orderTrackHint}</p>
          <div className="mt-8 bg-white p-5">
            <p className="text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.orderSuccessHint}</p>
            <p className="mt-1 text-[24px] font-bold leading-[30px] tracking-wide text-[#2e2e2e]" dir="ltr">
              {placedCode}
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-[14px] font-normal leading-[18.2px] text-[#626262]">
              <CheckCircle2 size={16} className="text-[#2e2e2e]" />
              {fa ? `مبلغ ${formatPrice(placedTotal, locale)} تومان دریافت شد` : `$${formatPrice(placedTotal, locale)} received`}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/orders"
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#ff6458] px-8 text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
            >
              {t.myOrders}
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-full border-2 border-[#ff6458] px-8 text-[14px] font-normal text-[#ff6458] transition hover:bg-[#ff6458] hover:text-white"
            >
              {t.backHome}
            </Link>
          </div>
        </div>
      </div>
    );
  }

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

  const field = (bad?: string) =>
    `h-10 w-full rounded border bg-white px-3 py-2 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e] outline-none transition placeholder:text-[#a7a7a7] ${
      bad ? "border-[#cc5046]" : "border-[#c2c2c2] focus:border-[#2e2e2e]"
    }`;

  const legend = "mb-1 block text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]";
  const errCls = "mt-1 text-[12px] font-normal leading-[18.2px] text-[#cc5046]";

  const deliveryOptions = [
    { key: "post" as const, title: t.standardPost, sub: fa ? "۲ تا ۴ روز کاری" : "2–4 business days", fee: 49000 },
    { key: "courier" as const, title: t.courier, sub: fa ? "۱ تا ۲ روز کاری" : "1–2 business days", fee: 69000 },
    { key: "express" as const, title: t.express, sub: fa ? "کمتر از ۳ ساعت" : "Under 3 hours", fee: 89000 },
  ];
  const paymentOptions = [
    { key: "online" as const, title: t.payOnline },
    { key: "cod" as const, title: t.payCod },
    { key: "installment" as const, title: fa ? "پرداخت اقساطی" : "Installments" },
  ];

  const radio = (active: boolean) => (
    <span
      aria-hidden
      className={`flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border ${
        active ? "border-[#ff6458]" : "border-[#a7a7a7]"
      }`}
    >
      {active && <span className="h-2 w-2 rounded-full bg-[#ff6458]" />}
    </span>
  );

  const optionRow = "flex w-full items-center gap-3 rounded border px-3 py-3 text-start transition";

  return (
    <div className="bg-[#f2f2f2]">
      <div className="mx-auto max-w-[1330px] px-0 py-2 lg:px-5 lg:py-5">
        <div className="grid items-start gap-2 lg:grid-cols-[minmax(0,1fr)_383px] lg:gap-4">
          <form onSubmit={submit} noValidate className="bg-white p-5">
            <h1 className="text-[24px] font-bold leading-[30px] text-[#2e2e2e]">{t.checkoutTitle}</h1>

            <section className="mt-6 border-t border-[#c2c2c2] pt-4 pb-2">
              <h2 className="text-[20px] font-normal leading-[30px] text-[#2e2e2e]">
                {num(1, locale)}. {t.shippingInfo}
              </h2>
              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <label htmlFor="co-name" className={legend}>
                    {t.fullName}
                  </label>
                  <input
                    id="co-name"
                    value={form.name}
                    onChange={set("name")}
                    className={field(errors.name)}
                    placeholder={fa ? "مثلاً علی رضایی" : "e.g. Ali Rezaei"}
                  />
                  {errors.name && <p className={errCls}>{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="co-phone" className={legend}>
                    {t.phone}
                  </label>
                  <input
                    id="co-phone"
                    value={form.phone}
                    onChange={set("phone")}
                    className={field(errors.phone)}
                    placeholder={t.phonePlaceholder}
                    inputMode="tel"
                    dir={fa ? "auto" : "ltr"}
                  />
                  {errors.phone && <p className={errCls}>{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="co-city" className={legend}>
                    {t.city}
                  </label>
                  <input
                    id="co-city"
                    value={form.city}
                    onChange={set("city")}
                    className={field(errors.city)}
                    placeholder={fa ? "تهران" : "Tehran"}
                  />
                  {errors.city && <p className={errCls}>{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="co-postal" className={legend}>
                    {t.postal}
                  </label>
                  <input
                    id="co-postal"
                    value={form.postal}
                    onChange={set("postal")}
                    className={field(errors.postal)}
                    placeholder="1234567890"
                    inputMode="numeric"
                    dir="ltr"
                  />
                  {errors.postal && <p className={errCls}>{errors.postal}</p>}
                </div>
                <div>
                  <label htmlFor="co-address" className={legend}>
                    {t.address}
                  </label>
                  <input
                    id="co-address"
                    value={form.address}
                    onChange={set("address")}
                    className={field(errors.address)}
                    placeholder={fa ? "خیابان، کوچه، پلاک، واحد…" : "Street, alley, building, unit…"}
                  />
                  {errors.address && <p className={errCls}>{errors.address}</p>}
                </div>
              </div>
            </section>

            <section className="mt-6 border-t border-[#c2c2c2] pt-4 pb-2">
              <h2 className="text-[20px] font-normal leading-[30px] text-[#2e2e2e]">
                {num(2, locale)}. {t.deliveryMethod}
              </h2>
              <div className="mt-4 flex flex-col gap-2">
                {deliveryOptions.map((o) => {
                  const active = delivery === o.key;
                  return (
                    <button
                      key={o.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDelivery(o.key)}
                      className={`${optionRow} ${
                        active ? "border-[#2e2e2e]" : "border-[#c2c2c2] hover:border-[#a7a7a7]"
                      }`}
                    >
                      {radio(active)}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                          {o.title}
                        </span>
                        <span className="block text-[14px] font-normal leading-[18.2px] text-[#626262]">
                          {o.sub}
                        </span>
                      </span>
                      <span className="shrink-0 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                        {formatPrice(o.fee, locale)}
                        {fa ? " تومان" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="mt-6 border-t border-[#c2c2c2] pt-4 pb-2">
              <h2 className="text-[20px] font-normal leading-[30px] text-[#2e2e2e]">
                {num(3, locale)}. {t.paymentMethod}
              </h2>
              <div className="mt-4 flex flex-col gap-2">
                {paymentOptions.map((o) => {
                  const active = payment === o.key;
                  return (
                    <button
                      key={o.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPayment(o.key)}
                      className={`${optionRow} ${
                        active ? "border-[#2e2e2e]" : "border-[#c2c2c2] hover:border-[#a7a7a7]"
                      }`}
                    >
                      {radio(active)}
                      <span className="text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">{o.title}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="mt-6 border-t border-[#c2c2c2] pt-6">
              <button
                type="submit"
                className="mx-auto flex h-11 w-full max-w-[280px] items-center justify-center rounded-full bg-[#ff6458] text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
              >
                {t.placeOrder}
              </button>
              <p className="mt-4 text-center text-[14px] font-normal leading-[18.2px] text-[#626262]">
                {fa
                  ? "با ثبت سفارش، قوانین نیوا و شرایط بازگشت ۳۰ روزه را می‌پذیرید."
                  : "By placing your order you accept Niva's terms and 30-day returns."}
              </p>
              <p className="mt-2 text-center">
                <button type="button" onClick={() => router.push("/cart")} className={textLink}>
                  {fa ? "بازگشت به سبد خرید" : "Back to cart"}
                </button>
              </p>
            </div>
          </form>

          <aside className="bg-white p-5 lg:sticky lg:top-24">
            <h2 className="text-[24px] font-bold leading-[30px] text-[#2e2e2e]">
              {fa ? "خلاصه سفارش" : "Order summary"}
            </h2>
            <ul className="mt-5 flex max-h-[420px] flex-col gap-4 overflow-y-auto border-t border-[#c2c2c2] pt-4">
              {cartDetailed.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3">
                  <SmartImage
                    src={product.image}
                    alt=""
                    category={product.category}
                    className="h-24 w-24 shrink-0 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]">
                      {fa ? product.nameFa : product.nameEn}
                    </p>
                    <p className="mt-0.5 text-[14px] font-normal leading-[18.2px] text-[#626262]">
                      {t.qty} {num(qty, locale)}
                    </p>
                  </div>
                  <p className="shrink-0 text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]">
                    {formatPrice(product.price * qty, locale)}
                  </p>
                </li>
              ))}
            </ul>
            <dl className="mt-5 flex flex-col gap-3 border-t border-[#c2c2c2] pt-4">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.subtotal}</dt>
                <dd className="text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                  {formatPrice(cartSubtotal, locale)}
                  {fa ? " تومان" : ""}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[14px] font-normal leading-[18.2px] text-[#626262]">{t.shipping}</dt>
                <dd className="text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                  {formatPrice(deliveryFee, locale)}
                  {fa ? " تومان" : ""}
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
          </aside>
        </div>
      </div>
    </div>
  );
}
