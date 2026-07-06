"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";

import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import { Link } from "@/i18n/navigation";
import {
  clientLogoDimensions,
  clientLogoImages,
  type AppLocale,
  heroCopy,
  localize,
} from "@/lib/site-data";
import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";

import { Header } from "../layout/Header";
import { ScrollReveal } from "../shared/ScrollReveal";

const arabicLetters = ["ض", "م", "ة", "ن", "ص"];
const latinLetters = ["D", "H", "A", "M", "M", "A"];

export function Hero({
  clientLogos,
  locale,
}: {
  clientLogos?: string[];
  locale: AppLocale;
}) {
  const t = useTranslations("actions");
  const { pageVisibility } = useSiteSettings();
  const letters = locale === "ar" ? arabicLetters : latinLetters;
  const logoPaths = clientLogos ?? clientLogoImages;
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroMargin = useTransform(scrollYProgress, [0, 0.35], [0, 30]);
  const heroRadius = useTransform(scrollYProgress, [0, 0.35], [0, 20]);

  return (
    <section
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      ref={sectionRef}
    >
      <Header />

      <motion.div
        className="hero-brand-surface absolute inset-0 z-0 overflow-hidden"
        style={{
          margin: heroMargin,
          borderRadius: heroRadius,
        }}
      >
        <div className="absolute inset-x-0 bottom-6 z-[1] overflow-hidden">
          <div className="logo-marquee" dir="ltr">
            <div className="logo-marquee-track">
              {[0, 1].map((groupIndex) => (
                <div
                  aria-hidden={groupIndex === 1}
                  className="logo-marquee-group"
                  key={groupIndex}
                >
                  {logoPaths.map((logoPath, index) => {
                    const dimensions = clientLogoDimensions[logoPath] ?? {
                      width: 1200,
                      height: 480,
                    };

                    return (
                      <span
                        className="logo-marquee-item"
                        key={`${groupIndex}-${logoPath}-${index}`}
                      >
                        <Image
                          alt=""
                          aria-hidden="true"
                          className="logo-marquee-image"
                          height={dimensions.height}
                          quality={100}
                          sizes="(max-width: 768px) 140px, (max-width: 1024px) 170px, 210px"
                          src={getDisplayImageSrc(logoPath)}
                          unoptimized={shouldBypassImageOptimization(logoPath)}
                          width={dimensions.width}
                        />
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(17,43,49,0.34),transparent)]" />
        <div className="absolute inset-y-0 start-0 w-72 bg-[radial-gradient(circle_at_center,rgba(234,207,155,0.28),transparent_70%)] blur-2xl" />
        <div className="absolute inset-y-0 end-0 w-80 bg-[radial-gradient(circle_at_center,rgba(194,112,104,0.26),transparent_70%)] blur-2xl" />

        {letters.map((letter, index) => (
          <motion.span
            animate={{ opacity: [0.08, 0.22, 0.08], y: [0, -20, 0] }}
            className="absolute font-black text-[7rem] text-white/10 md:text-[10rem] lg:text-[12rem]"
            key={`${letter}-${index}`}
            style={{
              insetInlineStart: `${6 + index * 15}%`,
              top: `${10 + (index % 3) * 23}%`,
            }}
            transition={{
              delay: index * 0.18,
              duration: 5 + index * 0.28,
              repeat: Number.POSITIVE_INFINITY,
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <div className="section relative z-10 w-full pb-16 pt-44 md:pb-20 md:pt-48 lg:pt-52">
        <ScrollReveal className="relative max-w-4xl">
          <p
            className={`text-sm font-bold text-[var(--color-accent)] ${
              locale === "ar" ? "tracking-normal" : "uppercase tracking-[0.2em]"
            }`}
          >
            {localize(heroCopy.eyebrow, locale)}
          </p>
          <h1 className="display-title mt-5 max-w-4xl text-5xl font-black text-white md:text-7xl lg:text-[6.2rem]">
            {localize(heroCopy.title, locale)}
          </h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-[var(--color-surface)]/82 md:text-xl">
            {localize(heroCopy.description, locale)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {pageVisibility.about ? (
              <Link
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:brightness-105"
                href="/about"
              >
                {t("learnMore")}
                <ArrowUpRight size={16} />
              </Link>
            ) : null}
            {pageVisibility.works ? (
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--color-accent)] hover:bg-white/12"
                href="/works"
              >
                {t("viewWorks")}
              </Link>
            ) : null}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
