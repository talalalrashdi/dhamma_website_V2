import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminStoreProductEditor } from "@/components/admin/AdminStoreProductEditor";
import {
  getAuthenticatedAdminUser,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import { getManagedContent } from "@/lib/cms-server";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AdminStoreProductEditorPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({
  params,
}: AdminStoreProductEditorPageProps) {
  const { locale, id } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    id === "new"
      ? locale === "en"
        ? "New Store Product"
        : "منتج جديد"
      : locale === "en"
        ? "Edit Store Product"
        : "تحرير المنتج",
  );
}

export default async function AdminStoreProductEditorPage({
  params,
}: AdminStoreProductEditorPageProps) {
  const { locale, id } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  if (!(await isAdminAuthenticated())) {
    redirect(getLocalePath(locale, "/admin/login"));
  }

  const content = await getManagedContent();
  const currentUser = await getAuthenticatedAdminUser();
  const product = content.storeProducts.find((item) => item.id === id);

  if (!product && id !== "new") {
    notFound();
  }

  return (
    <AdminStoreProductEditor
      currentUser={currentUser ?? content.users[0]!}
      initialContent={content}
      initialProductId={id}
      locale={locale}
    />
  );
}
