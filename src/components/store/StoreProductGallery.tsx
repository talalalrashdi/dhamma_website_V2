"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";

import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";
import type { AppLocale } from "@/lib/site-data";

interface StoreProductGalleryProps {
  images: string[];
  locale: AppLocale;
  title: string;
}

export function StoreProductGallery({ images, locale, title }: StoreProductGalleryProps) {
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const copy =
    locale === "ar"
      ? {
          close: "إغلاق الصورة",
          next: "الصورة التالية",
          previous: "الصورة السابقة",
          title: "تفاصيل المنتج",
        }
      : {
          close: "Close image",
          next: "Next image",
          previous: "Previous image",
          title: "Product details",
        };

  function scrollToIndex(index: number) {
    const clampedIndex = Math.max(0, Math.min(images.length - 1, index));
    setActiveIndex(clampedIndex);
    cardRefs.current[clampedIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  }

  return (
    <>
      <section className="w-full bg-white py-6 dark:bg-[#20292d] md:py-8">
        <div className="px-6 md:px-8 lg:px-10">
          <div className="rounded-[2rem] px-5 py-5 md:px-7 md:py-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black md:text-4xl">{copy.title}</h2>
                <p className="muted mt-3 max-w-2xl text-sm leading-7 md:text-base">
                  {locale === "ar"
                    ? "استمتع بمشاهدة تفاصيل المنتج التي صنعت خصيصاً للمبدعين"
                    : "Enjoy exploring product details crafted especially for creators."}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  aria-label={copy.previous}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white/5 dark:text-white"
                  disabled={activeIndex === 0}
                  onClick={() => scrollToIndex(activeIndex - 1)}
                  type="button"
                >
                  <ArrowRight size={18} />
                </button>
                <button
                  aria-label={copy.next}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white/5 dark:text-white"
                  disabled={activeIndex === images.length - 1}
                  onClick={() => scrollToIndex(activeIndex + 1)}
                  type="button"
                >
                  <ArrowLeft size={18} />
                </button>
              </div>
            </div>

            <div className="mt-6 snap-x snap-mandatory overflow-x-auto pb-2">
              <div className="flex w-max gap-4 md:gap-5">
                {images.map((image, index) => (
                  <button
                    className="relative h-[16rem] w-[72vw] shrink-0 snap-start overflow-hidden rounded-[1.8rem] bg-[#e9efec] text-start transition hover:scale-[1.01] md:h-[22rem] md:w-[31rem] lg:h-[26rem] lg:w-[36rem]"
                    key={`${title}-${index}`}
                    onClick={() => setLightboxIndex(index)}
                    ref={(node) => {
                      cardRefs.current[index] = node;
                    }}
                    type="button"
                  >
                    <Image
                      alt={`${title} ${index + 1}`}
                      className="object-cover"
                      fill
                      sizes="(max-width: 768px) 72vw, (max-width: 1024px) 31rem, 36rem"
                      src={getDisplayImageSrc(image)}
                      unoptimized={shouldBypassImageOptimization(image)}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {lightboxIndex !== null ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(7,12,14,0.88)] p-4 backdrop-blur-sm md:p-8"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
        >
          <button
            aria-label={copy.close}
            className="absolute end-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white transition hover:bg-white hover:text-[var(--color-primary)] md:end-8 md:top-8"
            onClick={() => setLightboxIndex(null)}
            type="button"
          >
            <X size={18} />
          </button>

          <div
            className="relative h-[72vh] w-full max-w-6xl overflow-hidden rounded-[1.8rem] bg-[#10181b]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              alt={`${title} ${lightboxIndex + 1}`}
              className="object-contain"
              fill
              sizes="100vw"
              src={getDisplayImageSrc(images[lightboxIndex])}
              unoptimized={shouldBypassImageOptimization(images[lightboxIndex])}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
