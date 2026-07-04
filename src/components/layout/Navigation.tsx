"use client";

import {
  BookOpen,
  Briefcase,
  House,
  PhoneCall,
  Sparkles,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import { Link, usePathname } from "@/i18n/navigation";

const items = [
  { href: "/", key: "home", icon: House },
  { href: "/about", key: "about", icon: Users },
  { href: "/services", key: "services", icon: Sparkles },
  { href: "/works", key: "works", icon: Briefcase },
  { href: "/blog", key: "blog", icon: BookOpen },
  { href: "/contact", key: "contact", icon: PhoneCall },
] as const;

interface NavigationProps {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
  tone?: "default" | "inverse";
}

export function Navigation({
  orientation = "horizontal",
  onNavigate,
  tone = "default",
}: NavigationProps) {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const { pageVisibility } = useSiteSettings();
  const visibleItems = items.filter((item) => {
    if (item.key === "home") {
      return true;
    }

    return pageVisibility[item.key];
  });

  return (
    <nav
      className={
        orientation === "horizontal"
          ? "flex items-center gap-1"
          : "flex flex-col items-stretch gap-1"
      }
    >
      {visibleItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;

        return (
          <Link
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
              isActive
                ? "bg-[var(--color-primary)] !text-white font-bold [&_svg]:text-white"
                : tone === "inverse"
                  ? "font-medium text-white/82 hover:bg-white/10 hover:text-white"
                  : "font-medium text-[var(--color-text)] hover:bg-black/5 dark:text-[var(--color-text-dark)] dark:hover:bg-white/8"
            }`}
            href={item.href}
            key={item.href}
            onClick={onNavigate}
          >
            {isActive ? <Icon size={14} /> : null}
            {t(item.key)}
          </Link>
        );
      })}
    </nav>
  );
}
