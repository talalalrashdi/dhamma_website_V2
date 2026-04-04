import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { Hero } from "@/components/sections/Hero";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { TeamSection } from "@/components/sections/TeamSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { WorksPreview } from "@/components/sections/WorksPreview";
import {
  getManagedClientLogos,
  getManagedStoreProducts,
  getManagedTeamGroups,
  getManagedTestimonials,
  getManagedWorks,
} from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Dhamma | Omani creative house" : "ضمة | بيت الكتابة الإبداعية",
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
    managedTeamGroups,
    managedStoreProducts,
    managedClientLogos,
  ] = await Promise.all([
    getManagedWorks(),
    getManagedTestimonials(),
    getManagedTeamGroups(),
    getManagedStoreProducts(),
    getManagedClientLogos(),
  ]);

  return (
    <>
      <Hero clientLogos={managedClientLogos} locale={locale} />
      <WorksPreview locale={locale} workItems={managedWorks} />
      <ServicesPreview locale={locale} products={managedStoreProducts} />
      <Testimonials items={managedTestimonials} locale={locale} />
      <TeamSection groups={managedTeamGroups} locale={locale} />
    </>
  );
}
