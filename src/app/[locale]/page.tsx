import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { Hero } from "@/components/sections/Hero";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { WorksPreview } from "@/components/sections/WorksPreview";
import {
  getManagedClientLogos,
  getManagedStoreProducts,
  getManagedTestimonials,
  getManagedWorks,
} from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";
import { getManagedSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Dhamma | Creative Writing Agency" : "ضمة | بيت الكتابة الإبداعية",
  );
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [
    managedWorks,
    managedTestimonials,
    managedStoreProducts,
    managedClientLogos,
    siteSettings,
  ] = await Promise.all([
    getManagedWorks(),
    getManagedTestimonials(),
    getManagedStoreProducts(),
    getManagedClientLogos(),
    getManagedSiteSettings(),
  ]);

  return (
    <>
      <Hero clientLogos={managedClientLogos} locale={locale} />
      {siteSettings.pageVisibility.works ? (
        <WorksPreview locale={locale} workItems={managedWorks} />
      ) : null}
      {siteSettings.pageVisibility.services ? (
        <ServicesPreview locale={locale} products={managedStoreProducts} />
      ) : null}
      <Testimonials items={managedTestimonials} locale={locale} />
    </>
  );
}
