import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";
import { getManagedSiteSettings } from "@/lib/site-settings";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ContactPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Contact" : "تواصل معنا | ضمة",
  );
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteSettings = await getManagedSiteSettings();

  if (!siteSettings.pageVisibility.contact) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { label: locale === "ar" ? "تواصل معنا" : "Contact" },
        ]}
        description={
          locale === "ar"
            ? "أرسل لنا نبذة مختصرة عن احتياجك، وسنقترح المسار الأنسب من الكتابة أو التواصل الرقمي أو المحتوى البصري."
            : "Send us a brief note about your need and we will suggest the right mix of writing, digital communication, or visual content."
        }
        eyebrow={locale === "ar" ? "تواصل معنا" : "Contact"}
        title={
          locale === "ar"
            ? "ضمة إليها تضمّك"
            : "Let us hear your project properly."
        }
      />

      <div className="section py-10 md:py-14">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl px-3 md:px-10 lg:px-16">
            <ContactForm />
          </div>
        </ScrollReveal>
      </div>
    </>
  );
}
