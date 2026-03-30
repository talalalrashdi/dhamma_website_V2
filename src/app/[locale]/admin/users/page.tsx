import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminUsersManager } from "@/components/admin/AdminUsersManager";
import {
  getAuthenticatedAdminUser,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import { getManagedContent } from "@/lib/cms-server";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AdminUsersPageProps {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ email?: string }>;
}

export async function generateMetadata({ params }: AdminUsersPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Users" : "المستخدمين",
  );
}

export default async function AdminUsersPage({
  params,
  searchParams,
}: AdminUsersPageProps) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;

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
    <AdminUsersManager
      currentUser={currentUser ?? content.users[0]!}
      initialContent={content}
      initialSelectedEmail={resolvedSearchParams?.email}
      locale={locale}
    />
  );
}
