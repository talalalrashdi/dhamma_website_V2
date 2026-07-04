import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { WorksCatalog } from "@/components/works/WorksCatalog";
import { PageHero } from "@/components/shared/PageHero";
import { getManagedWorkCategories, getManagedWorks } from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";
import { getManagedSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

interface WorksPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: WorksPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Work" : "الأعمال | ضمة",
  );
}

export default async function WorksPage({ params }: WorksPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteSettings = await getManagedSiteSettings();

  if (!siteSettings.pageVisibility.works) {
    notFound();
  }

  setRequestLocale(locale);
  const managedWorks = await getManagedWorks();
  const managedWorkCategories = await getManagedWorkCategories();

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { label: locale === "ar" ? "الأعمال" : "Works" },
        ]}
        eyebrow={locale === "ar" ? "الأعمال" : "Works"}
        title={
          locale === "ar"
            ? "نماذج مختارة من مشاريعنا."
            : "A selected archive of our projects."
        }
      />

      <WorksCatalog
        locale={locale}
        services={managedWorkCategories}
        workItems={managedWorks}
      />
    </>
  );
}
