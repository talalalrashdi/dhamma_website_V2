import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminWorkCategoriesManager } from "@/components/admin/AdminWorkCategoriesManager";
import {
  getAuthenticatedAdminUser,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import { getManagedContent } from "@/lib/cms-server";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AdminWorkCategoriesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AdminWorkCategoriesPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Work Categories" : "تصنيفات الأعمال",
  );
}

export default async function AdminWorkCategoriesPage({
  params,
}: AdminWorkCategoriesPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  if (!(await isAdminAuthenticated())) {
    redirect(getLocalePath(locale, "/admin/login"));
  }

  const content = await getManagedContent();
  const currentUser = await getAuthenticatedAdminUser();

  return (
    <AdminWorkCategoriesManager
      currentUser={currentUser ?? content.users[0]!}
      initialContent={content}
      locale={locale}
    />
  );
}
