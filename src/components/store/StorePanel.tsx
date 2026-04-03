"use client";

import Image from "next/image";
import { LayoutGrid, Megaphone, Palette, PenTool, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { type ManagedStoreCategory, type ManagedStoreProduct } from "@/lib/cms-types";
import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";
import { localize, type AppLocale } from "@/lib/site-data";
import { useCartStore } from "@/store/cartStore";

interface StorePanelProps {
  categories: ManagedStoreCategory[];
  products: ManagedStoreProduct[];
}

export function StorePanel({ categories: storeCategories, products }: StorePanelProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { addItem } = useCartStore();

  const currency = new Intl.NumberFormat(locale === "ar" ? "ar-OM" : "en-US", {
    currency: "OMR",
    maximumFractionDigits: 2,
    style: "currency",
  });

  const categories = [
    {
      icon: LayoutGrid,
      slug: "all",
      label: locale === "ar" ? "كل المنتجات" : "All products",
    },
    ...storeCategories
      .filter((category) => products.some((product) => product.category === category.slug))
      .map((category) => ({
        icon:
          category.slug === "creative-writing"
            ? PenTool
            : category.slug === "digital-communication"
              ? Megaphone
              : Palette,
        slug: category.slug,
        label: localize(category.title, locale),
      })),
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-black text-[var(--color-primary)] dark:text-white md:text-3xl">
          {locale === "ar" ? "منتجات ضمة" : "Dhamma Products"}
        </h2>

        <div className="mt-4 overflow-x-auto pb-2">
          <div className="inline-flex min-w-max items-center gap-1 rounded-full border border-black/6 bg-white/72 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-white/8">
            {categories.map((category) => (
              <button
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition md:px-3 md:text-xs ${
                  activeCategory === category.slug
                    ? "bg-[var(--color-primary)] text-white"
                    : "text-[var(--color-text)] hover:text-[var(--color-primary)] dark:text-[var(--color-text-dark)]"
                }`}
                key={category.slug}
                onClick={() => setActiveCategory(category.slug)}
                type="button"
              >
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                    activeCategory === category.slug
                      ? "bg-white/14 text-white"
                      : "bg-[var(--color-primary)]/8 text-[var(--color-primary)] dark:bg-white/10 dark:text-white"
                  }`}
                >
                  <category.icon size={11} strokeWidth={2.2} />
                </span>
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid justify-center gap-6 lg:grid-cols-2">
        {filteredProducts.map((product) => {
          const service = storeCategories.find((item) => item.slug === product.category);

          return (
            <article
              className="group relative h-[38rem] w-full cursor-pointer overflow-hidden rounded-[2.35rem] bg-[#e9efec] shadow-[0_22px_60px_rgba(30,70,79,0.08)] transition hover:-translate-y-1 dark:bg-[#20292d]"
              key={product.id}
            >
              <Link
                aria-label={`${localize(product.title, locale)} ${locale === "ar" ? "تفاصيل المنتج" : "product details"}`}
                className="absolute inset-0 z-10 rounded-[2.35rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                href={`/store/${product.id}`}
              />

              {product.image ? (
                <Image
                  alt={localize(product.title, locale)}
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  fill
                  sizes="(max-width: 768px) 100vw, 39.5rem"
                  src={getDisplayImageSrc(product.image)}
                  unoptimized={shouldBypassImageOptimization(product.image)}
                />
              ) : (
                <div className="absolute inset-0 bg-[linear-gradient(135deg,#1E464F_0%,#455D65_46%,#EACF9B_100%)]" />
              )}

              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(255,255,255,0.01)_26%,rgba(11,18,21,0.18)_54%,rgba(11,18,21,0.62)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.05)_18%,rgba(19,28,31,0.2)_42%,rgba(11,18,21,0.84)_100%)]" />

              <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20">
                <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.16)_24%,rgba(255,255,255,0.06)_100%)] p-5 shadow-[0_24px_48px_rgba(9,15,18,0.18)] backdrop-blur-[24px] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.14)_0%,rgba(31,43,48,0.34)_34%,rgba(11,18,21,0.52)_100%)] md:p-6">
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(234,207,155,0)_0%,rgba(234,207,155,0.16)_100%)]" />

                  <div className="flex items-center gap-2">
                    <p className="text-[1.7rem] font-black leading-tight text-white md:text-[2rem]">
                      {localize(product.title, locale)}
                    </p>
                    <span className="inline-flex min-h-8 items-center justify-center rounded-full bg-[#2f7d32] px-3 text-xs font-black text-white shadow-[0_8px_18px_rgba(47,125,50,0.24)]">
                      {currency.format(product.price)}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-white/72 md:text-base">
                    {service ? localize(service.title, locale) : product.category}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 pt-4 text-white/82">
                    <span className="text-sm font-semibold text-white/74 md:text-base">
                      {locale === "ar" ? "متاح للشراء الآن" : "Available now"}
                    </span>
                    <button
                      className="pointer-events-auto relative z-30 inline-flex cursor-pointer select-none items-center justify-center gap-2 rounded-full border border-transparent bg-white/12 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(9,15,18,0.12)] transition duration-300 hover:-translate-y-[2px] hover:border-white/24 hover:bg-[var(--color-primary)] hover:text-white hover:shadow-[0_18px_36px_rgba(30,70,79,0.28)] active:translate-y-0 active:scale-[0.98] [&_svg]:transition [&_svg]:duration-300 hover:[&_svg]:scale-110 md:px-6"
                      data-add-to-cart="true"
                      onClick={(event) => {
                        event.preventDefault();
                        addItem({
                          id: product.id,
                          name: localize(product.title, locale),
                          price: product.price,
                        });
                      }}
                      type="button"
                    >
                      <ShoppingBag size={15} />
                      {t("actions.addToCart")}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
