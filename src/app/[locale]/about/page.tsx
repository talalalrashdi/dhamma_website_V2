import {
  BadgeCheck,
  BookOpenText,
  Compass,
  Eye,
  Feather,
  Handshake,
  Layers3,
  PartyPopper,
  ShieldCheck,
  Sigma,
  type LucideIcon,
} from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { TeamSection } from "@/components/sections/TeamSection";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { getManagedTeamGroups } from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import { getManagedSiteSettings } from "@/lib/site-settings";
import {
  aboutContent,
  culturePillars,
  isLocale,
  localize,
  values,
} from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "About Us | Dhamma" : "من نحن | ضمة",
  );
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteSettings = await getManagedSiteSettings();

  if (!siteSettings.pageVisibility.about) {
    notFound();
  }

  setRequestLocale(locale);
  const managedTeamGroups = await getManagedTeamGroups();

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

  const valueSurfaces = [
    "from-[rgba(234,207,155,0.22)] via-[rgba(255,255,255,0.08)] to-transparent",
    "from-[rgba(194,112,104,0.24)] via-[rgba(255,255,255,0.06)] to-transparent",
    "from-[rgba(69,93,101,0.28)] via-[rgba(255,255,255,0.06)] to-transparent",
    "from-[rgba(234,207,155,0.18)] via-[rgba(194,112,104,0.08)] to-transparent",
    "from-[rgba(255,255,255,0.12)] via-[rgba(234,207,155,0.08)] to-transparent",
  ] as const;

  const valueIcons: LucideIcon[] = [Sigma, Feather, ShieldCheck, Layers3, Eye];

  const cultureLead =
    locale === "ar"
      ? "بيئة عمل تبني الثقة، وتمنح كل فرد مساحته ليجود أثره."
      : "Our relationships are built on kindness, mutual respect, and genuine care. We cultivate an environment where differences are valued, diverse perspectives are welcomed, and thoughtful dialogue strengthens our work";

  const cultureIntro =
    locale === "ar"
      ? "لا ننظر إلى الثقافة بوصفها شعارات داخلية، بل باعتبارها سلوكًا يوميًا يظهر في طريقة الحوار، وتقسيم الأدوار، ومراجعة العمل، والاحتفاء بنتائجه."
      : "We do not treat culture as internal slogans, but as daily behaviour reflected in dialogue, roles, review, and celebration.";

  const cultureSurfaces = [
    "from-[rgba(234,207,155,0.18)] via-white to-[rgba(255,255,255,0.88)]",
    "from-[rgba(30,70,79,0.08)] via-white to-[rgba(234,207,155,0.16)]",
    "from-[rgba(194,112,104,0.1)] via-white to-[rgba(255,255,255,0.9)]",
    "from-[rgba(69,93,101,0.08)] via-white to-[rgba(255,255,255,0.92)]",
    "from-[rgba(234,207,155,0.12)] via-white to-[rgba(194,112,104,0.08)]",
    "from-[rgba(30,70,79,0.08)] via-[rgba(255,255,255,0.94)] to-[rgba(234,207,155,0.16)]",
  ] as const;

  const cultureIcons: LucideIcon[] = [
    Handshake,
    BadgeCheck,
    Layers3,
    Compass,
    BookOpenText,
    PartyPopper,
  ];

  const cultureNotes = [
    {
      ar: "نحفظ للمساحة المشتركة دفأها، ونبني الحوار على التقدير قبل الاختلاف.",
      en: "Our work is guided by the timeless values and principles of Islam. These values shape how we collaborate, work with clients, and create meaningful projects, all rooted in sincerity, integrity, and purpose. We believe that good intentions and ethical practice are the foundation of lasting impact.",
    },
    {
      ar: "نفتح المجال للمبادرة، ونمنح كل فرد الثقة التي تعزز صوته ومسؤوليته.",
      en: "\"Build your boat, then set sail.\" Empowerment is a cornerstone of our culture. We strive to create a safe environment where people are encouraged to take initiative, embrace challenges, and learn from setbacks. We believe everyone has both the ability and the responsibility to contribute, and that every experience is an opportunity for growth.",
    },
    {
      ar: "كل دور واضح، وكل مهمة تمضي بعمقها المناسب دون تداخل مربك.",
      en: "What is challenging for one person is another's area of expertise. We believe exceptional work comes from specialization. Clear roles, diverse expertise, and thoughtful delegation allow every team member to focus on what they do best, delivering work with confidence, efficiency, and excellence.",
    },
    {
      ar: "نحتكم إلى مرجعية تضبط النبرة والمعيار وتمنح العمل اتساقه الأخلاقي.",
      en: "We surround our workplace with the guidance of faith, follow its path, and reinforce its presence in what we create.",
    },
    {
      ar: "نتعامل مع كل مشروع بوصفه فرصة لتوسيع الخبرة وصقل المنهج.",
      en: "Continuous learning is an essential part of who we are. We actively share knowledge, invest in professional development, and encourage learning through training programs, workshops, courses, and collaborative learning sessions",
    },
    {
      ar: "نحتفي بالإنجاز والجهد والناس الذين جعلوا الأثر ممكنًا.",
      en: "Every achievement deserves recognition, no matter how small. We celebrate milestones, acknowledge individual and team contributions, and foster a workplace where appreciation, encouragement, and shared success are part of everyday life.",
    },
  ] as const;

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { label: locale === "ar" ? "من نحن" : "About Us" },
        ]}
        eyebrow={locale === "ar" ? "من نحن" : "About Us"}
        title={
          locale === "ar"
            ? "تعرَّف علينا"
            : "A creative agency devoted to the written word - nurturing it until it finds its purest form."
        }
      />

      <div className="section py-10 md:py-14">
        <ScrollReveal>
          <div className="rounded-[2rem] bg-[linear-gradient(135deg,#1E464F,#455D65,#C27068)] p-6 text-white md:p-8">
            <p className="eyebrow !text-white/70">
              {locale === "ar" ? "من نحن" : "About Us"}
            </p>
            <p className="mt-5 max-w-5xl text-base leading-8 text-white/82 md:text-lg">
              {localize(aboutContent.introduction, locale)}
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
          <div className="relative overflow-hidden rounded-[2.4rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(247,241,229,0.8))] p-6 shadow-[0_24px_80px_rgba(30,70,79,0.08)] md:p-8 lg:p-10 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.9),rgba(17,24,28,0.82))]">
            <div className="absolute -start-10 top-8 h-40 w-40 rounded-full bg-[var(--color-accent)]/18 blur-3xl" />
            <div className="absolute -end-10 bottom-6 h-44 w-44 rounded-full bg-[var(--color-primary)]/12 blur-3xl" />

            <ScrollReveal className="relative z-10 text-center">
              <div className="mx-auto max-w-3xl">
                <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[var(--color-border)] bg-white/74 px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] shadow-[0_12px_30px_rgba(30,70,79,0.06)] backdrop-blur-sm dark:border-white/10 dark:bg-white/8 dark:text-white">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                    {String(values.length).padStart(2, "0")}
                  </span>
                  <span>{locale === "ar" ? "القيم" : "Our Values"}</span>
                </div>
                <h2 className="display-title mt-5 text-4xl font-black leading-[1.14] text-[var(--color-primary)] md:text-5xl dark:text-[var(--color-surface)]">
                  {locale === "ar"
                    ? "نعمل بمرجعية واضحة، وننجز بحس عالٍ."
                    : "We create from a place of purpose and deliver with uncompromising standards."}
                </h2>
                <div className="mx-auto mt-5 h-px w-28 bg-[linear-gradient(90deg,transparent,var(--color-accent),transparent)]" />
              </div>
            </ScrollReveal>

            <div className="relative z-10 mt-8 grid justify-center gap-4 [grid-template-columns:repeat(auto-fit,minmax(14rem,15.5rem))]">
              {values.map((value, index) => {
                const ValueIcon = valueIcons[index] ?? Sigma;

                return (
                  <ScrollReveal delay={index * 0.06} key={value.title.ar}>
                    <article className="group relative aspect-square overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/88 p-5 shadow-[0_18px_48px_rgba(30,70,79,0.08)] transition duration-500 hover:-translate-y-1 hover:border-[var(--color-primary)]/22 hover:shadow-[0_26px_56px_rgba(30,70,79,0.12)] dark:border-white/10 dark:bg-[rgba(23,34,38,0.78)]">
                      <div
                        className={`absolute inset-0 bg-[linear-gradient(150deg,var(--tw-gradient-stops))] ${valueSurfaces[index] ?? valueSurfaces[0]}`}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02),rgba(11,18,21,0.08))] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0),rgba(0,0,0,0.22))]" />
                      <div className="absolute -end-3 top-3 text-[var(--color-primary)]/10 dark:text-white/6">
                        <ValueIcon className="h-20 w-20 md:h-24 md:w-24" strokeWidth={1.05} />
                      </div>

                      <div className="relative z-10 flex h-full flex-col">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-[0_12px_24px_rgba(30,70,79,0.18)]">
                            <ValueIcon className="h-4.5 w-4.5" strokeWidth={2} />
                          </span>
                        </div>

                        <div className="mt-auto">
                          <h3 className="text-[1.4rem] font-black leading-tight text-[var(--color-primary)] dark:text-[var(--color-surface)] md:text-[1.55rem]">
                            {localize(value.title, locale)}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)] dark:text-white/72">
                            {localize(value.description, locale)}
                          </p>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="relative overflow-hidden rounded-[2.4rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(255,255,255,0.84))] p-6 shadow-[0_24px_80px_rgba(30,70,79,0.08)] md:p-8 lg:p-10 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.92),rgba(17,24,28,0.84))]">
            <div className="absolute -start-8 bottom-4 h-40 w-40 rounded-full bg-[var(--color-accent)]/14 blur-3xl" />
            <div className="absolute -end-8 top-6 h-44 w-44 rounded-full bg-[var(--color-primary)]/10 blur-3xl" />

            <ScrollReveal className="relative z-10 text-center">
              <div className="mx-auto max-w-4xl">
                <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[var(--color-border)] bg-white/74 px-4 py-2.5 text-sm font-semibold text-[var(--color-primary)] shadow-[0_12px_30px_rgba(30,70,79,0.06)] backdrop-blur-sm dark:border-white/10 dark:bg-white/8 dark:text-white">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                    {String(culturePillars.length).padStart(2, "0")}
                  </span>
                  <span>{locale === "ar" ? "ثقافة العمل" : "Our Culture"}</span>
                  <span className="rounded-full border border-[var(--color-primary)]/12 bg-white/72 px-3 py-1 text-[0.72rem] font-bold tracking-[0.12em] text-[var(--color-primary)] dark:border-white/10 dark:bg-white/8 dark:text-[var(--color-accent)]">
                    {locale === "ar" ? "السلوك يسبق الشعار" : "Faith & Values"}
                  </span>
                </div>
                <h2 className="display-title mt-5 text-4xl font-black leading-[1.14] text-[var(--color-primary)] md:text-5xl dark:text-[var(--color-surface)]">
                  {cultureLead}
                </h2>
                <p className="muted mx-auto mt-5 max-w-3xl text-sm leading-8 md:text-base">
                  {cultureIntro}
                </p>
                <div className="mx-auto mt-5 h-px w-28 bg-[linear-gradient(90deg,transparent,var(--color-accent),transparent)]" />
              </div>
            </ScrollReveal>

            <div className="relative z-10 mt-8 grid justify-center gap-4 [grid-template-columns:repeat(auto-fit,minmax(14rem,15.5rem))]">
              {culturePillars.map((pillar, index) => {
                const CultureIcon = cultureIcons[index] ?? Layers3;

                return (
                  <ScrollReveal delay={index * 0.06} key={pillar.ar}>
                    <article className="group relative aspect-square overflow-hidden rounded-[1.8rem] border border-white/70 bg-white/88 p-5 shadow-[0_18px_48px_rgba(30,70,79,0.08)] transition duration-500 hover:-translate-y-1 hover:border-[var(--color-primary)]/22 hover:shadow-[0_26px_56px_rgba(30,70,79,0.12)] dark:border-white/10 dark:bg-[rgba(23,34,38,0.78)]">
                      <div
                        className={`absolute inset-0 bg-[linear-gradient(150deg,var(--tw-gradient-stops))] ${cultureSurfaces[index] ?? cultureSurfaces[0]}`}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.02),rgba(11,18,21,0.08))] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0),rgba(0,0,0,0.22))]" />
                      <div className="absolute -end-3 top-3 text-[var(--color-primary)]/10 dark:text-white/6">
                        <CultureIcon className="h-20 w-20 md:h-24 md:w-24" strokeWidth={1.05} />
                      </div>

                      <div className="relative z-10 flex h-full flex-col">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-[0_12px_24px_rgba(30,70,79,0.18)]">
                            <CultureIcon className="h-4.5 w-4.5" strokeWidth={2} />
                          </span>
                        </div>

                        <div className="mt-auto">
                          <h3 className="text-[1.4rem] font-black leading-tight text-[var(--color-primary)] dark:text-[var(--color-surface)] md:text-[1.55rem]">
                            {localize(pillar, locale)}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)] dark:text-white/72">
                            {localize(cultureNotes[index], locale)}
                          </p>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      </div>
      <TeamSection groups={managedTeamGroups} locale={locale} />
    </>
  );
}
