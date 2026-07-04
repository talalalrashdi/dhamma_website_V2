import { ArrowUpRight } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Link } from "@/i18n/navigation";
import { getManagedWorks } from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import { getManagedSiteSettings } from "@/lib/site-settings";
import {
  getServiceBySlug,
  isLocale,
  localize,
} from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface ServiceDetailsPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return [
    { slug: "creative-writing" },
    { slug: "digital-communication" },
    { slug: "visual-content" },
  ];
}

export async function generateMetadata({ params }: ServiceDetailsPageProps) {
  const { locale, slug } = await params;
  const service = getServiceBySlug(slug);

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    service ? localize(service.title, isLocale(locale) ? locale : "ar") : undefined,
  );
}

export default async function ServiceDetailsPage({
  params,
}: ServiceDetailsPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteSettings = await getManagedSiteSettings();

  if (!siteSettings.pageVisibility.services) {
    notFound();
  }

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  setRequestLocale(locale);
  const managedWorks = await getManagedWorks();

  const relatedWorks = managedWorks.filter((work) => work.category === slug).slice(0, 2);

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { href: "/services", label: locale === "ar" ? "الخدمات" : "Services" },
          { label: localize(service.title, locale) },
        ]}
        description={localize(service.description, locale)}
        eyebrow={locale === "ar" ? "الخدمة" : "Service"}
        meta={localize(service.slogan, locale)}
        title={localize(service.title, locale)}
      />

      <div className="section py-10 md:py-14">
        <div className="grid gap-5 lg:grid-cols-[1fr,0.8fr]">
          <ScrollReveal className="glass-card rounded-[2rem] p-6 md:p-8">
            <p className="eyebrow">
              {locale === "ar" ? "المخرجات" : "Deliverables"}
            </p>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {localize(service.offerings, locale).map((offering) => (
                <div
                  className="rounded-2xl border border-[var(--color-border)] px-4 py-3 text-sm"
                  key={offering}
                >
                  {offering}
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="glass-card rounded-[2rem] p-6 md:p-8" delay={0.1}>
            <p className="eyebrow">{locale === "ar" ? "لماذا ضمة" : "Why Dhamma"}</p>
            <ul className="mt-6 space-y-4 text-sm leading-8">
              <li>
                {locale === "ar"
                  ? "فريق متخصص لكل مسار مع تنسيق داخلي موحد."
                  : "Specialized teams for each practice with unified internal coordination."}
              </li>
              <li>
                {locale === "ar"
                  ? "لغة تحريرية دقيقة تربط الفكرة بالهوية."
                  : "Precise editorial execution that ties the idea back to identity."}
              </li>
              <li>
                {locale === "ar"
                  ? "مخرجات قابلة للتطبيق والتطوير داخل المؤسسة."
                  : "Outputs that teams can actually apply and evolve internally."}
              </li>
            </ul>
            {siteSettings.pageVisibility.contact ? (
              <Link
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-2)]"
                href="/contact"
              >
                {locale === "ar" ? "اطلب عرضًا" : "Request a proposal"}
                <ArrowUpRight size={16} />
              </Link>
            ) : null}
          </ScrollReveal>
        </div>

        {siteSettings.pageVisibility.works ? (
          <section className="mt-12">
            <ScrollReveal>
              <p className="eyebrow">
                {locale === "ar" ? "أعمال مرتبطة" : "Related work"}
              </p>
            </ScrollReveal>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {relatedWorks.map((work, index) => (
                <ScrollReveal
                  className="glass-card rounded-[2rem] p-6"
                  delay={index * 0.08}
                  key={work.slug}
                >
                  <h2 className="text-2xl font-black">{localize(work.title, locale)}</h2>
                  <p className="muted mt-3">{localize(work.client, locale)}</p>
                  <p className="mt-4 leading-8">{localize(work.excerpt, locale)}</p>
                  <Link
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-2)]"
                    href={`/works/${work.slug}`}
                  >
                    {locale === "ar" ? "عرض المشروع" : "View project"}
                    <ArrowUpRight size={16} />
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
