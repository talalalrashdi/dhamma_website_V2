"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { getDisplayImageSrc } from "@/lib/image-utils";
import {
  getServiceBySlug,
  localize,
  type AppLocale,
  works,
} from "@/lib/site-data";

import { ScrollReveal } from "../shared/ScrollReveal";

const workGalleryArtworks: Record<
  string,
  {
    background: string;
    accent: string;
  }
> = {
  "omanuna-voice-system": {
    background:
      "radial-gradient(circle at 82% 16%, rgba(255,255,255,0.2), transparent 18%), radial-gradient(circle at 18% 82%, rgba(234,207,155,0.22), transparent 26%), linear-gradient(135deg, #17363d 0%, #1e464f 34%, #4c666d 68%, #eacf9b 100%)",
    accent: "#eacf9b",
  },
  "tenders-digital-campaigns": {
    background:
      "radial-gradient(circle at 18% 14%, rgba(255,255,255,0.16), transparent 18%), radial-gradient(circle at 84% 76%, rgba(234,207,155,0.18), transparent 28%), linear-gradient(135deg, #512f31 0%, #8f5752 34%, #c27068 66%, #eacf9b 100%)",
    accent: "#f4ddd9",
  },
  "sra-visual-library": {
    background:
      "radial-gradient(circle at 75% 24%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 22% 78%, rgba(194,112,104,0.2), transparent 24%), linear-gradient(135deg, #10262c 0%, #36545c 34%, #6e848a 68%, #d6b68f 100%)",
    accent: "#f5e8cc",
  },
  "beah-knowledge-series": {
    background:
      "radial-gradient(circle at 22% 18%, rgba(255,255,255,0.16), transparent 18%), radial-gradient(circle at 78% 78%, rgba(234,207,155,0.16), transparent 26%), linear-gradient(135deg, #243d35 0%, #456259 38%, #7d9680 68%, #d8c89e 100%)",
    accent: "#eef0d7",
  },
  "riyada-entrepreneur-stories": {
    background:
      "radial-gradient(circle at 72% 18%, rgba(255,255,255,0.2), transparent 18%), radial-gradient(circle at 20% 78%, rgba(194,112,104,0.18), transparent 26%), linear-gradient(135deg, #2e2731 0%, #5b4659 34%, #a56d69 66%, #ebcf9b 100%)",
    accent: "#fde6bf",
  },
};

type WorkItem = ((typeof works)[number] & { coverImage?: string });

export function WorksPreview({
  locale,
  workItems = works,
}: {
  locale: AppLocale;
  workItems?: WorkItem[];
}) {
  const t = useTranslations();
  const featuredWorks = workItems;
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-120px" });

  const handleScroll = (direction: "prev" | "next") => {
    const scroller = scrollerRef.current;

    if (!scroller) {
      return;
    }

    const distance = Math.max(scroller.clientWidth * 0.55, 320);
    const multiplier =
      locale === "ar"
        ? direction === "next"
          ? -1
          : 1
        : direction === "next"
          ? 1
          : -1;

    scroller.scrollBy({
      left: distance * multiplier,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full pb-14 pt-24 md:pt-28">
      <motion.div
        animate={
          isInView
            ? { marginLeft: 24, marginRight: 24, opacity: 1 }
            : { marginLeft: 0, marginRight: 0, opacity: 0.55 }
        }
        initial={{ marginLeft: 0, marginRight: 0, opacity: 0.55 }}
        ref={sectionRef}
        transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="w-full">
          <ScrollReveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">
                {locale === "ar" ? "أبرز الأعمال" : "Selected work"}
              </p>
              <h2 className="display-title mt-4 text-4xl font-black md:text-5xl">
                {locale === "ar"
                  ? "خبرات نعتّز بها"
                  : "Samples of how ideas become lasting output."}
              </h2>
            </div>
            <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-start">
              <div className="flex items-center gap-3">
                <button
                  aria-label={locale === "ar" ? "تحريك الأعمال إلى اليمين" : "Scroll works right"}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  onClick={() => handleScroll("prev")}
                  type="button"
                >
                  <ArrowRight size={18} />
                </button>
                <button
                  aria-label={locale === "ar" ? "تحريك الأعمال إلى اليسار" : "Scroll works left"}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  onClick={() => handleScroll("next")}
                  type="button"
                >
                  <ArrowLeft size={18} />
                </button>
              </div>
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-3 text-sm font-semibold transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] md:ms-3"
                href="/works"
              >
                {t("actions.allWorks")}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>

        <div
          className="mt-8 w-full snap-x snap-mandatory overflow-x-auto px-0 pb-4 md:px-8 lg:px-10"
          ref={scrollerRef}
        >
          <div className="flex w-max gap-3 md:gap-5">
            {featuredWorks.map((work, index) => {
              const service = getServiceBySlug(work.category);
              const artwork = workGalleryArtworks[work.slug] ?? {
                background:
                  "radial-gradient(circle at 72% 18%, rgba(255,255,255,0.18), transparent 18%), linear-gradient(135deg, #17363d 0%, #455d65 54%, #eacf9b 100%)",
                accent: "#eacf9b",
              };
              const serviceTitle = service
                ? localize(service.title, locale)
                : work.category;
              const workNumber = String(index + 1).padStart(2, "0");

              return (
                <ScrollReveal
                  className="h-full shrink-0 snap-start first:ms-0 last:me-0"
                  delay={index * 0.08}
                  key={work.slug}
                >
                  <Link
                    className="group block h-full"
                    href={`/works/${work.slug}`}
                  >
                    <article className="relative h-[24rem] w-[78vw] min-w-[18rem] max-w-[22rem] overflow-hidden rounded-[2rem] bg-[var(--color-primary)] text-white ring-0 ring-inset ring-transparent transition-[box-shadow] duration-500 group-hover:ring-[4px] group-hover:ring-[#a7a7a7] group-focus-within:ring-[4px] group-focus-within:ring-[#a7a7a7] md:h-[33rem] md:w-[calc((100vw-12rem)/2.5)] md:min-w-[24rem] md:max-w-[31rem]">
                      <div
                        className="absolute inset-0 transition duration-500 group-hover:scale-[1.03]"
                        style={{ backgroundImage: artwork.background }}
                      />
                      {work.coverImage ? (
                        <Image
                          alt={localize(work.title, locale)}
                          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          fill
                          sizes="(max-width: 768px) 64vw, 31rem"
                          src={getDisplayImageSrc(work.coverImage)}
                          unoptimized
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,21,0.06),rgba(11,18,21,0.12),rgba(11,18,21,0.36))]" />
                      <div className="absolute start-4 top-4 z-10 flex max-w-[72%] items-center gap-2 md:start-6 md:top-6">
                        <span
                          className={`rounded-full border border-white/18 bg-white/8 px-2.5 py-1 text-[0.62rem] text-white/88 backdrop-blur-sm md:px-3 md:text-[0.68rem] ${
                            locale === "ar"
                              ? "font-bold tracking-normal"
                              : "font-semibold uppercase tracking-[0.16em] md:tracking-[0.18em]"
                          }`}
                        >
                          {serviceTitle}
                        </span>
                      </div>
                      <div
                        className="absolute end-4 top-3 text-[3.4rem] font-black leading-none text-white/10 md:end-5 md:top-4 md:text-[4.5rem]"
                        style={{ color: `${artwork.accent}22` }}
                      >
                        {workNumber}
                      </div>

                      <div className="absolute inset-x-4 bottom-4 z-10 transition duration-500 group-hover:translate-y-4 group-hover:opacity-0 md:inset-x-6 md:bottom-6">
                        <p className="text-[0.78rem] font-semibold text-white/72 md:text-sm">
                          {localize(work.client, locale)}
                        </p>
                        <h3 className="mt-2.5 max-w-md text-[1.35rem] font-black leading-[1.35] md:mt-3 md:text-[2.2rem]">
                          {localize(work.title, locale)}
                        </h3>
                      </div>

                      <div className="absolute inset-0 z-20 hidden items-end p-5 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-within:opacity-100 md:flex">
                        <div className="w-full rounded-[1.5rem] bg-black/16 p-5 backdrop-blur-md">
                          <p
                            className={`text-[0.72rem] text-white/66 ${
                              locale === "ar"
                                ? "font-bold tracking-normal"
                                : "font-semibold uppercase tracking-[0.18em]"
                            }`}
                          >
                            {serviceTitle}
                          </p>
                          <h3 className="mt-3 text-2xl font-black md:text-[2.2rem]">
                            {localize(work.title, locale)}
                          </h3>
                          <p className="mt-2 text-sm text-white/72">
                            {localize(work.client, locale)}
                          </p>
                          <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/84">
                            {localize(work.excerpt, locale)}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]">
                            {t("actions.readMore")}
                            <ArrowUpRight size={16} />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
