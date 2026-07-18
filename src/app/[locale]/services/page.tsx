import { ChevronDown, Eye } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Link } from "@/i18n/navigation";
import { createMetadata } from "@/lib/metadata";
import { getManagedSiteSettings } from "@/lib/site-settings";
import {
  isLocale,
  localize,
  serviceCategories,
} from "@/lib/site-data";

const serviceCardVisuals: Record<
  string,
  {
    background: string;
    titleGradient: string;
    badge: {
      border: string;
      background: string;
      color: string;
    };
  }
> = {
  "creative-writing": {
    background:
      "radial-gradient(circle at 88% 12%, rgba(234,207,155,0.24), transparent 18%), radial-gradient(circle at 12% 84%, rgba(69,93,101,0.1), transparent 24%), linear-gradient(135deg, rgba(255,255,255,0.96), rgba(248,243,234,0.98))",
    titleGradient:
      "linear-gradient(120deg, #132f36 0%, #1e464f 30%, #455d65 56%, #6e4d49 80%, #1e464f 100%)",
    badge: {
      border: "rgba(30, 70, 79, 0.18)",
      background: "rgba(30, 70, 79, 0.08)",
      color: "#1e464f",
    },
  },
  "digital-communication": {
    background:
      "radial-gradient(circle at 86% 14%, rgba(194,112,104,0.18), transparent 18%), radial-gradient(circle at 14% 84%, rgba(234,207,155,0.16), transparent 24%), linear-gradient(135deg, rgba(255,255,255,0.96), rgba(251,241,238,0.98))",
    titleGradient:
      "linear-gradient(120deg, #41282c 0%, #6f4544 28%, #8f5752 52%, #1e464f 78%, #17363d 100%)",
    badge: {
      border: "rgba(194, 112, 104, 0.22)",
      background: "rgba(194, 112, 104, 0.12)",
      color: "#8f5752",
    },
  },
  "visual-content": {
    background:
      "radial-gradient(circle at 88% 12%, rgba(194,112,104,0.14), transparent 18%), radial-gradient(circle at 14% 84%, rgba(110,132,138,0.14), transparent 24%), linear-gradient(135deg, rgba(255,255,255,0.96), rgba(243,241,236,0.98))",
    titleGradient:
      "linear-gradient(120deg, #10262c 0%, #1e464f 28%, #546b72 54%, #7b5b58 80%, #1e464f 100%)",
    badge: {
      border: "rgba(84, 107, 114, 0.2)",
      background: "rgba(84, 107, 114, 0.1)",
      color: "#36545c",
    },
  },
};

function renderCreativeWritingScene(locale: "ar" | "en") {
  const glyphs =
    locale === "ar"
      ? [
          { text: "ض", top: "5%", start: "8%", size: "5.6rem", rotate: "-7deg", opacity: 0.92, blur: 0, motion: "service-scene-float-a" },
          { text: "م", top: "14%", start: "58%", size: "4.2rem", rotate: "8deg", opacity: 0.42, blur: 8, motion: "service-scene-float-b" },
          { text: "ة", top: "32%", start: "18%", size: "7.2rem", rotate: "-3deg", opacity: 0.18, blur: 14, motion: "service-scene-float-c" },
          { text: "ن", top: "48%", start: "64%", size: "5rem", rotate: "5deg", opacity: 0.86, blur: 0, motion: "service-scene-float-a" },
          { text: "ص", top: "66%", start: "10%", size: "4.4rem", rotate: "-10deg", opacity: 0.52, blur: 4, motion: "service-scene-float-b" },
          { text: "س", top: "77%", start: "54%", size: "6.1rem", rotate: "6deg", opacity: 0.24, blur: 12, motion: "service-scene-float-c" },
        ]
      : [
          { text: "A", top: "6%", start: "10%", size: "5rem", rotate: "-6deg", opacity: 0.9, blur: 0, motion: "service-scene-float-a" },
          { text: "W", top: "16%", start: "60%", size: "4rem", rotate: "7deg", opacity: 0.42, blur: 8, motion: "service-scene-float-b" },
          { text: "R", top: "34%", start: "20%", size: "6.5rem", rotate: "-4deg", opacity: 0.18, blur: 14, motion: "service-scene-float-c" },
          { text: "T", top: "50%", start: "62%", size: "4.8rem", rotate: "5deg", opacity: 0.84, blur: 0, motion: "service-scene-float-a" },
          { text: "N", top: "70%", start: "12%", size: "4.2rem", rotate: "-8deg", opacity: 0.5, blur: 4, motion: "service-scene-float-b" },
          { text: "E", top: "80%", start: "54%", size: "5.6rem", rotate: "4deg", opacity: 0.24, blur: 12, motion: "service-scene-float-c" },
        ];

  const tokens =
    locale === "ar"
      ? [
          { text: "سرد", top: "22%", end: "8%", blur: false, motion: "service-scene-float-c" },
          { text: "صياغة", top: "58%", end: "12%", blur: true, motion: "service-scene-float-a" },
          { text: "معنى", top: "74%", end: "38%", blur: false, motion: "service-scene-float-b" },
        ]
      : [
          { text: "Tone", top: "22%", end: "8%", blur: false, motion: "service-scene-float-c" },
          { text: "Narrative", top: "58%", end: "12%", blur: true, motion: "service-scene-float-a" },
          { text: "Meaning", top: "74%", end: "38%", blur: false, motion: "service-scene-float-b" },
        ];

  return (
    <div className="service-scene-shell service-scene-writing" aria-hidden="true">
      <div className="service-scene-glow service-scene-glow--warm" />
      {glyphs.map((glyph, index) => (
        <div
          className={`service-scene-node ${glyph.motion}`}
          key={`${glyph.text}-${index}`}
          style={{
            insetBlockStart: glyph.top,
            insetInlineStart: glyph.start,
          }}
        >
          <span
            className="service-scene-letter"
            style={{
              fontSize: glyph.size,
              opacity: glyph.opacity,
              filter: glyph.blur ? `blur(${glyph.blur}px)` : undefined,
              transform: `rotate(${glyph.rotate})`,
            }}
          >
            {glyph.text}
          </span>
        </div>
      ))}

      {tokens.map((token, index) => (
        <div
          className={`service-scene-node ${token.motion}`}
          key={`${token.text}-${index}`}
          style={{
            insetBlockStart: token.top,
            insetInlineEnd: token.end,
          }}
        >
          <div className={`service-scene-chip ${token.blur ? "service-scene-chip--blur" : ""}`}>
            {token.text}
          </div>
        </div>
      ))}
    </div>
  );
}

function renderDigitalCommunicationScene(locale: "ar" | "en") {
  const pills =
    locale === "ar"
      ? [
          { text: "#حملة", top: "10%", start: "8%", motion: "service-scene-float-a" },
          { text: "@dhamma", top: "18%", end: "10%", motion: "service-scene-float-b" },
          { text: "Reach +48%", top: "74%", start: "12%", motion: "service-scene-float-c" },
        ]
      : [
          { text: "#Campaign", top: "10%", start: "8%", motion: "service-scene-float-a" },
          { text: "@dhamma", top: "18%", end: "10%", motion: "service-scene-float-b" },
          { text: "Reach +48%", top: "74%", start: "12%", motion: "service-scene-float-c" },
        ];

  return (
    <div className="service-scene-shell service-scene-digital" aria-hidden="true">
      <div className="service-scene-glow service-scene-glow--rose" />

      <div className="service-scene-node service-scene-float-a" style={{ insetBlockStart: "22%", insetInlineStart: "9%" }}>
        <div className="service-scene-bubble service-scene-bubble--large">
          <span className="service-scene-bubble-label">{locale === "ar" ? "منشور" : "Post"}</span>
          <div className="service-scene-lines">
            <span className="service-scene-line w-[72%]" />
            <span className="service-scene-line w-[88%]" />
            <span className="service-scene-line w-[56%]" />
          </div>
        </div>
      </div>

      <div className="service-scene-node service-scene-float-b" style={{ insetBlockStart: "44%", insetInlineEnd: "9%" }}>
        <div className="service-scene-bubble service-scene-bubble--compact service-scene-bubble--blur">
          <span className="service-scene-bubble-label">{locale === "ar" ? "إعلان" : "Ad"}</span>
          <div className="service-scene-lines">
            <span className="service-scene-line w-[62%]" />
            <span className="service-scene-line w-[46%]" />
          </div>
        </div>
      </div>

      <div className="service-scene-node service-scene-float-c" style={{ insetBlockStart: "63%", insetInlineStart: "34%" }}>
        <div className="service-scene-bubble service-scene-bubble--stat">
          <span className="service-scene-bubble-value">08:24</span>
          <span className="service-scene-bubble-label">{locale === "ar" ? "وقت النشر" : "Posting time"}</span>
        </div>
      </div>

      {pills.map((pill, index) => (
        <div
          className={`service-scene-node ${pill.motion}`}
          key={`${pill.text}-${index}`}
          style={{
            insetBlockStart: pill.top,
            insetInlineStart: pill.start,
            insetInlineEnd: pill.end,
          }}
        >
          <div className="service-scene-pill">{pill.text}</div>
        </div>
      ))}
    </div>
  );
}

function renderVisualContentScene(locale: "ar" | "en") {
  return (
    <div className="service-scene-shell service-scene-visual" aria-hidden="true">
      <div className="service-scene-glow service-scene-glow--cool" />

      <div className="service-scene-node service-scene-float-a" style={{ insetBlockStart: "8%", insetInlineStart: "8%" }}>
        <div className="service-scene-frame service-scene-frame--soft" />
      </div>

      <div className="service-scene-node service-scene-float-c" style={{ insetBlockStart: "26%", insetInlineEnd: "8%" }}>
        <div className="service-scene-swatch service-scene-swatch--gradient" />
      </div>

      <div className="service-scene-node service-scene-float-b" style={{ insetBlockStart: "49%", insetInlineStart: "18%" }}>
        <div className="service-scene-grid-card">
          <div className="service-scene-grid">
            {Array.from({ length: 9 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>
        </div>
      </div>

      <div className="service-scene-node service-scene-float-a" style={{ insetBlockStart: "72%", insetInlineEnd: "18%" }}>
        <div className="service-scene-chip">
          {locale === "ar" ? "هوية بصرية" : "Visual identity"}
        </div>
      </div>

      <div className="service-scene-node service-scene-float-b" style={{ insetBlockStart: "66%", insetInlineStart: "6%" }}>
        <div className="service-scene-ring" />
      </div>
    </div>
  );
}

function renderServiceScene(slug: string, locale: "ar" | "en") {
  if (slug === "creative-writing") {
    return renderCreativeWritingScene(locale);
  }

  if (slug === "digital-communication") {
    return renderDigitalCommunicationScene(locale);
  }

  return renderVisualContentScene(locale);
}

interface ServicesPageProps {
  params: Promise<{ locale: string }>;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ServicesPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Services" : "الخدمات | ضمة",
  );
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteSettings = await getManagedSiteSettings();

  if (!siteSettings.pageVisibility.services) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { label: locale === "ar" ? "الخدمات" : "Services" },
        ]}
        description={
          locale === "ar"
            ? "نغطي دورة المحتوى كاملة: من الفكرة والنص إلى الحملة والصورة، مع فريق متخصص لكل مرحلة."
            : "We cover the full content lifecycle, from concept and copy to campaigns and visual storytelling, with specialists at every stage to ensure every idea is crafted with purpose, consistency, and impact."
        }
        eyebrow={locale === "ar" ? "الخدمات" : "Services"}
        title={
          locale === "ar"
            ? "ثلاثة مسارات، وصوت واحد متماسك."
            : "Three disciplines. One cohesive voice."
        }
      />

      <div className="w-full py-10 md:py-14">
        <div className="grid gap-5">
          {serviceCategories.map((service, index) => (
            <ScrollReveal className="mx-[80px]" delay={index * 0.08} key={service.slug}>
              <div
                className="group/service relative overflow-hidden rounded-[1.75rem] border-2 border-transparent px-6 py-6 text-[var(--color-text)] transition-colors duration-300 hover:border-[var(--color-primary)]/26 md:px-8 md:py-8 lg:px-10 lg:py-10 dark:text-[var(--color-text)] dark:hover:border-[var(--color-primary)]/18"
                dir={locale === "ar" ? "rtl" : "ltr"}
                style={{
                  backgroundImage: serviceCardVisuals[service.slug]?.background,
                }}
              >
                <div className="absolute -end-16 top-0 h-64 w-64 rounded-full bg-white/60 blur-3xl" />
                <div className="absolute -start-16 bottom-0 h-56 w-56 rounded-full bg-[var(--color-primary)]/6 blur-3xl" />
                <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(18rem,0.82fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
                  <div className="order-2 relative lg:order-1 lg:h-[28rem]">
                    {siteSettings.pageVisibility.works ? (
                      <Link
                        className="absolute inset-0 z-20 m-auto inline-flex h-14 w-fit items-center gap-2 rounded-full bg-[var(--color-primary)] px-7 text-sm font-semibold !text-white opacity-0 transition duration-300 group-hover/service:translate-y-0 group-hover/service:opacity-100 group-focus-within/service:translate-y-0 group-focus-within/service:opacity-100 translate-y-2 hover:brightness-110 [&_svg]:!text-white"
                        href="/works"
                      >
                        <Eye size={18} />
                        {locale === "ar" ? "تصفح الأعمال" : "Browse works"}
                      </Link>
                    ) : null}
                    {renderServiceScene(service.slug, locale)}
                  </div>

                  <div className="order-1 lg:order-2" dir={locale === "ar" ? "rtl" : "ltr"}>
                    <div
                      className={`w-fit rounded-full border px-3 py-1 text-[0.72rem] backdrop-blur-sm dark:border-white/10 dark:bg-white/8 dark:text-white/78 ${
                        locale === "ar"
                          ? "font-bold tracking-normal"
                          : "font-semibold uppercase tracking-[0.18em]"
                      }`}
                      style={{
                        borderColor: serviceCardVisuals[service.slug]?.badge.border,
                        backgroundColor: serviceCardVisuals[service.slug]?.badge.background,
                        color: serviceCardVisuals[service.slug]?.badge.color,
                      }}
                    >
                      {localize(service.title, locale)}
                    </div>

                    <div className="mt-8 max-w-4xl">
                      <p className="text-sm font-semibold text-[var(--color-text-muted)] dark:text-[rgba(23,54,61,0.78)]">
                        {localize(service.description, locale)}
                      </p>
                      <h2
                        className="service-title-gradient mt-6 bg-clip-text text-4xl font-black leading-[1.3] text-transparent md:text-5xl lg:text-[3.5rem] lg:leading-[1.22]"
                        style={{
                          backgroundImage: serviceCardVisuals[service.slug]?.titleGradient,
                        }}
                      >
                        {localize(service.slogan, locale)}
                      </h2>
                    </div>

                    <details className="group mt-8">
                      <summary className="mr-auto inline-flex cursor-pointer list-none items-center gap-2.5 rounded-full border border-[var(--color-border)]/80 bg-white/78 px-4 py-2.5 text-xs font-semibold text-[var(--color-primary)] transition-colors duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white group-open:border-[var(--color-primary)] group-open:bg-[var(--color-primary)] group-open:text-white dark:border-[var(--color-primary)]/14 dark:bg-[rgba(255,255,255,0.78)] dark:text-[var(--color-primary)] [&::-webkit-details-marker]:hidden">
                        <span>
                          {locale === "ar"
                            ? "استعرض تفاصيل الخدمة"
                            : "Explore service details"}
                        </span>
                        <ChevronDown
                          className="transition-transform duration-300 group-open:rotate-180"
                          size={16}
                        />
                      </summary>

                      <div className="mt-4 overflow-hidden rounded-[1.35rem] border border-[var(--color-border)]/70 bg-white/72 px-5 py-5 backdrop-blur-md md:px-6 md:py-6 dark:border-[var(--color-border)]/70 dark:bg-[rgba(255,255,255,0.72)]">
                        <p
                          className={`text-[0.72rem] text-[var(--color-text-muted)] dark:text-[rgba(23,54,61,0.66)] ${
                            locale === "ar"
                              ? "font-bold tracking-normal"
                              : "font-semibold uppercase tracking-[0.18em]"
                          }`}
                        >
                          {locale === "ar" ? "تشمل الخدمة" : "Service scope"}
                        </p>
                        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                          {localize(service.offerings, locale).map((offering) => (
                            <div
                              className="rounded-[1rem] border border-[var(--color-border)]/70 bg-white/78 px-4 py-3 text-sm leading-7 text-[var(--color-text)] dark:border-[var(--color-border)]/70 dark:bg-[rgba(255,255,255,0.78)] dark:text-[var(--color-text)]"
                              key={offering}
                            >
                              {offering}
                            </div>
                          ))}
                        </div>
                      </div>
                    </details>

                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </>
  );
}
