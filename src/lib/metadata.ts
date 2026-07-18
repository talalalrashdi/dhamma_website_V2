import type { Metadata } from "next";

import type { AppLocale } from "./site-data";

const descriptions = {
  ar: "بيت إبداعي عُماني متخصص في الكتابة الاحترافية والترجمة والتواصل الرقمي والمحتوى البصري.",
  en: "A specialized creative agency for professional writing, translation, digital communication, and visual content.",
} as const;

export function createMetadata(
  locale: AppLocale,
  title?: string,
  description?: string,
): Metadata {
  const siteName = locale === "ar" ? "ضمة" : "Dhamma";
  const resolvedTitle = title ?? siteName;
  const resolvedDescription = description ?? descriptions[locale];
  const localePath = locale === "ar" ? "/" : "/en";

  return {
    metadataBase: new URL("https://dhamma.om"),
    title: resolvedTitle,
    description: resolvedDescription,
    icons: {
      icon: [
        {
          type: "image/svg+xml",
          url: "/brand/icon-logo.svg",
        },
      ],
      shortcut: [
        {
          type: "image/svg+xml",
          url: "/brand/icon-logo.svg",
        },
      ],
      apple: [
        {
          url: "/brand/icon-logo.svg",
        },
      ],
    },
    alternates: {
      canonical: localePath,
      languages: {
        ar: "/",
        en: "/en",
      },
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      siteName,
      locale: locale === "ar" ? "ar_OM" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_OM",
      type: "website",
      url: `https://dhamma.om${localePath}`,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}
