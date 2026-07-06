"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Package, Sparkles } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { type ManagedStoreProduct } from "@/lib/cms-types";
import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";
import {
  type AppLocale,
  localize,
  serviceCategories,
} from "@/lib/site-data";

import { ScrollReveal } from "../shared/ScrollReveal";

const serviceGalleryArtworks: Record<
  string,
  {
    background: string;
    accent: string;
  }
> = {
  "creative-writing": {
    background:
      "radial-gradient(circle at 82% 16%, rgba(255,255,255,0.2), transparent 18%), radial-gradient(circle at 18% 82%, rgba(234,207,155,0.22), transparent 26%), linear-gradient(135deg, #17363d 0%, #1e464f 34%, #4c666d 68%, #eacf9b 100%)",
    accent: "#eacf9b",
  },
  "digital-communication": {
    background:
      "radial-gradient(circle at 18% 14%, rgba(255,255,255,0.16), transparent 18%), radial-gradient(circle at 84% 76%, rgba(234,207,155,0.18), transparent 28%), linear-gradient(135deg, #512f31 0%, #8f5752 34%, #c27068 66%, #eacf9b 100%)",
    accent: "#f4ddd9",
  },
  "visual-content": {
    background:
      "radial-gradient(circle at 75% 24%, rgba(255,255,255,0.18), transparent 18%), radial-gradient(circle at 22% 78%, rgba(194,112,104,0.2), transparent 24%), linear-gradient(135deg, #10262c 0%, #36545c 34%, #6e848a 68%, #d6b68f 100%)",
    accent: "#f5e8cc",
  },
};

export function ServicesPreview({
  locale,
  products,
}: {
  locale: AppLocale;
  products: ManagedStoreProduct[];
}) {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<"services" | "products">("services");
  const [activeServiceSlug, setActiveServiceSlug] = useState(
    serviceCategories[0]?.slug ?? "",
  );
  const featuredProducts = products.filter((product) => product.image).slice(0, 2);
  const currency = new Intl.NumberFormat(locale === "ar" ? "ar-OM" : "en-US", {
    currency: "OMR",
    maximumFractionDigits: 2,
    style: "currency",
  });
  const sectionCopy =
    activeTab === "services"
      ? {
          href: "/services",
          lead:
            locale === "ar"
              ? "نكتب الفكرة، نروّجها، ثم نُريها."
              : "We write the idea, move it, then make it visible.",
          linkLabel: t("actions.allServices"),
          summary:
            locale === "ar"
              ? "ثلاثة مسارات مترابطة تبني النص، وتدير حضوره، ثم تمنحه صورته الأخيرة بلغة متماسكة وهوية واضحة."
              : "Three connected tracks that shape the message, manage its presence, and give it a final visual form with a clear voice.",
        }
      : {
          href: "/store",
          lead:
            locale === "ar"
              ? "منتجات جاهزة للطلب من متجر ضمة."
              : "Ready-to-buy products from the Dhamma store.",
          linkLabel: t("actions.visitStore"),
          summary:
            locale === "ar"
              ? "نماذج أولية قابلة للشراء مباشرة، مناسبة للفرق التي تريد بداية سريعة قبل بناء نطاق عمل أوسع."
              : "Starter products that can be purchased directly for teams that want a fast entry point before a larger engagement.",
        };

  return (
    <section className="w-full bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(247,241,229,0.92))] pb-14 pt-24 dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.86),rgba(17,24,28,0.94))] md:pt-28">
      <ScrollReveal>
        <div className="w-full px-0 md:px-8 lg:px-10">
          <div className="overflow-hidden px-0 py-5 md:p-7">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl px-6 md:px-0">
              <div className="inline-flex items-center gap-1 rounded-full border border-white/35 bg-white/70 p-1 shadow-[0_10px_30px_rgba(30,70,79,0.08)] dark:border-white/10 dark:bg-white/8">
                <button
                  aria-pressed={activeTab === "services"}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    activeTab === "services"
                      ? "bg-[var(--color-primary)] text-white shadow-[0_12px_24px_rgba(30,70,79,0.18)]"
                      : "text-[var(--color-text)] hover:text-[var(--color-primary)] dark:text-[var(--color-text-dark)]"
                  }`}
                  onClick={() => setActiveTab("services")}
                  type="button"
                >
                  <Sparkles size={16} />
                  {locale === "ar" ? "الخدمات" : "Services"}
                </button>
                <button
                  aria-pressed={activeTab === "products"}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                    activeTab === "products"
                      ? "bg-[var(--color-primary)] text-white shadow-[0_12px_24px_rgba(30,70,79,0.18)]"
                      : "text-[var(--color-text)] hover:text-[var(--color-primary)] dark:text-[var(--color-text-dark)]"
                  }`}
                  onClick={() => setActiveTab("products")}
                  type="button"
                >
                  <Package size={16} />
                  {locale === "ar" ? "المتجر" : "Store"}
                </button>
              </div>
              <h2 className="display-title mt-4 text-4xl font-black md:text-5xl">
                {sectionCopy.lead}
              </h2>
              <p className="muted mt-4 max-w-2xl text-lg leading-8">
                {sectionCopy.summary}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 px-6 md:px-0 md:flex-row md:items-center">
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/60 px-5 py-3 text-sm font-semibold transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] dark:bg-white/6"
                href={sectionCopy.href}
              >
                {sectionCopy.linkLabel}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {activeTab === "services" ? (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full"
                  exit={{ opacity: 0, y: -18 }}
                  initial={{ opacity: 0, y: 18 }}
                  key="services"
                  onMouseLeave={() => setActiveServiceSlug(serviceCategories[0]?.slug ?? "")}
                  transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className="overflow-x-auto snap-x snap-mandatory px-0 pb-3 lg:overflow-visible lg:px-0 lg:pb-0">
                    <div className="flex w-max gap-3 lg:w-full lg:gap-5 lg:[&_a]:snap-none">
                      {serviceCategories.map((service, index) => {
                        const isActive = activeServiceSlug === service.slug;

                        return (
                          <Link
                            className={`group relative block h-[24rem] w-[78vw] min-w-[18rem] max-w-[22rem] shrink-0 snap-start overflow-visible transition-[flex-grow,transform] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] md:h-[31rem] lg:h-[25rem] lg:w-auto lg:min-w-0 lg:max-w-none ${
                              isActive ? "lg:z-20 lg:flex-[1.9]" : "lg:flex-[0.55]"
                            }`}
                            href={`/services/${service.slug}`}
                            key={service.slug}
                            onFocus={() => setActiveServiceSlug(service.slug)}
                            onMouseEnter={() => setActiveServiceSlug(service.slug)}
                          >
                            <article className="relative h-full overflow-visible">
                              <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-[var(--color-primary)] text-white transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
                                <div
                                  className={`absolute inset-0 transition duration-500 ${
                                    isActive ? "scale-[1.03]" : ""
                                  } group-hover:scale-[1.03]`}
                                  style={{
                                    backgroundImage:
                                      serviceGalleryArtworks[service.slug]?.background ??
                                      "radial-gradient(circle at 72% 18%, rgba(255,255,255,0.18), transparent 18%), linear-gradient(135deg, #17363d 0%, #455d65 54%, #eacf9b 100%)",
                                  }}
                                />

                                <div className="absolute start-4 top-4 z-10 flex max-w-[72%] items-center gap-2 md:start-6 md:top-6">
                                  <span
                                    className={`rounded-full border border-white/18 bg-white/8 px-2.5 py-1 text-[0.62rem] text-white/88 backdrop-blur-sm md:px-3 md:text-[0.68rem] ${
                                      locale === "ar"
                                        ? "font-bold tracking-normal"
                                        : "font-semibold uppercase tracking-[0.16em] md:tracking-[0.18em]"
                                    }`}
                                  >
                                    {locale === "ar" ? "خدمة" : "Service"}
                                  </span>
                                </div>

                                <div
                                  className="absolute end-4 top-3 text-[3.4rem] font-black leading-none text-white/10 md:end-5 md:top-4 md:text-[4.5rem]"
                                  style={{
                                    color: `${serviceGalleryArtworks[service.slug]?.accent ?? "#eacf9b"}22`,
                                  }}
                                >
                                  {String(index + 1).padStart(2, "0")}
                                </div>

                                <div
                                  className={`absolute inset-x-4 bottom-4 z-10 transition duration-500 group-hover:translate-y-4 group-hover:opacity-0 md:inset-x-6 md:bottom-6 ${
                                    isActive ? "" : "lg:inset-x-5"
                                  }`}
                                >
                                  <p className="text-[0.78rem] font-semibold text-white/72 md:text-sm">
                                    {locale === "ar"
                                      ? `${localize(service.offerings, locale).length} مخرجات رئيسية`
                                      : `${localize(service.offerings, locale).length} core deliverables`}
                                  </p>
                                  <h3
                                    className={`mt-2.5 font-black leading-[1.35] transition-all duration-300 md:mt-3 ${
                                      isActive
                                        ? "max-w-md text-[1.35rem] md:text-[2.2rem]"
                                        : "max-w-md text-[1.35rem] md:text-[2.2rem] lg:max-w-[10rem] lg:text-[1.55rem] lg:leading-8"
                                    }`}
                                  >
                                    {localize(service.title, locale)}
                                  </h3>
                                  <p
                                    className={`mt-2.5 text-[0.82rem] leading-6 text-white/82 transition-all duration-300 md:mt-3 md:text-sm md:leading-7 ${
                                      isActive
                                        ? "line-clamp-3 max-h-24 max-w-lg opacity-100"
                                        : "line-clamp-3 max-h-24 max-w-lg opacity-100 lg:max-h-0 lg:max-w-[10rem] lg:overflow-hidden lg:opacity-0"
                                    }`}
                                  >
                                    {localize(service.description, locale)}
                                  </p>
                                </div>

                                <div
                                  className={`absolute inset-0 z-20 hidden items-end p-5 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-within:opacity-100 md:group-hover:delay-100 lg:flex ${
                                    isActive ? "" : "lg:pointer-events-none"
                                  }`}
                                >
                                  <div className="w-full rounded-[1.5rem] bg-black/16 p-5 backdrop-blur-md">
                                    <p
                                      className={`text-[0.72rem] text-white/66 ${
                                        locale === "ar"
                                          ? "font-bold tracking-normal"
                                          : "font-semibold uppercase tracking-[0.18em]"
                                      }`}
                                    >
                                      {locale === "ar" ? "الخدمة" : "Service"}
                                    </p>
                                    <h3 className="mt-3 text-2xl font-black md:text-[2.2rem]">
                                      {localize(service.title, locale)}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-white/82">
                                      {localize(service.description, locale)}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                      {localize(service.offerings, locale)
                                        .slice(0, 4)
                                        .map((offering) => (
                                          <span
                                            className="rounded-full border border-white/12 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/86"
                                            key={offering}
                                          >
                                            {offering}
                                          </span>
                                        ))}
                                    </div>

                                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent)]">
                                      {t("actions.discoverService")}
                                      <ArrowUpRight size={16} />
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </article>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="grid gap-5 xl:grid-cols-2"
                  exit={{ opacity: 0, y: -18 }}
                  initial={{ opacity: 0, y: 18 }}
                  key="products"
                  transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  {featuredProducts.map((product, index) => (
                    <article
                      className="overflow-hidden rounded-[2.1rem] bg-[var(--color-primary)] text-white shadow-[0_30px_80px_rgba(16,38,44,0.16)]"
                      key={product.id}
                    >
                      <div className="relative h-[18rem] overflow-hidden md:h-[21rem]">
                        <Image
                          alt={localize(product.title, locale)}
                          className="object-cover transition duration-700 hover:scale-[1.04]"
                          fill
                          sizes="(max-width: 1280px) 100vw, 50vw"
                          src={getDisplayImageSrc(product.image)}
                          unoptimized={shouldBypassImageOptimization(product.image)}
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,16,0.08),rgba(8,14,16,0.16),rgba(8,14,16,0.64))]" />
                        <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                          <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-black tracking-[0.18em] text-white/80 uppercase backdrop-blur-md">
                            {locale === "ar" ? "منتج جاهز" : "Ready product"}
                          </span>
                          <span className="rounded-full bg-white px-3 py-1 text-sm font-black text-[var(--color-primary)]">
                            {currency.format(product.price)}
                          </span>
                        </div>
                        <div className="absolute inset-x-6 bottom-6">
                          <p className="text-sm font-semibold text-white/72">
                            {locale === "ar"
                              ? `0${index + 1} من المتجر`
                              : `Store item 0${index + 1}`}
                          </p>
                          <h3 className="mt-3 max-w-lg text-3xl font-black md:text-[2.35rem]">
                            {localize(product.title, locale)}
                          </h3>
                        </div>
                      </div>

                      <div className="grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-end md:p-7">
                        <div>
                          <p className="text-sm leading-7 text-white/80">
                            {localize(product.description, locale)}
                          </p>
                          <p className="mt-4 text-sm text-white/62">
                            {locale === "ar"
                              ? "يمكن طلب المنتج مباشرة من صفحة المتجر وإضافته إلى السلة."
                              : "This product can be ordered directly from the store and added to cart."}
                          </p>
                        </div>

                        <Link
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:brightness-95"
                          href="/store"
                        >
                          {t("actions.visitStore")}
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
