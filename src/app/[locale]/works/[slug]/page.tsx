import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/PageHero";
import { WorkDetailsShowcase } from "@/components/works/WorkDetailsShowcase";
import {
  getManagedWorkCategories,
  getManagedWorkBySlug,
  getManagedWorks,
} from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import {
  isLocale,
  localize,
} from "@/lib/site-data";
import { getManagedSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

interface WorkDetailsPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const managedWorks = await getManagedWorks();
  return managedWorks.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: WorkDetailsPageProps) {
  const { locale, slug } = await params;
  const work = await getManagedWorkBySlug(slug);

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    work ? localize(work.title, isLocale(locale) ? locale : "ar") : undefined,
  );
}

export default async function WorkDetailsPage({
  params,
}: WorkDetailsPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteSettings = await getManagedSiteSettings();

  if (!siteSettings.pageVisibility.works) {
    notFound();
  }

  const work = await getManagedWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  setRequestLocale(locale);
  const categories = await getManagedWorkCategories();
  const service = categories.find((item) => item.slug === work.category);

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { href: "/works", label: locale === "ar" ? "الأعمال" : "Works" },
          { label: localize(work.title, locale) },
        ]}
        description={localize(work.summary, locale)}
        eyebrow={service ? localize(service.title, locale) : work.category}
        meta={localize(work.client, locale)}
        title={localize(work.title, locale)}
      />

      <WorkDetailsShowcase
        locale={locale}
        serviceLabel={service ? localize(service.title, locale) : undefined}
        work={work}
      />
    </>
  );
}
