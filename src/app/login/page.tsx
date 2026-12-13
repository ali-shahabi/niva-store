"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";

const textLink =
  "font-normal text-[#ff6458] underline underline-offset-4 transition hover:text-[#cc5046]";

export default function LoginPage() {
  const { locale, t, login, showToast } = useApp();
  const fa = locale === "fa";
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/[^0-9]/g, "");
    const valid = fa ? /^09\d{9}$/.test(digits) : digits.length >= 10;
    if (!valid) {
      setError(t.invalidPhone);
      return;
    }
    setError("");
    setStep(2);
  };

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(code.trim())) {
      setError(t.invalidCode);
      return;
    }
    login({ name: name.trim() || (fa ? "کاربر نیوا" : "Niva user"), phone });
    showToast(`${t.welcome} ${name.trim() || ""}`);
    router.push("/");
  };

  const field =
    "h-[42px] w-full rounded border border-[#a7a7a7] bg-white px-3 py-2 text-[16px] font-normal leading-[20.8px] text-[#2e2e2e] outline-none transition placeholder:text-[#a7a7a7] focus:border-[#2e2e2e]";
  const label = "mb-1 block text-[14px] font-normal leading-[18.2px] text-[#2e2e2e]";
  const errCls = "mt-1 text-[12px] font-normal leading-[18.2px] text-[#cc5046]";

  return (
    <div className="mx-auto w-full max-w-[760px] px-5 pb-16 pt-10 md:pb-24 md:pt-16">
      <h1 className="text-[32px] font-normal leading-[35.2px] text-[#2e2e2e]">{t.loginTitle}</h1>
      <p className="mt-5 text-[20px] font-normal leading-[30px] text-[#2e2e2e]">
        {step === 1 ? t.loginSub : t.codeHint}
      </p>

      <div className="mt-4 w-full md:max-w-[320px]">
        {step === 1 ? (
          <form onSubmit={sendCode} noValidate className="flex flex-col gap-4">
            <div>
              <label htmlFor="login-phone" className={label}>
                {t.phone}
              </label>
              <input
                id="login-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                inputMode="tel"
                autoFocus
                className={field}
              />
              {error && <p className={errCls}>{error}</p>}
            </div>
            <button
              type="submit"
              className="mt-1 flex h-11 w-full items-center justify-center rounded-full bg-[#ff6458] text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
            >
              {t.sendCode}
            </button>
            <p className="text-[12px] font-normal leading-[18.2px] text-[#626262]">
              {fa
                ? "با ورود، قوانین و حریم خصوصی نیوا را می‌پذیرید."
                : "By signing in you accept Niva's terms and privacy policy."}
            </p>
          </form>
        ) : (
          <form onSubmit={verify} noValidate className="flex flex-col gap-4">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] font-normal leading-[18.2px] text-[#626262]">
              <span dir="ltr">{phone}</span>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setError("");
                }}
                className={`${textLink} text-[14px] leading-[18.2px]`}
              >
                {t.changePhone}
              </button>
            </p>
            <div>
              <label htmlFor="login-code" className={label}>
                {t.codeLabel}
              </label>
              <input
                id="login-code"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
                placeholder="••••"
                dir="ltr"
                inputMode="numeric"
                autoFocus
                className={`${field} text-center tracking-[0.5em]`}
              />
              {error && <p className={errCls}>{error}</p>}
            </div>
            <div>
              <label htmlFor="login-name" className={label}>
                {t.nameLabel}
              </label>
              <input
                id="login-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={fa ? "مثلاً علی" : "e.g. Ali"}
                className={field}
              />
            </div>
            <button
              type="submit"
              className="mt-1 flex h-11 w-full items-center justify-center rounded-full bg-[#ff6458] text-[14px] font-normal text-white transition hover:bg-[#cc5046]"
            >
              {t.verify}
            </button>
            <p className="text-[12px] font-normal leading-[18.2px] text-[#626262]">
              {fa
                ? "با ورود، قوانین و حریم خصوصی نیوا را می‌پذیرید."
                : "By signing in you accept Niva's terms and privacy policy."}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
