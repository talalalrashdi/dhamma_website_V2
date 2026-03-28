import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/PageHero";
import { StorePanel } from "@/components/store/StorePanel";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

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

  return (
    <>
      <PageHero
        breadcrumb={[]}
        description={
          locale === "ar"
            ? "منتجات وباقات قابلة للشراء موزعة على مسارات ضمة، مع تصنيفات واضحة وسلة جاهزة لإتمام الطلب."
            : "Purchasable products and starter packages organized by Dhamma service tracks, with categories and a working cart."
        }
        eyebrow={locale === "ar" ? "المتجر" : "Store"}
        theme="store"
        title={
          locale === "ar"
            ? "منتجات جاهزة تخدم النص والصورة والحضور."
            : "Ready-made products for language, visuals, and presence."
        }
      />

      <div className="section py-10 md:py-14">
        <ScrollReveal>
          <StorePanel />
        </ScrollReveal>
      </div>
    </>
  );
}
