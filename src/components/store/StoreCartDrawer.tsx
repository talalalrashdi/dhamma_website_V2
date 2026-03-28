"use client";

import { ShoppingBag, X } from "lucide-react";
import { useLocale } from "next-intl";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { Link } from "@/i18n/navigation";
import { type AppLocale } from "@/lib/site-data";
import { useCartStore } from "@/store/cartStore";

interface StoreCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StoreCartDrawer({ isOpen, onClose }: StoreCartDrawerProps) {
  const locale = useLocale() as AppLocale;
  const { items, removeItem, total } = useCartStore();
  const [mounted, setMounted] = useState(false);

  const currency = new Intl.NumberFormat(locale === "ar" ? "ar-OM" : "en-US", {
    currency: "OMR",
    maximumFractionDigits: 2,
    style: "currency",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const originalOverflow = document.body.style.overflow;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, mounted]);

  const groupedItems = Array.from(
    items.reduce((map, item) => {
      const existing = map.get(item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        map.set(item.id, {
          ...item,
          quantity: 1,
        });
      }

      return map;
    }, new Map<string, { id: string; name: string; price: number; quantity: number }>()),
  ).map(([, item]) => item);

  const copy =
    locale === "ar"
      ? {
          cart: "سلة المشتريات",
          close: "إغلاق السلة",
          empty: "السلة فارغة حاليًا. أضف منتجًا واحدًا على الأقل للمتابعة.",
          purchase: "الشراء",
          remove: "حذف",
          subtotal: "الإجمالي",
        }
      : {
          cart: "Shopping cart",
          close: "Close cart",
          empty: "Your cart is empty. Add at least one product to continue.",
          purchase: "Checkout",
          remove: "Remove",
          subtotal: "Total",
        };

  if (!mounted) {
    return null;
  }

  return createPortal(
    <div
      className={`fixed inset-0 z-[120] transition ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        className={`absolute inset-0 bg-[rgba(7,12,14,0.56)] transition duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <aside
        aria-label={copy.cart}
        className={`absolute inset-y-0 left-0 flex w-full max-w-[26rem] flex-col bg-[linear-gradient(180deg,rgba(11,15,18,0.96)_0%,rgba(11,15,18,0.88)_100%)] p-5 text-white shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl transition duration-300 md:p-6 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-white/52">
              {copy.cart}
            </p>
            <p className="mt-2 text-2xl font-black">
              {groupedItems.length} {locale === "ar" ? "منتج" : "items"}
            </p>
          </div>

          <button
            aria-label={copy.close}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white transition hover:bg-white/14"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 flex-1 overflow-y-auto">
          {groupedItems.length === 0 ? (
            <div className="rounded-[1.6rem] border border-dashed border-white/12 bg-white/6 p-5 text-sm leading-7 text-white/72">
              {copy.empty}
            </div>
          ) : (
            <div className="space-y-3">
              {groupedItems.map((item) => (
                <div
                  className="rounded-[1.5rem] border border-white/10 bg-white/8 p-4"
                  key={item.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-black">{item.name}</p>
                      <p className="mt-2 text-sm text-white/64">
                        {locale === "ar" ? "الكمية" : "Qty"}: {item.quantity}
                      </p>
                      <p className="mt-1 text-sm text-white/84">
                        {currency.format(item.price * item.quantity)}
                      </p>
                    </div>

                    <button
                      className="text-sm font-semibold text-[var(--color-accent)] transition hover:text-white"
                      onClick={() => removeItem(item.id)}
                      type="button"
                    >
                      {copy.remove}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between gap-3 text-sm text-white/64">
            <span>{copy.subtotal}</span>
            <span className="text-2xl font-black text-white">{currency.format(total())}</span>
          </div>

          <Link
            className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition ${
              groupedItems.length > 0
                ? "bg-[linear-gradient(135deg,#EACF9B_0%,#CB897E_54%,#C27068_100%)] text-white shadow-[0_14px_28px_rgba(194,112,104,0.24)] hover:-translate-y-[1px] hover:brightness-105"
                : "pointer-events-none bg-white/10 text-white/46"
            }`}
            href="/store/checkout"
            onClick={onClose}
          >
            <ShoppingBag size={16} />
            {copy.purchase}
          </Link>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
