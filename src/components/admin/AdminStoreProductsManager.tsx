"use client";

import { ExternalLink, Plus } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { AdminStoreShell } from "@/components/admin/AdminStoreShell";
import { Link } from "@/i18n/navigation";
import {
  type ManagedAdminUser,
  type ManagedContent,
} from "@/lib/cms-types";
import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";
import { type AppLocale, localize } from "@/lib/site-data";

type AdminStoreProductsManagerProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  locale: AppLocale;
};

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

export function AdminStoreProductsManager({
  currentUser,
  initialContent,
  locale,
}: AdminStoreProductsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return initialContent.storeProducts;
    }

    return initialContent.storeProducts.filter((product) =>
      [
        product.id,
        product.sku,
        product.title.ar,
        product.title.en,
        product.description.ar,
        product.description.en,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [initialContent.storeProducts, searchQuery]);

  const publishedProducts = initialContent.storeProducts.filter(
    (product) => product.status === "published",
  ).length;

  return (
    <AdminStoreShell
      activeSection="products"
      content={initialContent}
      currentUser={currentUser}
      description="استعرض جميع منتجات المتجر، أضف منتجًا جديدًا، وافتح كل منتج في صفحة مستقلة لتعديل تفاصيله."
      headerActions={
        <Link
          className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.14)] transition hover:-translate-y-[1px] hover:brightness-105"
          href="/admin/store/products/new"
        >
          <Plus size={15} />
          إضافة منتج
        </Link>
      }
      locale={locale}
      onSearchChange={setSearchQuery}
      searchPlaceholder="ابحث داخل المنتجات"
      searchQuery={searchQuery}
      summaryCards={[
        { label: "إجمالي المنتجات", value: initialContent.storeProducts.length },
        { label: "المنشور", value: publishedProducts },
        { label: "المسودات", value: initialContent.storeProducts.length - publishedProducts },
      ]}
      title="منتجات المتجر"
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => {
          const category = initialContent.storeCategories.find(
            (item) => item.slug === product.category,
          );

          return (
            <Link
              className={`${panelClassName()} group transition hover:-translate-y-1 hover:border-[var(--color-primary)]/20`}
              href={`/admin/store/products/${product.id}`}
              key={product.id}
            >
              <div className="relative h-56 overflow-hidden rounded-[1.6rem] bg-[#eef1f5]">
                {product.image ? (
                  <Image
                    alt={localize(product.title, locale)}
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    fill
                    sizes="(max-width: 1280px) 50vw, 24rem"
                    src={getDisplayImageSrc(product.image)}
                    unoptimized={shouldBypassImageOptimization(product.image)}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,#1E464F_0%,#455D65_46%,#EACF9B_100%)]" />
                )}
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-xl font-black text-[#17181b]">
                    {localize(product.title, locale)}
                  </p>
                  <p className="mt-2 truncate text-sm text-[#8a8f98]">
                    {category ? localize(category.title, locale) : product.category}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    product.status === "published"
                      ? "bg-[var(--color-primary)]/8 text-[var(--color-primary)]"
                      : "bg-[#C27068]/10 text-[#8f5752]"
                  }`}
                >
                  {product.status === "published" ? "منشور" : "مسودة"}
                </span>
              </div>

              <p className="mt-4 line-clamp-2 text-sm leading-7 text-[#8a8f98]">
                {localize(product.description, locale)}
              </p>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-black/5 pt-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                    السعر
                  </p>
                  <p className="mt-1 text-lg font-black text-[#20242c]">
                    {product.price.toFixed(2)} ر.ع.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                  فتح المنتج
                  <ExternalLink size={16} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </AdminStoreShell>
  );
}
