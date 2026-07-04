"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import { type AppLocale } from "@/lib/site-data";

type LanguageSwitcherProps = {
  className?: string;
  tone?: "default" | "footer";
};

export function LanguageSwitcher({
  className = "",
  tone = "default",
}: LanguageSwitcherProps) {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const t = useTranslations("language");
  const nextLocale = locale === "ar" ? "en" : "ar";
  const { showLanguageSwitcher } = useSiteSettings();

  if (!showLanguageSwitcher) {
    return null;
  }

  const toneClass =
    tone === "footer"
      ? "border-white/12 bg-white/6 text-white/82 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
      : "border-[var(--color-border)] bg-white/60 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] dark:bg-white/5";

  return (
    <Link
      className={`inline-flex min-w-24 items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition ${toneClass} ${className}`}
      href={pathname}
      locale={nextLocale}
    >
      {t("switch")}
    </Link>
  );
}
