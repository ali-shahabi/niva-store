"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Headset, Mail, MapPin, Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { CATEGORIES } from "@/lib/data";
import { useApp } from "@/lib/app-context";
import { CATEGORY_ICONS, SmartImage } from "@/components/ui";

export default function AboutPage() {
  const { locale, t } = useApp();
  const fa = locale === "fa";
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = fa
    ? [
        { q: "هزینه و زمان ارسال چقدر است؟", a: "هزینه ارسال بر اساس مقصد و ابعاد سفارش در مرحله پرداخت محاسبه می‌شود. در تهران پیک سریع کمتر از ۳ ساعت، شهرستان‌ها پست پیشتاز ۲ تا ۴ روز کاری و تیپاکس ۱ تا ۲ روز کاری طول می‌کشد." },
        { q: "شرایط بازگشت کالا چیست؟", a: "اگر کالا سالم و در شرایط اولیه باشد، تا ۳۰ روز می‌توانید آن را برگردانید. وجه پس از تأیید کارشناسان حداکثر ظرف ۴۸ ساعت برگشت داده می‌شود." },
        { q: "کیفیت ساخت و گارانتی چطور است؟", a: "همه محصولات در کارگاه خودمان با چوب خشک‌شده طبیعی و فولاد رنگ پودری ساخته می‌شوند و پرداخت نهایی روغن طبیعی است. سازه و جوشکاری همه محصولات ۵ سال گارانتی کارگاه دارد." },
        { q: "سفارش ساخت اختصاصی چطور است؟", a: "هر محصولی را می‌توانید با ابعاد، نوع چوب (گردو، بلوط یا راش) و رنگ فریم دلخواه سفارش دهید. کافی است با کارگاه تماس بگیرید؛ طرح و پیش‌فاکتور را برایتان می‌فرستیم و بعد از تأیید، ساخت شروع می‌شود." },
      ]
    : [
        { q: "How much is shipping and how long does it take?", a: "Shipping is calculated at checkout based on your address and the size of the order. Tehran express courier is under 3 hours; nationwide standard post takes 2–4 business days and Tipax 1–2." },
        { q: "What is your return policy?", a: "If the item is intact and in original condition, you can return it within 30 days. Refunds are issued within 48 hours of inspection." },
        { q: "How is build quality & warranty?", a: "Everything is built in our workshop from kiln-dried natural wood and powder-coated steel, finished with natural oil. Frames and welds carry a 5-year workshop warranty." },
        { q: "How do custom orders work?", a: "Any product can be ordered in your dimensions, wood species (walnut, oak or beech) and frame color. Contact the workshop — we send a design and quote, and building starts after your approval." },
      ];

  const stats = fa
    ? [
        { v: "۴۰+", l: "مدل دست‌ساز تولیدی" },
        { v: "۵ سال", l: "گارانتی سازه و جوش" },
        { v: "۷–۱۴ روز", l: "زمان ساخت سفارشی" },
      ]
    : [
        { v: "40+", l: "Handmade workshop models" },
        { v: "5 years", l: "Frame & weld warranty" },
        { v: "7–14 days", l: "Custom build time" },
      ];

  const values = [
    { icon: ShieldCheck, faT: "چوب طبیعی اصیل", enT: "Genuine natural wood", faS: "گردو، بلوط و راش خشک‌شده درجه‌یک", enS: "Kiln-dried premium walnut, oak & beech" },
    { icon: Truck, faT: "ساخت سفارشی", enT: "Made to order", faS: "ابعاد و رنگ چوب و فریم دقیقاً برای فضای شما", enS: "Dimensions, wood tone & frame color for your exact space" },
    { icon: RotateCcw, faT: "بازگشت بی‌دردسر", enT: "Easy returns", faS: "۳۰ روز فرصت بازگشت و بازگشت سریع وجه", enS: "30-day window and fast refunds" },
    { icon: Headset, faT: "پشتیبانی کارگاه", enT: "Workshop support", faS: "پاسخ مستقیم از کارگاه، ۷ روز هفته", enS: "Straight answers from the workshop, 7 days a week" },
  ];

  const para = "text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]";
  const h2 = "text-[32px] font-normal leading-[40px] text-[#2e2e2e]";
  const small = "text-[14px] font-normal leading-[18.2px] text-[#626262]";

  return (
    <div>
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="mx-auto max-w-[720px] pt-12 md:pt-10">
          <h1 className="text-[32px] font-normal leading-[32px] text-[#2e2e2e] md:text-[48px] md:leading-[48px]">{t.aboutUs}</h1>
          <p className={`mt-4 md:mt-6 ${para}`}>
            {fa
              ? "نیوا یک کارگاه تولید محصولات چوبی‌فلزی است؛ جایی که نجاری و جوشکاری کنار هم می‌نشینند و از تخته چوب و پروفیل فولادی، مبلمان خانه، میز اداری، خانه پت، ستاپ گیمینگ و چراغ ساخته می‌شود. هر قطعه‌ای که اینجا می‌بینید اول در کارگاه خودمان ساخته شده و بعد برای فروش آمده است."
              : "Niva is a wood & steel production workshop — where carpentry meets welding and raw timber and steel profile become home furniture, office desks, pet houses, gaming setups and lamps. Everything you see here was first built in our own workshop, then listed for sale."}
          </p>
          <p className="mt-5 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
            {fa
              ? "بخش زیادی از کار ما سفارش‌های اختصاصی است: میزی با ابعاد فضای شما، خانه پت برای یک گوشه کوچک، ستاپ گیمینگ به اندازه اتاق. ابعاد، نوع چوب و رنگ فریم را انتخاب می‌کنید و ما در کارگاه می‌سازیم."
              : "Much of our work is made to order: a desk for your exact space, a pet house for a small corner, a gaming setup fitted to the room. You pick the dimensions, wood and frame color — we build it in the workshop."}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        {/* Stats */}
        <section className="mt-12 grid grid-cols-3 gap-4 border-t border-[#c2c2c2] pt-8 md:mt-16">
          {stats.map((s) => (
            <div key={s.l}>
              <p className="text-[24px] font-normal leading-[30px] text-[#2e2e2e] md:text-[32px] md:leading-[40px]">
                {s.v}
              </p>
              <p className={`mt-2 ${small}`}>{s.l}</p>
            </div>
          ))}
        </section>

        {/* Values */}
        <section className="mt-12 grid gap-x-8 gap-y-8 border-t border-[#c2c2c2] pt-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.enT}>
              <v.icon size={22} strokeWidth={1.5} className="text-[#2e2e2e]" />
              <h2 className="mt-4 text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">{fa ? v.faT : v.enT}</h2>
              <p className={`mt-2 ${small}`}>{fa ? v.faS : v.enS}</p>
            </div>
          ))}
        </section>

        {/* Categories */}
        <section className="mt-12 border-t border-[#c2c2c2] pt-8 md:mt-16">
          <h2 className={h2}>{t.shopByCat}</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((c) => {
              const Icon = CATEGORY_ICONS[c.id];
              return (
                <Link key={c.id} href={`/category/${c.id}`} className="group block">
                  <div className="relative aspect-square overflow-hidden bg-[#f2f2f2]">
                    <SmartImage
                      src={c.image}
                      alt=""
                      category={c.id}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="mt-3 flex items-center gap-1.5 text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]">
                    <Icon size={15} className="text-[#626262]" />
                    {fa ? c.fa : c.en}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Shipping, returns, support */}
        <section id="shipping" className="mt-12 border-t border-[#c2c2c2] pt-8 md:mt-16">
          <h2 className={h2}>{t.shippingGuide}</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="flex items-center gap-2 text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">
                <Truck size={18} strokeWidth={1.5} />
                {fa ? "ارسال" : "Shipping"}
              </h3>
              <p className={`mt-2 ${para}`}>
                {fa
                  ? "هزینه ارسال در مرحله پرداخت بر اساس مقصد و ابعاد سفارش محاسبه می‌شود. تهران: پیک سریع (کمتر از ۳ ساعت). شهرستان: تیپاکس ۱ تا ۲ روز، پست پیشتاز ۲ تا ۴ روز کاری."
                  : "Shipping is calculated at checkout based on your address and the size of the order. Tehran: express courier under 3 hours. Nationwide: Tipax 1–2 days, standard post 2–4 business days."}
              </p>
            </div>
            <div id="returns">
              <h3 className="flex items-center gap-2 text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">
                <RotateCcw size={18} strokeWidth={1.5} />
                {fa ? "بازگشت و تعویض" : "Returns & exchanges"}
              </h3>
              <p className={`mt-2 ${para}`}>
                {fa
                  ? "تا ۳۰ روز پس از تحویل، با حفظ شرایط کالا، درخواست بازگشت ثبت کنید. پیک نیوا کالا را از شما تحویل می‌گیرد و وجه حداکثر ظرف ۴۸ ساعت برمی‌گردد."
                  : "Request a return within 30 days of delivery, with the item in its original condition. Niva courier picks it up and refunds land within 48 hours."}
              </p>
            </div>
            <div>
              <h3 className="flex items-center gap-2 text-[16px] font-bold leading-[20.8px] text-[#2e2e2e]">
                <Headset size={18} strokeWidth={1.5} />
                {fa ? "پشتیبانی" : "Support"}
              </h3>
              <p className={`mt-2 ${para}`}>
                {fa
                  ? "پشتیبانی کارگاه ۷ روز هفته پاسخگوی شماست؛ برای انتخاب ابعاد، نوع چوب یا پیگیری سفارش کافی است تماس بگیرید."
                  : "The workshop is here 7 days a week — call us for help choosing dimensions or wood, or to follow up on an order."}
              </p>
            </div>
          </div>
        </section>

        {/* Custom order */}
        <section id="custom" className="mt-12 grid items-center gap-8 border-t border-[#c2c2c2] pt-8 md:mt-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className={h2}>
              {fa ? "چیز خاصی در ذهن دارید؟ برایتان می‌سازیم" : "Something specific in mind? We'll build it"}
            </h2>
            <p className={`mt-4 ${para}`}>
              {fa
                ? "بخش زیادی از کار کارگاه ما سفارش‌های اختصاصی است: میز با ابعاد عجیب، خانه پت برای فضای کوچک، ستاپ گیمینگ به اندازه اتاقتان. فقط کافی است ایده یا حتی یک عکس بفرستید."
                : "Much of our workshop work is custom: odd-size desks, pet houses for small spaces, gaming setups fitted to your room. Just send an idea — even a photo."}
            </p>
            <ol className="mt-6 flex flex-col gap-3">
              {[
                fa ? "تماس و مشاوره؛ انتخاب چوب و ابعاد" : "Get in touch; pick wood and dimensions",
                fa ? "طرح دوبعدی و پیش‌فاکتور شفاف قبل از ساخت" : "2D design and a transparent quote before building",
                fa ? "ساخت ۷ تا ۱۴ روز کاری با ارسال عکس پیشرفت کار" : "Built in 7–14 workdays, with progress photos",
                fa ? "تحویل درب منزل با راهنمای نصب و گارانتی ۵ ساله" : "Doorstep delivery, assembly guide and 5-year warranty",
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f2f2f2] text-[12px] font-normal text-[#2e2e2e]">
                    {fa ? new Intl.NumberFormat("fa-IR").format(i + 1) : i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="tel:+982191009100"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#ff6458] px-8 text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
              >
                <Phone size={16} />
                {t.phoneNum}
              </a>
              <Link
                href="/shop"
                className="inline-flex h-11 items-center justify-center rounded-full border-2 border-[#ff6458] px-8 text-[14px] font-normal text-[#ff6458] transition hover:bg-[#ff6458] hover:text-white"
              >
                {t.shop}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-[#f2f2f2] lg:aspect-[3/2]">
            <SmartImage
              src="/products/1601058268499-e52658b8bb88.jpg"
              alt=""
              category="home"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-12 border-t border-[#c2c2c2] pt-8 md:mt-16">
          <h2 className={h2}>{t.faq}</h2>
          <div className="mt-6 border-t border-[#c2c2c2]">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="border-b border-[#c2c2c2]">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-start text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]"
                    aria-expanded={open}
                  >
                    {f.q}
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#626262] transition ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open && <p className={`animate-fade-up pb-5 ${small}`}>{f.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-12 border-t border-[#c2c2c2] pt-8 pb-16 md:mt-16 md:pb-24">
          <h2 className={h2}>{t.contactUs}</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div>
              <p className={small}>{fa ? "تلفن پشتیبانی" : "Support phone"}</p>
              <p className="mt-1 flex items-center gap-2 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                <Phone size={16} strokeWidth={1.5} className="text-[#626262]" />
                {t.phoneNum}
              </p>
              <p className={`mt-1 ${small}`}>{t.support247}</p>
            </div>
            <div>
              <p className={small}>{fa ? "ایمیل" : "Email"}</p>
              <p className="mt-1 flex items-center gap-2 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                <Mail size={16} strokeWidth={1.5} className="text-[#626262]" />
                <span dir="ltr">{t.email}</span>
              </p>
            </div>
            <div>
              <p className={small}>{fa ? "آدرس کارگاه" : "Workshop address"}</p>
              <p className="mt-1 flex items-start gap-2 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e]">
                <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#626262]" />
                {t.addressTxt}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
