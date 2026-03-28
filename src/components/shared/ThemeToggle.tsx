"use client";

import { Moon, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

interface ThemeToggleProps {
  tone?: "default" | "inverse";
}

export function ThemeToggle({ tone = "default" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const t = useTranslations("theme");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${
          tone === "inverse" ? "border-white/14 bg-white/8" : "border-[var(--color-border)]"
        }`}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      aria-label={isDark ? t("light") : t("dark")}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${
        tone === "inverse"
          ? "border-white/14 bg-white/10 text-white hover:border-white/28 hover:bg-white/14 hover:text-white"
          : "border-[var(--color-border)] bg-white/60 text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] dark:bg-white/5 dark:text-[var(--color-text-dark)]"
      }`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      type="button"
    >
      {isDark ? <SunMedium size={18} /> : <Moon size={18} />}
    </button>
  );
}
