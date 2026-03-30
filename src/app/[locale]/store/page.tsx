import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/PageHero";
import { StorePanel } from "@/components/store/StorePanel";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  getManagedStoreCategories,
  getManagedStoreProducts,
  getManagedStoreSettings,
} from "@/lib/cms-server";
import { localize } from "@/lib/site-data";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface StorePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: StorePageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Store" : "المتجر | ضمة",
  );
}

export default async function StorePage({ params }: StorePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [categories, products, settings] = await Promise.all([
    getManagedStoreCategories(),
    getManagedStoreProducts(),
    getManagedStoreSettings(),
  ]);

  return (
    <>
      <PageHero
        breadcrumb={[]}
        description={localize(settings.description, locale)}
        eyebrow={locale === "ar" ? "المتجر" : "Store"}
        theme="store"
        title={localize(settings.title, locale)}
      />

      <div className="section py-10 md:py-14">
        <ScrollReveal>
          <StorePanel categories={categories} products={products} />
        </ScrollReveal>
      </div>
    </>
  );
}
