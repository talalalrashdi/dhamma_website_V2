"use client";

import { ArrowLeft, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { useRouter } from "@/i18n/navigation";

type AdminLoginFormProps = {
  locale: "ar" | "en";
};

export function AdminLoginForm({ locale }: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/admin/login", {
        body: JSON.stringify({ email, password }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });

      const payload = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        setErrorMessage(payload?.message ?? "تعذر تسجيل الدخول.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="w-full max-w-md rounded-[2rem] border border-white/14 bg-[linear-gradient(180deg,rgba(11,15,18,0.78)_0%,rgba(11,15,18,0.58)_100%)] p-6 text-white shadow-[0_30px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl md:p-8"
      onSubmit={handleSubmit}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-[0.2em] text-[#EACF9B] uppercase">
            لوحة التحكم
          </p>
          <h1 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
            دخول مدير الموقع
          </h1>
        </div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#EACF9B]">
          <ShieldCheck size={22} />
        </span>
      </div>

      <p className="mt-4 text-sm leading-7 text-white/68">
        مساحة داخلية لإدارة الأعمال، الفريق، التدوينات، والشهادات من مكان واحد.
      </p>

      <div className="mt-8 space-y-4">
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-white/84">
            البريد الإلكتروني
          </span>
          <span className="flex items-center gap-3 rounded-[1.4rem] border border-white/12 bg-white/8 px-4 py-3.5">
            <Mail className="text-white/48" size={18} />
            <input
              autoComplete="email"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/34"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="example@dhamma.om"
              type="email"
              value={email}
            />
          </span>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-white/84">
            الرقم السري
          </span>
          <span className="flex items-center gap-3 rounded-[1.4rem] border border-white/12 bg-white/8 px-4 py-3.5">
            <LockKeyhole className="text-white/48" size={18} />
            <input
              autoComplete="current-password"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/34"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              type="password"
              value={password}
            />
          </span>
        </label>
      </div>

      {errorMessage ? (
        <div className="mt-4 rounded-[1.25rem] border border-[#C27068]/35 bg-[#C27068]/12 px-4 py-3 text-sm text-white">
          {errorMessage}
        </div>
      ) : null}

      <button
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#EACF9B_0%,#CB897E_54%,#C27068_100%)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(194,112,104,0.24)] transition hover:-translate-y-[1px] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "جارٍ التحقق..." : "دخول لوحة التحكم"}
        <ArrowLeft size={16} />
      </button>

      <p className="mt-4 text-center text-xs text-white/46">
        {locale === "en" ? "Admin access is intentionally private." : "هذا الدخول مخصص لمدير الموقع فقط."}
      </p>
    </form>
  );
}
