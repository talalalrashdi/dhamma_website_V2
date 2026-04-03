import { Check, Layers3, MessageSquareQuote } from "lucide-react";
import Image from "next/image";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { WorkProjectGallery } from "@/components/works/WorkProjectGallery";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { type AppLocale, localize } from "@/lib/site-data";

type WorkDetailsShowcaseProps = {
  locale: AppLocale;
  serviceLabel?: string;
  work: {
    client: Record<AppLocale, string>;
    coverImage?: string;
    gallery: string[];
    deliverables: Record<AppLocale, string[]>;
    excerpt: Record<AppLocale, string>;
    results: Record<AppLocale, string[]>;
    slug: string;
    summary: Record<AppLocale, string>;
    title: Record<AppLocale, string>;
  };
};

const workVisuals: Record<
  string,
  {
    accent: string;
    heroBackground: string;
    panelBackground: string;
    softBackground: string;
  }
> = {
  "omanuna-voice-system": {
    accent: "#eacf9b",
    heroBackground:
      "radial-gradient(circle at 82% 14%, rgba(255,255,255,0.22), transparent 18%), radial-gradient(circle at 14% 86%, rgba(234,207,155,0.18), transparent 26%), linear-gradient(135deg, #132e34 0%, #1e464f 34%, #47646c 68%, #eacf9b 100%)",
    panelBackground:
      "linear-gradient(145deg, rgba(19,46,52,0.96), rgba(58,87,93,0.92), rgba(234,207,155,0.7))",
    softBackground:
      "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
  },
  "tenders-digital-campaigns": {
    accent: "#f4ddd9",
    heroBackground:
      "radial-gradient(circle at 18% 12%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 84% 76%, rgba(234,207,155,0.18), transparent 28%), linear-gradient(135deg, #4d2e31 0%, #8f5752 34%, #c27068 68%, #eacf9b 100%)",
    panelBackground:
      "linear-gradient(145deg, rgba(77,46,49,0.96), rgba(133,83,78,0.92), rgba(234,207,155,0.66))",
    softBackground:
      "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
  },
  "sra-visual-library": {
    accent: "#f5e8cc",
    heroBackground:
      "radial-gradient(circle at 76% 18%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 20% 78%, rgba(194,112,104,0.16), transparent 24%), linear-gradient(135deg, #10262c 0%, #355058 38%, #6d838a 68%, #d6b68f 100%)",
    panelBackground:
      "linear-gradient(145deg, rgba(16,38,44,0.96), rgba(62,89,94,0.92), rgba(214,182,143,0.72))",
    softBackground:
      "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
  },
  "beah-knowledge-series": {
    accent: "#eef0d7",
    heroBackground:
      "radial-gradient(circle at 18% 14%, rgba(255,255,255,0.16), transparent 18%), radial-gradient(circle at 82% 82%, rgba(234,207,155,0.15), transparent 24%), linear-gradient(135deg, #223a33 0%, #436057 40%, #7f9882 70%, #d8c89e 100%)",
    panelBackground:
      "linear-gradient(145deg, rgba(34,58,51,0.96), rgba(67,96,87,0.92), rgba(216,200,158,0.68))",
    softBackground:
      "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
  },
  "riyada-entrepreneur-stories": {
    accent: "#fde6bf",
    heroBackground:
      "radial-gradient(circle at 74% 16%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 18% 78%, rgba(194,112,104,0.16), transparent 24%), linear-gradient(135deg, #2d2630 0%, #5d475a 36%, #a46d68 68%, #ebcf9b 100%)",
    panelBackground:
      "linear-gradient(145deg, rgba(45,38,48,0.96), rgba(90,68,88,0.92), rgba(235,207,155,0.68))",
    softBackground:
      "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
  },
};

const defaultVisual = {
  accent: "#eacf9b",
  heroBackground:
    "radial-gradient(circle at 72% 14%, rgba(255,255,255,0.18), transparent 18%), linear-gradient(135deg, #17363d 0%, #1e464f 40%, #455d65 72%, #eacf9b 100%)",
  panelBackground:
    "linear-gradient(145deg, rgba(23,54,61,0.96), rgba(69,93,101,0.9), rgba(234,207,155,0.68))",
  softBackground:
    "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
};

export function WorkDetailsShowcase({
  locale,
  serviceLabel,
  work,
}: WorkDetailsShowcaseProps) {
  const visuals = workVisuals[work.slug] ?? defaultVisual;
  const deliverables = localize(work.deliverables, locale);
  const results = localize(work.results, locale);
  const title = localize(work.title, locale);
  const client = localize(work.client, locale);
  const summary = localize(work.summary, locale);
  const excerpt = localize(work.excerpt, locale);
  const hasCoverImage = Boolean(work.coverImage);
  const galleryImages = work.gallery ?? [];

  return (
    <section className="section py-10 md:py-14">
      <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="grid gap-5 self-start lg:sticky lg:top-28">
          <ScrollReveal
            className="relative overflow-hidden rounded-[2rem] border border-[var(--color-border)]/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.72))] p-6 shadow-[0_20px_60px_rgba(30,70,79,0.08)] dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.88),rgba(17,24,28,0.7))] md:p-7"
          >
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{
                backgroundImage: `linear-gradient(90deg,transparent,${visuals.accent},transparent)`,
              }}
            />
            <div className="flex items-start gap-4">
              <div
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] text-[var(--color-primary)]"
                style={{
                  backgroundColor: `${visuals.accent}22`,
                }}
              >
                <MessageSquareQuote size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--color-accent-2)] uppercase">
                  {locale === "ar" ? "نبذة عن المشروع" : "About the project"}
                </p>
                <h3 className="mt-2 text-2xl font-black text-[var(--color-primary)] dark:text-white">
                  {title}
                </h3>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-[var(--color-border)]/70 bg-white/60 p-4 dark:border-white/8 dark:bg-white/5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-text-muted)] uppercase">
                  {locale === "ar" ? "الجهة" : "Client"}
                </p>
                <p className="mt-2 text-sm font-semibold">{client}</p>
              </div>
              {serviceLabel ? (
                <div className="rounded-[1.25rem] border border-[var(--color-border)]/70 bg-white/60 p-4 dark:border-white/8 dark:bg-white/5">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-text-muted)] uppercase">
                    {locale === "ar" ? "المسار" : "Track"}
                  </p>
                  <p className="mt-2 text-sm font-semibold">{serviceLabel}</p>
                </div>
              ) : null}
            </div>

            <p className="mt-6 text-sm leading-8 text-[var(--color-text)] dark:text-white/78">
              {summary}
            </p>

            <div className="mt-6 rounded-[1.5rem] border border-[var(--color-border)]/70 bg-[linear-gradient(180deg,rgba(30,70,79,0.04),rgba(30,70,79,0.02))] p-5 dark:border-white/8 dark:bg-white/[0.04]">
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-text-muted)] uppercase">
                {locale === "ar" ? "جوهر التنفيذ" : "Execution note"}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-text)] dark:text-white/76">
                {excerpt}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal
            className="relative overflow-hidden rounded-[2rem] border border-[var(--color-border)]/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.72))] p-6 shadow-[0_20px_60px_rgba(30,70,79,0.08)] dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.88),rgba(17,24,28,0.7))] md:p-7"
            delay={0.08}
          >
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{
                backgroundImage: `linear-gradient(90deg,transparent,${visuals.accent},transparent)`,
              }}
            />
            <div className="flex items-start gap-4">
              <div
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] text-[var(--color-primary)]"
                style={{
                  backgroundColor: `${visuals.accent}22`,
                }}
              >
                <Layers3 size={18} />
              </div>
              <div>
                <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--color-accent-2)] uppercase">
                  {locale === "ar" ? "المخرجات" : "Deliverables"}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)] dark:text-white/62">
                  {locale === "ar"
                    ? "حزمة التنفيذ الأساسية التي تم تسليمها ضمن هذا المشروع."
                    : "The core output set delivered as part of this project."}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {deliverables.map((item, index) => (
                <div
                  className="flex items-start gap-4 rounded-[1.3rem] border border-[var(--color-border)]/70 bg-white/55 px-4 py-4 dark:border-white/8 dark:bg-white/5"
                  key={item}
                >
                  <span
                    className="inline-flex h-8 min-w-8 items-center justify-center rounded-full text-xs font-black"
                    style={{
                      backgroundColor: `${visuals.accent}22`,
                      color: "var(--color-primary)",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1 text-sm leading-7">{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal
            className="relative overflow-hidden rounded-[2rem] border border-[var(--color-border)]/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.72))] p-6 shadow-[0_20px_60px_rgba(30,70,79,0.08)] dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.88),rgba(17,24,28,0.7))] md:p-7"
            delay={0.14}
          >
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{
                backgroundImage: `linear-gradient(90deg,transparent,${visuals.accent},transparent)`,
              }}
            />
            <div className="flex items-start gap-4">
              <div
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] text-[var(--color-primary)]"
                style={{
                  backgroundColor: `${visuals.accent}22`,
                }}
              >
                <Check size={18} />
              </div>
              <div>
                <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[var(--color-accent-2)] uppercase">
                  {locale === "ar" ? "النتائج" : "Results"}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)] dark:text-white/62">
                  {locale === "ar"
                    ? "أثر العمل بعد التنفيذ، بصياغة مباشرة وسهلة القراءة."
                    : "The impact after execution, presented in a direct and readable form."}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {results.map((item, index) => (
                <div className="flex gap-4" key={item}>
                  <div className="flex w-8 shrink-0 flex-col items-center">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-black"
                      style={{
                        backgroundColor: `${visuals.accent}22`,
                        color: "var(--color-primary)",
                      }}
                    >
                      {index + 1}
                    </span>
                    {index !== results.length - 1 ? (
                      <span className="mt-2 h-full w-px bg-[var(--color-border)]/80 dark:bg-white/10" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 rounded-[1.3rem] border border-[var(--color-border)]/70 bg-white/55 p-4 dark:border-white/8 dark:bg-white/5">
                    <p className="text-sm leading-7">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <ScrollReveal className="relative overflow-hidden rounded-[2.2rem] text-white shadow-[0_28px_90px_rgba(16,38,44,0.18)] md:col-span-2">
            <div
              className="relative min-h-[24rem] overflow-hidden p-6 md:min-h-[31rem] md:p-8"
              style={{ backgroundImage: visuals.heroBackground }}
            >
              {work.coverImage ? (
                <Image
                  alt={title}
                  className="absolute inset-0 h-full w-full object-cover"
                  fill
                  sizes="(max-width: 768px) 100vw, 80rem"
                  src={getDisplayImageSrc(work.coverImage)}
                  unoptimized
                />
              ) : null}
              <div
                className={
                  hasCoverImage
                    ? "absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.12),rgba(7,12,14,0.26),rgba(7,12,14,0.68))]"
                    : "absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.06),rgba(7,12,14,0.18),rgba(7,12,14,0.54))]"
                }
              />
              <div className="absolute end-6 top-6 text-[4.8rem] font-black leading-none text-white/10 md:text-[6rem]">
                01
              </div>
              <div className="absolute start-6 top-6 z-10 flex flex-wrap items-center gap-2">
                {serviceLabel ? (
                  <span className="rounded-full border border-white/16 bg-white/10 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-white/82 uppercase backdrop-blur-sm">
                    {serviceLabel}
                  </span>
                ) : null}
                <span className="rounded-full border border-white/16 bg-white/10 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-white/82 uppercase backdrop-blur-sm">
                  {locale === "ar" ? "مشهد المشروع" : "Project visual"}
                </span>
              </div>

              {!hasCoverImage ? (
                <div className="absolute inset-x-6 top-24 z-10 grid gap-4 md:inset-x-auto md:start-8 md:top-24 md:w-[55%]">
                  <div className="rounded-[1.6rem] border border-white/12 bg-white/10 p-4 backdrop-blur-md">
                    <div className="mb-4 flex gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 w-24 rounded-full bg-white/45" />
                      <div className="h-3 w-full rounded-full bg-white/20" />
                      <div className="h-3 w-[82%] rounded-full bg-white/18" />
                      <div className="h-10 w-full rounded-[1rem] bg-black/12" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-[1.45rem] border border-white/12 bg-black/10 p-4 backdrop-blur-md">
                      <div className="h-16 rounded-[1rem] bg-white/14" />
                      <div className="mt-3 h-3 w-16 rounded-full bg-white/30" />
                      <div className="mt-2 h-3 w-full rounded-full bg-white/16" />
                    </div>
                    <div className="rounded-[1.45rem] border border-white/12 bg-black/10 p-4 backdrop-blur-md">
                      <div className="h-16 rounded-[1rem] bg-white/14" />
                      <div className="mt-3 h-3 w-16 rounded-full bg-white/30" />
                      <div className="mt-2 h-3 w-full rounded-full bg-white/16" />
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="absolute inset-x-6 bottom-6 z-10 rounded-[1.8rem] border border-white/12 bg-black/16 p-5 backdrop-blur-md md:inset-x-8 md:p-6">
                <p className="text-sm font-semibold text-white/72">{client}</p>
                <h2 className="mt-3 text-3xl font-black md:text-[2.6rem]">{title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/82">{excerpt}</p>
              </div>
            </div>
          </ScrollReveal>

          {galleryImages.length > 0 ? (
            <WorkProjectGallery
              images={galleryImages}
              locale={locale}
              title={title}
            />
          ) : (
            <>
              <ScrollReveal className="relative overflow-hidden rounded-[2rem] text-white shadow-[0_22px_60px_rgba(16,38,44,0.16)]" delay={0.08}>
                <div
                  className="relative min-h-[18rem] overflow-hidden p-5 md:min-h-[20rem]"
                  style={{ backgroundImage: visuals.panelBackground }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.08),rgba(7,12,14,0.18),rgba(7,12,14,0.44))]" />
                  <div className="relative z-10">
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-white/68 uppercase">
                      {locale === "ar" ? "مخرجات رئيسية" : "Core outputs"}
                    </p>
                    <div className="mt-5 space-y-3">
                      {deliverables.slice(0, 4).map((item) => (
                        <div
                          className="rounded-[1.2rem] border border-white/12 bg-white/10 px-4 py-3 text-sm backdrop-blur-sm"
                          key={item}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal className="relative overflow-hidden rounded-[2rem] text-white shadow-[0_22px_60px_rgba(16,38,44,0.16)]" delay={0.12}>
                <div
                  className="relative min-h-[18rem] overflow-hidden p-5 md:min-h-[20rem]"
                  style={{ backgroundImage: visuals.softBackground }}
                >
                  <div
                    className="absolute inset-0 opacity-95"
                    style={{ backgroundImage: visuals.panelBackground }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.08),rgba(7,12,14,0.16),rgba(7,12,14,0.38))]" />
                  <div className="relative z-10">
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-white/68 uppercase">
                      {locale === "ar" ? "أثر المشروع" : "Project impact"}
                    </p>
                    <div className="mt-5 space-y-4">
                      {results.slice(0, 2).map((item) => (
                        <div className="rounded-[1.35rem] border border-white/12 bg-black/10 p-4 backdrop-blur-sm" key={item}>
                          <div className="flex items-start gap-3">
                            <span
                              className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: visuals.accent }}
                            />
                            <p className="text-sm leading-7 text-white/84">{item}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal className="relative overflow-hidden rounded-[2rem] text-white shadow-[0_22px_60px_rgba(16,38,44,0.16)] md:col-span-2" delay={0.18}>
                <div
                  className="relative min-h-[15rem] overflow-hidden p-6 md:min-h-[18rem] md:p-8"
                  style={{ backgroundImage: visuals.panelBackground }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.1),rgba(7,12,14,0.18),rgba(7,12,14,0.4))]" />
                  <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                    <div className="flex items-center gap-3 text-white/72">
                      <MessageSquareQuote size={18} />
                      <p className="text-[0.72rem] font-semibold tracking-[0.18em] uppercase">
                        {locale === "ar" ? "ملمح بصري من المشروع" : "Project note"}
                      </p>
                    </div>

                    <p className="max-w-3xl text-xl leading-9 md:text-2xl md:leading-10">
                      {summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {deliverables.slice(0, 3).map((item) => (
                        <span
                          className="rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/84"
                          key={item}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
