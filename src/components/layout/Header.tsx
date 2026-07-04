"use client";

import Image from "next/image";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import { Link, usePathname } from "@/i18n/navigation";
import { useCartStore } from "@/store/cartStore";

import { Navigation } from "./Navigation";
import { BrandSymbol } from "../shared/BrandSymbol";
import { ThemeToggle } from "../shared/ThemeToggle";
import { StoreCartDrawer } from "../store/StoreCartDrawer";

const floatingStoreSurface =
  "!border-white/10 !bg-[linear-gradient(180deg,rgba(11,15,18,0.62)_0%,rgba(11,15,18,0.42)_100%)] !shadow-[0_20px_50px_rgba(0,0,0,0.22)] text-white backdrop-blur-[14px]";

const floatingHeaderSurface =
  "relative isolate overflow-hidden border border-[#eadfcd]/90 bg-[linear-gradient(180deg,rgba(255,251,246,0.97)_0%,rgba(255,247,239,0.95)_100%)] text-[var(--color-text)] shadow-[0_20px_56px_rgba(15,23,42,0.18)] backdrop-blur-[26px] dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.9)_0%,rgba(17,24,28,0.82)_100%)] dark:text-[var(--color-text-dark)]";

const fullHeaderSurface =
  "relative isolate overflow-hidden border-b border-white/10 bg-[linear-gradient(180deg,rgba(12,17,22,0.34)_0%,rgba(12,17,22,0.16)_100%)] text-white shadow-[0_18px_46px_rgba(7,12,16,0.12)] backdrop-blur-[26px]";

type HeaderTone = "default" | "inverse";

export function Header() {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const t = useTranslations();
  const { pageVisibility } = useSiteSettings();
  const cartCount = useCartStore((state) => state.items.length);
  const isStorePage = pathname === "/store" || pathname.startsWith("/store/");
  const activeTone: HeaderTone = !isScrolled || isStorePage ? "inverse" : "default";
  const utilityButtonClass =
    activeTone === "inverse"
      ? "border-white/14 bg-white/10 text-white hover:border-white/28 hover:bg-white/14 hover:text-white"
      : "border-[var(--color-border)] bg-white/60 text-[var(--color-primary)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] dark:bg-white/5 dark:text-[var(--color-text-dark)]";
  const mobilePanelSurface =
    activeTone === "inverse" ? floatingStoreSurface : "";

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setCartOpen(false);
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [isScrolled]);

  const storeCta = (
    <Link
      className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#EACF9B_0%,#CB897E_54%,#C27068_100%)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(194,112,104,0.24)] transition hover:translate-y-[-1px] hover:brightness-105"
      href="/store"
    >
      {t("nav.store")}
      <ArrowUpRight size={15} />
    </Link>
  );

  const cartButton = isStorePage ? (
    <button
      aria-label={t("labels.cart")}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition ${utilityButtonClass}`}
      onClick={() => setCartOpen(true)}
      type="button"
    >
      <ShoppingBag size={18} />
      {cartCount > 0 ? (
        <span className="absolute -end-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--color-accent)] px-1.5 py-0.5 text-[11px] font-black leading-none text-[var(--color-primary)]">
          {cartCount}
        </span>
      ) : null}
    </button>
  ) : null;
  const showContactButton = pageVisibility.contact;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[3000] isolate">
        <div
          className={`absolute inset-x-0 top-0 z-[3001] transition-all duration-500 ${
            isScrolled
              ? "pointer-events-none -translate-y-4 opacity-0"
              : "pointer-events-auto translate-y-0 opacity-100"
          }`}
        >
          <div className={fullHeaderSurface}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_22%),radial-gradient(circle_at_top_right,rgba(234,207,155,0.12),transparent_18%),radial-gradient(circle_at_bottom_left,rgba(194,112,104,0.12),transparent_24%)]" />
            <div className="absolute inset-x-0 top-0 h-px bg-white/22" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-black/10" />
            <div className="absolute inset-y-0 start-[12%] w-48 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_72%)] blur-3xl" />
            <div className="absolute inset-y-0 end-[10%] w-56 bg-[radial-gradient(circle_at_center,rgba(234,207,155,0.08),transparent_72%)] blur-3xl" />

            <div className="relative flex min-h-[5.6rem] w-full items-center justify-between gap-4 px-4 md:px-7 lg:px-10">
              <Link className="flex shrink-0 items-center" href="/">
                <Image
                  alt={t("site.name")}
                  className="h-[3.35rem] w-auto object-contain drop-shadow-[0_10px_24px_rgba(255,255,255,0.06)] md:h-[3.7rem]"
                  height={72}
                  priority
                  src="/brand/main-logo.svg"
                  width={206}
                />
              </Link>

              <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
                <Navigation tone="inverse" />
              </div>

              <div className="hidden shrink-0 items-center gap-2 lg:flex">
                {storeCta}
                {cartButton}
                <ThemeToggle tone="inverse" />
              </div>

              <button
                aria-label="Toggle menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white lg:hidden"
                onClick={() => setOpen((value) => !value)}
                type="button"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div
          className={`absolute inset-x-0 top-0 z-[3002] px-4 pt-1.5 transition-all duration-500 ${
            isScrolled
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-4 opacity-0"
          }`}
        >
          <div className="section">
            <div
              className={`flex items-center justify-between rounded-full px-4 py-3 md:px-6 ${
                isStorePage ? floatingStoreSurface : floatingHeaderSurface
              }`}
            >
              {!isStorePage ? (
                <>
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.5),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(234,207,155,0.22),transparent_26%)]" />
                  <div className="absolute inset-x-0 top-0 h-px rounded-full bg-white/70 dark:bg-white/14" />
                </>
              ) : null}
              <Link className="relative z-10 flex items-center gap-3" href="/">
                <BrandSymbol />
                <span className="flex flex-col">
                  <span className={`text-lg font-black ${isStorePage ? "text-white" : ""}`}>
                    {t("site.name")}
                  </span>
                  <span className={isStorePage ? "text-xs text-white/58" : "muted text-xs"}>
                    {t("site.tagline")}
                  </span>
                </span>
              </Link>

              <div className="relative z-10 hidden items-center gap-4 lg:flex">
                <Navigation tone={activeTone} />
              </div>

              <div className="relative z-10 hidden items-center gap-2 lg:flex">
                {storeCta}
                {cartButton}
                <ThemeToggle tone={activeTone} />
              </div>

              <button
                aria-label="Toggle menu"
                className={`relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${utilityButtonClass}`}
                onClick={() => setOpen((value) => !value)}
                type="button"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-x-4 top-24 z-[2990] lg:hidden">
          <div className={`glass-card rounded-[1.75rem] p-4 ${mobilePanelSurface}`}>
            <Navigation
              onNavigate={() => setOpen(false)}
              orientation="vertical"
              tone={activeTone}
            />
            <div className="mt-4 flex items-center gap-2">
              <Link
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#EACF9B_0%,#CB897E_54%,#C27068_100%)] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(194,112,104,0.24)]"
                href="/store"
              >
                {t("nav.store")}
                <ArrowUpRight size={15} />
              </Link>
              {isStorePage ? (
                <button
                  aria-label={t("labels.cart")}
                  className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${utilityButtonClass}`}
                  onClick={() => {
                    setOpen(false);
                    setCartOpen(true);
                  }}
                  type="button"
                >
                  <ShoppingBag size={18} />
                  {cartCount > 0 ? (
                    <span className="absolute -end-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-[var(--color-accent)] px-1.5 py-0.5 text-[11px] font-black leading-none text-[var(--color-primary)]">
                      {cartCount}
                    </span>
                  ) : null}
                </button>
              ) : null}
              <ThemeToggle tone={activeTone} />
            </div>
            {showContactButton ? (
              <Link
                className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold ${
                  activeTone === "inverse"
                    ? "bg-white text-[var(--color-primary)]"
                    : "bg-[var(--color-accent)] text-[var(--color-primary)]"
                }`}
                href="/contact"
              >
                {t("actions.contactUs")}
                <ArrowUpRight size={16} />
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}

      {isStorePage ? <StoreCartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} /> : null}
    </>
  );
}
