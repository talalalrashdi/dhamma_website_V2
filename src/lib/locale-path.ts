import { type AppLocale } from "@/lib/site-data";

export function getLocalePath(locale: AppLocale, path: string) {
  if (locale === "ar") {
    return path;
  }

  return `/en${path}`;
}
