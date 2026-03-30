import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminStoreProductsManager } from "@/components/admin/AdminStoreProductsManager";
import {
  getAuthenticatedAdminUser,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import { getManagedContent } from "@/lib/cms-server";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AdminStoreProductsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AdminStoreProductsPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Store Products" : "منتجات المتجر",
  );
}

export default async function AdminStoreProductsPage({
  params,
}: AdminStoreProductsPageProps) {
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
    <AdminStoreProductsManager
      currentUser={currentUser ?? content.users[0]!}
      initialContent={content}
      locale={locale}
    />
  );
}
