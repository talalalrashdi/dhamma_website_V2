"use client";

import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Link, usePathname } from "@/i18n/navigation";
import { useCartStore } from "@/store/cartStore";

import { Navigation } from "./Navigation";
import { ThemeToggle } from "../shared/ThemeToggle";
import { StoreCartDrawer } from "../store/StoreCartDrawer";

export function Header() {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations();
  const cartCount = useCartStore((state) => state.items.length);
  const isStorePage = pathname === "/store" || pathname.startsWith("/store/");
  const storeHeaderSurface =
    "!border-white/10 !bg-[linear-gradient(180deg,rgba(11,15,18,0.62)_0%,rgba(11,15,18,0.42)_100%)] !shadow-[0_20px_50px_rgba(0,0,0,0.22)] text-white backdrop-blur-[14px]";

  useEffect(() => {
    setOpen(false);
    setCartOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30 px-4 pt-4">
        <div className="section">
          <div
            className={`glass-card flex items-center justify-between rounded-full px-4 py-3 md:px-6 ${
              isStorePage ? storeHeaderSurface : ""
            }`}
          >
            <Link className="flex items-center gap-3" href="/">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary)] text-lg font-black text-white">
                ض
              </span>
              <span className="flex flex-col">
                <span className={`text-lg font-black ${isStorePage ? "text-white" : ""}`}>
                  {t("site.name")}
                </span>
                <span className={isStorePage ? "text-xs text-white/58" : "muted text-xs"}>
                  {t("site.tagline")}
                </span>
              </span>
            </Link>

            <div className="hidden items-center gap-4 lg:flex">
              <Navigation tone={isStorePage ? "inverse" : "default"} />
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#EACF9B_0%,#CB897E_54%,#C27068_100%)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(194,112,104,0.24)] transition hover:translate-y-[-1px] hover:brightness-105"
                href="/store"
              >
                {t("nav.store")}
                <ArrowUpRight size={15} />
              </Link>

              {isStorePage ? (
                <button
                  aria-label={t("labels.cart")}
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white transition hover:border-white/28 hover:bg-white/14 hover:text-white"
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
              ) : null}
              <ThemeToggle tone={isStorePage ? "inverse" : "default"} />
            </div>

            <button
              aria-label="Toggle menu"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
                isStorePage
                  ? "border-white/14 bg-white/10 text-white"
                  : "border-[var(--color-border)]"
              }`}
              onClick={() => setOpen((value) => !value)}
              type="button"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {open ? (
            <div
              className={`glass-card mt-3 rounded-[1.75rem] p-4 lg:hidden ${
                isStorePage ? storeHeaderSurface : ""
              }`}
            >
              <Navigation
                onNavigate={() => setOpen(false)}
                orientation="vertical"
                tone={isStorePage ? "inverse" : "default"}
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
                    className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white"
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
                <ThemeToggle tone={isStorePage ? "inverse" : "default"} />
              </div>
              <Link
                className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold ${
                  isStorePage
                    ? "bg-white text-[var(--color-primary)]"
                    : "bg-[var(--color-accent)] text-[var(--color-primary)]"
                }`}
                href="/contact"
              >
                {t("actions.contactUs")}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          ) : null}
        </div>
      </header>

      {isStorePage ? <StoreCartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} /> : null}
    </>
  );
}
