import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { createMetadata } from "@/lib/metadata";
import {
  aboutContent,
  culturePillars,
  isLocale,
  localize,
  values,
} from "@/lib/site-data";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "About Dhamma" : "من نحن | ضمة",
  );
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const manifestoItems = [
    {
      description: localize(aboutContent.vision, locale),
      eyebrow: locale === "ar" ? "الرؤية" : "Vision",
      tone: "vision",
    },
    {
      description: localize(aboutContent.mission, locale),
      eyebrow: locale === "ar" ? "الرسالة" : "Mission",
      tone: "mission",
    },
  ] as const;

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { label: locale === "ar" ? "من نحن" : "About us" },
        ]}
        description={localize(aboutContent.introduction, locale)}
        eyebrow={locale === "ar" ? "من نحن" : "About us"}
        title={
          locale === "ar"
            ? "بيت إبداعي يعتني بالكلمة حتى تستقيم."
            : "A creative house that stays with language until it feels right."
        }
      />

      <div className="section py-10 md:py-14">
        <ScrollReveal>
          <div className="rounded-[2rem] bg-[linear-gradient(135deg,#1E464F,#455D65,#C27068)] p-6 text-white md:p-8">
            <p className="eyebrow !text-white/70">
              {locale === "ar" ? "ميزة الفريق" : "Team profile"}
            </p>
            <p className="mt-6 text-4xl font-black md:text-5xl">
              {locale === "ar" ? "85%" : "85%"}
            </p>
            <p className="mt-3 max-w-sm text-lg leading-8 text-white/82">
              {locale === "ar"
                ? "من فريق العمل من النساء، وهي سمة تنعكس في دقة التنفيذ وحس العناية وعمق المتابعة."
                : "of the team are women, a trait reflected in care, discipline, and attentiveness to detail."}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 space-y-2">
          {manifestoItems.map((item, index) => (
            <ScrollReveal
              className={`about-manifesto-row about-manifesto-row--${item.tone}`}
              delay={index * 0.08}
              key={item.eyebrow}
            >
              <div className="relative z-10 mx-auto max-w-6xl text-center">
                <p className="eyebrow">{item.eyebrow}</p>
                <p className="about-manifesto-copy service-title-gradient mt-5 bg-[linear-gradient(120deg,#17363d_0%,#1E464F_20%,#C27068_52%,#EACF9B_78%,#17363d_100%)] bg-[length:220%_220%] bg-clip-text text-transparent dark:bg-[linear-gradient(120deg,#f7f1e5_0%,#EACF9B_22%,#CB897E_52%,#ffffff_72%,#f7f1e5_100%)]">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <section className="mt-12">
          <ScrollReveal>
            <p className="eyebrow">{locale === "ar" ? "القيم" : "Values"}</p>
            <h2 className="display-title mt-4 text-4xl font-black md:text-5xl">
              {locale === "ar"
                ? "نكتب من مرجعية واضحة، وننجز بحس عالٍ."
                : "We work from clear principles and a high creative sensibility."}
            </h2>
          </ScrollReveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {values.map((value, index) => (
              <ScrollReveal
                className="glass-card rounded-[1.8rem] p-6"
                delay={index * 0.06}
                key={value.title.ar}
              >
                <h3 className="text-xl font-black">{localize(value.title, locale)}</h3>
                <p className="muted mt-3 leading-8">
                  {localize(value.description, locale)}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <ScrollReveal>
            <p className="eyebrow">{locale === "ar" ? "ثقافة العمل" : "Culture"}</p>
            <div className="glass-card mt-6 rounded-[2rem] p-6 md:p-8">
              <div className="flex flex-wrap gap-3">
                {culturePillars.map((pillar) => (
                  <span
                    className="rounded-full border border-[var(--color-border)] px-4 py-3 text-sm font-semibold"
                    key={pillar.ar}
                  >
                    {localize(pillar, locale)}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}
