import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminStoreOrdersManager } from "@/components/admin/AdminStoreOrdersManager";
import {
  getAuthenticatedAdminUser,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import { getManagedContent } from "@/lib/cms-server";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AdminStoreOrdersPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AdminStoreOrdersPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Store Orders" : "طلبات المتجر",
  );
}

export default async function AdminStoreOrdersPage({
  params,
}: AdminStoreOrdersPageProps) {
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
    <AdminStoreOrdersManager
      currentUser={currentUser ?? content.users[0]!}
      initialContent={content}
      locale={locale}
    />
  );
}
