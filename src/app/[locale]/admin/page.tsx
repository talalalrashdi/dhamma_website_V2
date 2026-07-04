import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminDashboard } from "@/components/admin/AdminDashboard";
import {
  getAuthenticatedAdminUser,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import { getManagedContent } from "@/lib/cms-server";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";
import { getManagedSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

interface AdminPageProps {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ tab?: string }>;
}

export async function generateMetadata({ params }: AdminPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Admin Dashboard" : "لوحة التحكم",
  );
}

export default async function AdminPage({
  params,
  searchParams,
}: AdminPageProps) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  if (!(await isAdminAuthenticated())) {
    redirect(getLocalePath(locale, "/admin/login"));
  }

  const [content, siteSettings] = await Promise.all([
    getManagedContent(),
    getManagedSiteSettings(),
  ]);
  const currentUser = await getAuthenticatedAdminUser();
  const initialTab =
    resolvedSearchParams?.tab === "works" ||
    resolvedSearchParams?.tab === "team" ||
    resolvedSearchParams?.tab === "blog" ||
    resolvedSearchParams?.tab === "logos" ||
    resolvedSearchParams?.tab === "testimonials"
      ? resolvedSearchParams.tab
      : undefined;

  return (
    <AdminDashboard
      currentUser={currentUser ?? content.users[0]!}
      initialContent={content}
      initialSiteSettings={siteSettings}
      initialTab={initialTab}
      locale={locale}
    />
  );
}
