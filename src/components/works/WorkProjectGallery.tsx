"use client";

import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";

import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { type AppLocale } from "@/lib/site-data";

type WorkProjectGalleryProps = {
  images: string[];
  locale: AppLocale;
  title: string;
};

export function WorkProjectGallery({
  images,
  locale,
  title,
}: WorkProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const copy =
    locale === "ar"
      ? {
          close: "إغلاق الصورة",
          next: "الصورة التالية",
          openOriginal: "فتح الأصل",
          previous: "الصورة السابقة",
        }
      : {
          close: "Close image",
          next: "Next image",
          openOriginal: "Open original",
          previous: "Previous image",
        };

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
        return;
      }

      if (event.key === "ArrowRight") {
        setLightboxIndex((current) => {
          if (current === null) {
            return current;
          }

          return locale === "ar"
            ? Math.min(images.length - 1, current + 1)
            : Math.max(0, current - 1);
        });
        return;
      }

      if (event.key === "ArrowLeft") {
        setLightboxIndex((current) => {
          if (current === null) {
            return current;
          }

          return locale === "ar"
            ? Math.max(0, current - 1)
            : Math.min(images.length - 1, current + 1);
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, lightboxIndex, locale]);

  const activeImage = lightboxIndex !== null ? images[lightboxIndex] : null;
  const activeDisplayImage = getDisplayImageSrc(activeImage);
  const activeLightboxLabel =
    lightboxIndex !== null ? `${title} ${lightboxIndex + 1}` : title;

  return (
    <>
      {images.map((image, index) => {
        const isWide = images.length === 1 ? true : index % 3 === 2;

        return (
          <ScrollReveal
            className={`overflow-hidden rounded-[2rem] bg-white/72 shadow-[0_22px_60px_rgba(16,38,44,0.16)] ${
              isWide ? "md:col-span-2" : ""
            }`}
            delay={0.08 + index * 0.04}
            key={`${image}-${index}`}
          >
            <button
              className="block w-full cursor-zoom-in"
              onClick={() => setLightboxIndex(index)}
              type="button"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={`${title} ${index + 1}`}
                className="block h-auto w-full"
                loading="lazy"
                src={getDisplayImageSrc(image)}
              />
            </button>
          </ScrollReveal>
        );
      })}

      {activeImage ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-[220] flex items-center justify-center bg-[rgba(7,12,14,0.92)] p-4 backdrop-blur-sm md:p-8"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
        >
          <div className="absolute start-4 top-4 z-10 flex items-center gap-2 md:start-8 md:top-8">
            {images.length > 1 ? (
              <>
                <button
                  aria-label={copy.previous}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white transition hover:bg-white hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={lightboxIndex === 0}
                  onClick={(event) => {
                    event.stopPropagation();
                    setLightboxIndex((current) =>
                      current === null ? current : Math.max(0, current - 1),
                    );
                  }}
                  type="button"
                >
                  <ArrowRight size={18} />
                </button>
                <button
                  aria-label={copy.next}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white transition hover:bg-white hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={lightboxIndex === images.length - 1}
                  onClick={(event) => {
                    event.stopPropagation();
                    setLightboxIndex((current) =>
                      current === null
                        ? current
                        : Math.min(images.length - 1, current + 1),
                    );
                  }}
                  type="button"
                >
                  <ArrowLeft size={18} />
                </button>
              </>
            ) : null}

            <a
              className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[var(--color-primary)]"
              href={activeDisplayImage}
              onClick={(event) => event.stopPropagation()}
              rel="noreferrer"
              target="_blank"
            >
              {copy.openOriginal}
              <ExternalLink size={15} />
            </a>
          </div>

          <button
            aria-label={copy.close}
            className="absolute end-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-white/10 text-white transition hover:bg-white hover:text-[var(--color-primary)] md:end-8 md:top-8"
            onClick={() => setLightboxIndex(null)}
            type="button"
          >
            <X size={18} />
          </button>

          <div
            className="max-h-[88vh] max-w-[94vw] overflow-auto rounded-[1.8rem] bg-[#10181b] p-3 md:p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-h-full min-w-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={activeLightboxLabel}
                className="block h-auto max-w-none rounded-[1rem]"
                src={activeDisplayImage}
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
