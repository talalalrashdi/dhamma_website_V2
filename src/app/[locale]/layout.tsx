import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { AppShell } from "@/components/layout/AppShell";
import { SiteSettingsProvider } from "@/components/providers/SiteSettingsProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { createMetadata } from "@/lib/metadata";
import { getDirection, isLocale, locales } from "@/lib/site-data";
import { getManagedSiteSettings } from "@/lib/site-settings";

import "../globals.css";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LocaleLayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;

  return createMetadata(isLocale(locale) ? locale : "ar");
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<LocaleLayoutProps>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const siteSettings = await getManagedSiteSettings();

  return (
    <html
      dir={getDirection(locale)}
      lang={locale}
      suppressHydrationWarning
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SiteSettingsProvider settings={siteSettings}>
            <ThemeProvider>
              <SmoothScrollProvider>
                <AppShell>{children}</AppShell>
              </SmoothScrollProvider>
            </ThemeProvider>
          </SiteSettingsProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
