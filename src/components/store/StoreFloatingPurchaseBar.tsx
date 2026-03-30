"use client";

import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { type ManagedStoreProduct } from "@/lib/cms-types";
import { localize, type AppLocale } from "@/lib/site-data";
import { useCartStore } from "@/store/cartStore";

interface StoreFloatingPurchaseBarProps {
  locale: AppLocale;
  product: ManagedStoreProduct;
}

export function StoreFloatingPurchaseBar({
  locale,
  product,
}: StoreFloatingPurchaseBarProps) {
  const [quantity, setQuantity] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeOneItem = useCartStore((state) => state.removeOneItem);

  const currency = new Intl.NumberFormat(locale === "ar" ? "ar-OM" : "en-US", {
    currency: "OMR",
    maximumFractionDigits: 2,
    style: "currency",
  });
  const cartItemsCount = items.length;
  const cartTotal = items.reduce((sum, item) => sum + item.price, 0);
  const hasCartItems = cartItemsCount > 0;

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > 320);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleBuyNow() {
    if (hasCartItems) {
      router.push("/store/checkout");
      return;
    }

    const query = new URLSearchParams({
      product: product.id,
      quantity: String(quantity),
    });
    router.push(`/store/checkout?${query.toString()}`);
  }

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-50 md:inset-x-8">
      <div
        className={`glass-card pointer-events-auto mx-auto flex flex-col gap-4 rounded-[1.9rem] px-4 py-3 !border-white/10 !bg-[linear-gradient(180deg,rgba(11,15,18,0.62)_0%,rgba(11,15,18,0.42)_100%)] !shadow-[0_20px_50px_rgba(0,0,0,0.22)] text-white backdrop-blur-[14px] transition duration-300 md:max-w-5xl md:flex-row md:items-center md:justify-between md:rounded-full md:px-6 ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        <div className="flex min-w-[9rem] flex-col">
          <p className="text-sm text-white/58">
            {hasCartItems
              ? locale === "ar"
                ? "إجمالي السلة"
                : "Cart total"
              : locale === "ar"
                ? "السعر"
                : "Price"}
          </p>
          <p className="mt-1 text-2xl font-black">
            {currency.format(hasCartItems ? cartTotal : product.price * quantity)}
          </p>
        </div>

        {hasCartItems ? (
          <div className="inline-flex items-center self-start rounded-full border border-white/14 bg-white/10 p-1 md:self-auto">
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/12"
              onClick={() => removeOneItem(product.id)}
              type="button"
            >
              <Minus size={16} />
            </button>
            <div className="inline-flex min-w-20 flex-col items-center justify-center px-3">
              <span className="text-[11px] text-white/58">
                {locale === "ar" ? "عدد المنتجات" : "Items"}
              </span>
              <span className="text-lg font-black">{cartItemsCount}</span>
            </div>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/12"
              onClick={() =>
                addItem({
                  id: product.id,
                  name: localize(product.title, locale),
                  price: product.price,
                })
              }
              type="button"
            >
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <div className="inline-flex items-center self-start rounded-full border border-white/14 bg-white/10 p-1 md:self-auto">
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/12"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              type="button"
            >
              <Minus size={16} />
            </button>
            <span className="inline-flex min-w-16 items-center justify-center px-4 text-lg font-black">
              {quantity}
            </span>
            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/12"
              onClick={() => setQuantity((current) => current + 1)}
              type="button"
            >
              <Plus size={16} />
            </button>
          </div>
        )}

        <button
          className="inline-flex min-w-[11.5rem] cursor-pointer items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#EACF9B_0%,#CB897E_54%,#C27068_100%)] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(194,112,104,0.24)] transition hover:-translate-y-[1px] hover:brightness-105"
          onClick={handleBuyNow}
          type="button"
        >
          <ShoppingBag size={16} />
          {hasCartItems
            ? locale === "ar"
              ? "مواصلة الشراء"
              : "Continue purchase"
            : locale === "ar"
              ? "اشتري الآن"
              : "Buy now"}
        </button>
      </div>
    </div>
  );
}
