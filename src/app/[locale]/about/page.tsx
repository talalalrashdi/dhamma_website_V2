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

  const valuesIntro =
    locale === "ar"
      ? "خمس قيم تنظّم طريقتنا في التفكير والكتابة والتنفيذ، وتمنح كل مشروع اتساقه الداخلي."
      : "Five values shape how we think, write, and execute, giving each project its internal coherence.";

  const valueLayouts = [
    "md:col-span-2 md:row-span-2",
    "md:row-span-2",
    "md:row-span-4",
    "md:row-span-2",
    "md:col-span-2 md:row-span-2",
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
      : "A work culture that builds trust and gives each person room to refine their impact.";

  const cultureIntro =
    locale === "ar"
      ? "لا ننظر إلى الثقافة بوصفها شعارات داخلية، بل باعتبارها سلوكًا يوميًا يظهر في طريقة الحوار، وتقسيم الأدوار، ومراجعة العمل، والاحتفاء بنتائجه."
      : "We do not treat culture as internal slogans, but as daily behavior reflected in conversation, ownership, review, and celebration.";

  const cultureLayouts = [
    "sm:col-span-2",
    "sm:row-span-2",
    "",
    "",
    "",
    "sm:col-span-2",
  ] as const;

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
      en: "We keep the shared space warm, grounding dialogue in respect before disagreement.",
    },
    {
      ar: "نفتح المجال للمبادرة، ونمنح كل فرد الثقة التي تعزز صوته ومسؤوليته.",
      en: "We make room for initiative and give each person the trust that strengthens ownership.",
    },
    {
      ar: "كل دور واضح، وكل مهمة تمضي بعمقها المناسب دون تداخل مربك.",
      en: "Each role is clear, and each task moves with the depth it deserves.",
    },
    {
      ar: "نحتكم إلى مرجعية تضبط النبرة والمعيار وتمنح العمل اتساقه الأخلاقي.",
      en: "We work from a grounding reference that keeps tone and standards ethically aligned.",
    },
    {
      ar: "نتعامل مع كل مشروع بوصفه فرصة لتوسيع الخبرة وصقل المنهج.",
      en: "We treat every project as a chance to deepen craft and sharpen method.",
    },
    {
      ar: "نحتفي بالإنجاز والجهد والناس الذين جعلوا الأثر ممكنًا.",
      en: "We celebrate outcomes, effort, and the people who made the impact possible.",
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
          <div className="grid gap-6 xl:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
              <ScrollReveal className="xl:sticky xl:top-28 xl:self-start">
                <p className="eyebrow">{locale === "ar" ? "القيم" : "Values"}</p>
                <h2 className="display-title mt-4 text-4xl font-black md:text-5xl">
                  {locale === "ar"
                    ? "نكتب من مرجعية واضحة، وننجز بحس عالٍ."
                    : "We work from clear principles and a high creative sensibility."}
                </h2>
                <p className="muted mt-5 max-w-md text-sm leading-8 md:text-base">
                  {valuesIntro}
                </p>

                <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[var(--color-border)] bg-white/60 px-4 py-2 text-sm font-semibold text-[var(--color-primary)] shadow-[0_12px_30px_rgba(30,70,79,0.06)] backdrop-blur-sm dark:bg-white/6 dark:text-white">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)]/8 text-[var(--color-primary)] dark:bg-white/10 dark:text-[var(--color-accent)]">
                    {String(values.length).padStart(2, "0")}
                  </span>
                  <span>
                    {locale === "ar" ? "قيم تقود أسلوب العمل" : "Values guiding the way we work"}
                  </span>
                </div>
              </ScrollReveal>

              <div className="grid gap-4 md:auto-rows-[7rem] md:grid-cols-2 md:grid-flow-dense xl:auto-rows-[7.4rem]">
                {values.map((value, index) => (
                  <ScrollReveal
                    className={valueLayouts[index] ?? "md:min-h-[13rem]"}
                    delay={index * 0.07}
                    key={value.title.ar}
                  >
                    {(() => {
                      const ValueIcon = valueIcons[index] ?? Sigma;

                      return (
                    <article className="group relative isolate flex h-full min-h-[12rem] overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.08] p-6 shadow-[0_24px_80px_rgba(7,12,14,0.16)] backdrop-blur-2xl transition duration-500 hover:-translate-y-1 hover:border-white/22 md:p-7">
                      <div
                        className={`absolute inset-0 bg-[linear-gradient(145deg,var(--tw-gradient-stops))] ${valueSurfaces[index] ?? valueSurfaces[0]}`}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.06),rgba(7,12,14,0.1),rgba(7,12,14,0.22))]" />
                      <div className="absolute end-5 top-4 text-white/10">
                        <ValueIcon className="h-18 w-18 md:h-24 md:w-24" strokeWidth={1.1} />
                      </div>
                      <div className="absolute inset-x-6 top-6 flex items-center gap-3 md:inset-x-7">
                        <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(255,255,255,0.42),transparent)]" />
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 bg-white/10 text-white/78 backdrop-blur-sm">
                          <ValueIcon className="h-4.5 w-4.5" strokeWidth={1.9} />
                        </span>
                      </div>

                      <div className="relative z-10 mt-auto max-w-xl">
                        <h3 className="text-[1.85rem] font-black leading-tight text-[var(--color-primary)] md:text-[2.15rem]">
                          {localize(value.title, locale)}
                        </h3>
                        <p className="mt-4 max-w-2xl text-sm leading-8 text-black md:text-base">
                          {localize(value.description, locale)}
                        </p>
                      </div>
                    </article>
                      );
                    })()}
                  </ScrollReveal>
                ))}
              </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="grid gap-5 xl:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)]">
            <ScrollReveal className="relative overflow-hidden rounded-[2.2rem] border border-[var(--color-border)] bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(255,255,255,0.76))] p-6 shadow-[0_22px_70px_rgba(30,70,79,0.08)] md:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(194,112,104,0.1),transparent_24%)]" />
              <div className="absolute inset-y-0 end-0 w-44 bg-[radial-gradient(circle_at_center,rgba(69,93,101,0.12),transparent_74%)] blur-3xl" />

              <div className="relative z-10">
                <p className="eyebrow">{locale === "ar" ? "ثقافة العمل" : "Culture"}</p>
                <h2 className="display-title mt-4 text-4xl font-black md:text-5xl">
                  {cultureLead}
                </h2>
                <p className="muted mt-5 max-w-lg text-sm leading-8 md:text-base">
                  {cultureIntro}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/72 px-4 py-2.5 text-sm font-semibold shadow-[0_10px_24px_rgba(30,70,79,0.05)]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                      {String(culturePillars.length).padStart(2, "0")}
                    </span>
                    <span>{locale === "ar" ? "مرتكزات يومية" : "Daily principles"}</span>
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-white/62 px-4 py-2.5 text-sm font-semibold text-[var(--color-text-muted)]">
                    {locale === "ar" ? "السلوك يسبق الشعار" : "Behavior before slogans"}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <div className="grid gap-4 sm:auto-rows-[11rem] sm:grid-cols-2 sm:grid-flow-dense">
              {culturePillars.map((pillar, index) => {
                const CultureIcon = cultureIcons[index] ?? Layers3;

                return (
                  <ScrollReveal
                    className={cultureLayouts[index] ?? ""}
                    delay={index * 0.06}
                    key={pillar.ar}
                  >
                    <article className="group relative h-full overflow-hidden rounded-[1.9rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_18px_46px_rgba(30,70,79,0.07)] transition duration-500 hover:-translate-y-1 hover:border-[var(--color-primary)]/25 md:p-6">
                      <div
                        className={`absolute inset-0 bg-[linear-gradient(145deg,var(--tw-gradient-stops))] ${cultureSurfaces[index] ?? cultureSurfaces[0]}`}
                      />
                      <div className="absolute end-5 top-4 text-[var(--color-primary)]/8">
                        <CultureIcon className="h-16 w-16 md:h-20 md:w-20" strokeWidth={1.15} />
                      </div>

                      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)]/8 text-[var(--color-primary)]">
                            <CultureIcon className="h-4.5 w-4.5" strokeWidth={1.9} />
                          </span>
                          <span className="text-[0.72rem] font-bold tracking-[0.18em] text-[var(--color-accent-2)]/72 uppercase">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl font-black text-[var(--color-primary)]">
                            {localize(pillar, locale)}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)]">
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
    </>
  );
}
