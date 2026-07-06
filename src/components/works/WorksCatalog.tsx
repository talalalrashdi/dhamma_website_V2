"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Megaphone, Palette, PenTool, Shapes } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Link } from "@/i18n/navigation";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { resolveWorkCoverImage } from "@/lib/work-cover-images";
import {
  type AppLocale,
  localize,
} from "@/lib/site-data";

type ServiceItem = {
  slug: string;
  title: Record<AppLocale, string>;
};

type WorkItem = {
  category: string;
  client: Record<AppLocale, string>;
  coverImage?: string;
  excerpt: Record<AppLocale, string>;
  slug: string;
  title: Record<AppLocale, string>;
};

const workCardArtworks: Record<
  string,
  {
    accent: string;
    background: string;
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

const categoryIcons: Record<string, typeof Shapes> = {
  all: Shapes,
  "creative-writing": PenTool,
  "digital-communication": Megaphone,
  "visual-content": Palette,
};

type WorksCatalogProps = {
  locale: AppLocale;
  services: ServiceItem[];
  workItems: WorkItem[];
};

export function WorksCatalog({
  locale,
  services,
  workItems,
}: WorksCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filters = [
    {
      count: workItems.length,
      label: locale === "ar" ? "كل الأعمال" : "All works",
      slug: "all" as const,
    },
    ...services.map((service) => ({
      count: workItems.filter((work) => work.category === service.slug).length,
      label: localize(service.title, locale),
      slug: service.slug,
    })),
  ];

  const filteredWorks =
    activeCategory === "all"
      ? workItems
      : workItems.filter((work) => work.category === activeCategory);

  return (
    <div className="section py-10 md:py-14">
      <ScrollReveal>
        <div className="-mx-1 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="inline-flex min-w-max flex-nowrap items-center gap-1 rounded-full border border-[var(--color-border)] bg-white/72 p-1.5 shadow-[0_14px_36px_rgba(30,70,79,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-white/8 md:max-w-full md:min-w-0 md:flex-wrap">
            {filters.map((filter) => {
              const isActive = activeCategory === filter.slug;
              const Icon = categoryIcons[filter.slug] ?? Shapes;

              return (
                <button
                  aria-pressed={isActive}
                  className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[var(--color-primary)] text-white shadow-[0_14px_28px_rgba(30,70,79,0.18)]"
                      : "text-[var(--color-text)] hover:text-[var(--color-primary)] dark:text-[var(--color-text-dark)]"
                  }`}
                  key={filter.slug}
                  onClick={() => setActiveCategory(filter.slug)}
                  type="button"
                >
                  <Icon size={15} />
                  <span>{filter.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      isActive
                        ? "bg-white/16 text-white"
                        : "bg-[var(--color-primary)]/8 text-[var(--color-primary)] dark:bg-white/8 dark:text-white"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 grid gap-5 lg:grid-cols-2"
          exit={{ opacity: 0, y: -18 }}
          initial={{ opacity: 0, y: 18 }}
          key={activeCategory}
          transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {filteredWorks.map((work, index) => {
            const service = services.find((item) => item.slug === work.category);
            const artwork = workCardArtworks[work.slug] ?? {
              accent: "#eacf9b",
              background:
                "radial-gradient(circle at 72% 18%, rgba(255,255,255,0.18), transparent 18%), linear-gradient(135deg, #17363d 0%, #455d65 54%, #eacf9b 100%)",
            };
            const coverImage = resolveWorkCoverImage(work.slug, work.coverImage);
            const workNumber = String(index + 1).padStart(2, "0");

            return (
              <ScrollReveal
                className="group glass-card overflow-hidden rounded-[2rem] border border-transparent p-0 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)]/35 hover:shadow-[0_22px_60px_rgba(30,70,79,0.1)]"
                delay={index * 0.06}
                key={work.slug}
              >
                <div className="relative h-56 overflow-hidden md:h-64">
                  <div
                    className="absolute inset-0"
                    style={{ backgroundImage: artwork.background }}
                  />
                  {coverImage ? (
                    <Image
                      alt={localize(work.title, locale)}
                      className="absolute inset-0 h-full w-full object-cover"
                      fill
                      sizes="(max-width: 768px) 100vw, 40rem"
                      src={getDisplayImageSrc(coverImage)}
                      unoptimized
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,15,18,0.04),rgba(9,15,18,0.12),rgba(9,15,18,0.42))]" />
                  <div className="absolute inset-x-6 top-6 flex items-center justify-between gap-4 text-white">
                    <span className="rounded-full border border-white/18 bg-white/8 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.18em] uppercase backdrop-blur-sm">
                      {service ? localize(service.title, locale) : work.category}
                    </span>
                    <span
                      className="text-[3.4rem] font-black leading-none text-white/10"
                      style={{ color: `${artwork.accent}30` }}
                    >
                      {workNumber}
                    </span>
                  </div>
                  <div className="absolute inset-x-6 bottom-6 text-white">
                    <p className="text-sm font-semibold text-white/76">
                      {localize(work.client, locale)}
                    </p>
                    <h2 className="mt-3 max-w-xl text-3xl font-black">
                      {localize(work.title, locale)}
                    </h2>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <p className="leading-8">{localize(work.excerpt, locale)}</p>
                  <Link
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold text-[var(--color-accent-2)] transition duration-300 hover:-translate-y-[1px] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:!text-white [&_svg]:transition [&_svg]:duration-300 [&_svg]:hover:!text-white hover:[&_svg]:translate-x-0.5 hover:[&_svg]:!text-white"
                    href={`/works/${work.slug}`}
                  >
                    {locale === "ar" ? "تفاصيل المشروع" : "Project details"}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
