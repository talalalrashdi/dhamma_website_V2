import Image from "next/image";
import type { ReactNode } from "react";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { WorkProjectGallery } from "@/components/works/WorkProjectGallery";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { resolveWorkCoverImage } from "@/lib/work-cover-images";
import { type AppLocale, localize } from "@/lib/site-data";

type WorkDetailsShowcaseProps = {
  locale: AppLocale;
  serviceLabel?: string;
  work: {
    category: string;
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
  }
> = {
  "omanuna-voice-system": {
    accent: "#eacf9b",
    heroBackground:
      "radial-gradient(circle at 82% 14%, rgba(255,255,255,0.22), transparent 18%), radial-gradient(circle at 14% 86%, rgba(234,207,155,0.18), transparent 26%), linear-gradient(135deg, #132e34 0%, #1e464f 34%, #47646c 68%, #eacf9b 100%)",
  },
  "tenders-digital-campaigns": {
    accent: "#f4ddd9",
    heroBackground:
      "radial-gradient(circle at 18% 12%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 84% 76%, rgba(234,207,155,0.18), transparent 28%), linear-gradient(135deg, #4d2e31 0%, #8f5752 34%, #c27068 68%, #eacf9b 100%)",
  },
  "sra-visual-library": {
    accent: "#f5e8cc",
    heroBackground:
      "radial-gradient(circle at 76% 18%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 20% 78%, rgba(194,112,104,0.16), transparent 24%), linear-gradient(135deg, #10262c 0%, #355058 38%, #6d838a 68%, #d6b68f 100%)",
  },
  "beah-knowledge-series": {
    accent: "#eef0d7",
    heroBackground:
      "radial-gradient(circle at 18% 14%, rgba(255,255,255,0.16), transparent 18%), radial-gradient(circle at 82% 82%, rgba(234,207,155,0.15), transparent 24%), linear-gradient(135deg, #223a33 0%, #436057 40%, #7f9882 70%, #d8c89e 100%)",
  },
  "riyada-entrepreneur-stories": {
    accent: "#fde6bf",
    heroBackground:
      "radial-gradient(circle at 74% 16%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 18% 78%, rgba(194,112,104,0.16), transparent 24%), linear-gradient(135deg, #2d2630 0%, #5d475a 36%, #a46d68 68%, #ebcf9b 100%)",
  },
};

const defaultVisual = {
  accent: "#eacf9b",
  heroBackground:
    "radial-gradient(circle at 72% 14%, rgba(255,255,255,0.18), transparent 18%), linear-gradient(135deg, #17363d 0%, #1e464f 40%, #455d65 72%, #eacf9b 100%)",
};

type DetailCardProps = {
  children: ReactNode;
  className?: string;
  isArabic?: boolean;
  label: string;
};

function DetailCard({
  children,
  className = "",
  isArabic = false,
  label,
}: DetailCardProps) {
  return (
    <div
      className={`rounded-[1.7rem] border border-[var(--color-border)]/70 bg-white/78 p-5 shadow-[0_18px_44px_rgba(30,70,79,0.06)] dark:border-white/10 dark:bg-white/[0.05] ${className}`.trim()}
    >
      <p
        className={`text-[0.72rem] text-[var(--color-accent-2)] ${
          isArabic
            ? "font-bold tracking-normal"
            : "font-semibold uppercase tracking-[0.18em]"
        }`}
      >
        {label}
      </p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function WorkDetailsShowcase({
  locale,
  serviceLabel,
  work,
}: WorkDetailsShowcaseProps) {
  const visuals = workVisuals[work.slug] ?? defaultVisual;
  const title = localize(work.title, locale);
  const client = localize(work.client, locale);
  const summary = localize(work.summary, locale);
  const deliverables = localize(work.deliverables, locale);
  const coverImage = resolveWorkCoverImage(work.slug, work.coverImage);
  const services = serviceLabel ? [serviceLabel] : [work.category];
  const galleryImages = Array.from(
    new Set(
      (work.gallery.length > 0 ? work.gallery : coverImage ? [coverImage] : []).filter(
        Boolean,
      ),
    ),
  );

  return (
    <section className="section py-10 md:py-14">
      <div className="overflow-hidden rounded-[2.2rem] border border-[var(--color-border)]/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.78))] shadow-[0_28px_90px_rgba(16,38,44,0.1)] dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.92),rgba(17,24,28,0.82))]">
        <ScrollReveal className="relative overflow-hidden">
          <div
            className="relative h-[18rem] overflow-hidden md:h-[26rem]"
            style={{ backgroundImage: visuals.heroBackground }}
          >
            {coverImage ? (
              <Image
                alt={title}
                className="absolute inset-0 h-full w-full object-cover"
                fill
                sizes="(max-width: 768px) 100vw, 80rem"
                src={getDisplayImageSrc(coverImage)}
                unoptimized
              />
            ) : null}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.08),rgba(7,12,14,0.22),rgba(7,12,14,0.6))]" />
            <div className="absolute inset-x-6 bottom-6 z-10 rounded-[1.8rem] border border-white/14 bg-black/18 p-5 text-white backdrop-blur-md md:inset-x-8 md:bottom-8 md:p-6">
              {serviceLabel ? (
                <span
                  className="inline-flex rounded-full border border-white/14 px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-white/80 uppercase"
                  style={{ backgroundColor: `${visuals.accent}22` }}
                >
                  {serviceLabel}
                </span>
              ) : null}
              <h2 className="mt-3 text-3xl font-black md:text-[2.7rem]">{title}</h2>
              <p className="mt-2 text-sm font-semibold text-white/76 md:text-base">{client}</p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 p-6 md:p-8 lg:grid-cols-3">
          <ScrollReveal>
            <DetailCard
              isArabic={locale === "ar"}
              label={locale === "ar" ? "اسم المشروع" : "Project name"}
            >
              <h3 className="text-2xl font-black text-[var(--color-primary)] dark:text-white">
                {title}
              </h3>
            </DetailCard>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <DetailCard
              isArabic={locale === "ar"}
              label={locale === "ar" ? "الجهة" : "Client"}
            >
              <p className="text-lg font-bold text-[var(--color-text)] dark:text-white/88">
                {client}
              </p>
            </DetailCard>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <DetailCard
              isArabic={locale === "ar"}
              label={locale === "ar" ? "الخدمات" : "Services"}
            >
              <div className="flex flex-wrap gap-2.5">
                {services.map((item) => (
                  <span
                    className="rounded-full border border-[var(--color-primary)]/14 bg-[var(--color-primary)]/6 px-3.5 py-2 text-sm font-semibold text-[var(--color-primary)] dark:border-white/10 dark:bg-white/[0.06] dark:text-white/84"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </DetailCard>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-3" delay={0.12}>
            <DetailCard
              className="h-full"
              isArabic={locale === "ar"}
              label={locale === "ar" ? "نبذة عن المشروع" : "Project overview"}
            >
              <p className="text-sm leading-8 text-[var(--color-text)] dark:text-white/80 md:text-[1.02rem]">
                {summary}
              </p>
            </DetailCard>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-3" delay={0.16}>
            <DetailCard
              isArabic={locale === "ar"}
              label={locale === "ar" ? "المخرجات" : "Deliverables"}
            >
              <ul className="space-y-3">
                {deliverables.map((item) => (
                  <li
                    className="rounded-[1.2rem] border border-[var(--color-border)]/70 bg-[var(--color-surface)]/72 px-4 py-3 text-sm leading-7 dark:border-white/10 dark:bg-white/[0.04]"
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </DetailCard>
          </ScrollReveal>

          {galleryImages.length > 0 ? (
            <ScrollReveal className="lg:col-span-3" delay={0.2}>
              <DetailCard
                className="h-full"
                isArabic={locale === "ar"}
                label={locale === "ar" ? "معرض الصور" : "Project gallery"}
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <WorkProjectGallery
                    images={galleryImages}
                    locale={locale}
                    title={title}
                  />
                </div>
              </DetailCard>
            </ScrollReveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
