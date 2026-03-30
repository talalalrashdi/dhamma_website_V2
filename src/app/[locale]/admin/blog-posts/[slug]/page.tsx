import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminBlogPostEditor } from "@/components/admin/AdminBlogPostEditor";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getManagedContent } from "@/lib/cms-server";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AdminBlogPostEditorPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: AdminBlogPostEditorPageProps) {
  const { locale, slug } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    slug === "new"
      ? locale === "en"
        ? "New Blog Post"
        : "تدوينة جديدة"
      : locale === "en"
        ? "Edit Blog Post"
        : "تحرير التدوينة",
  );
}

export default async function AdminBlogPostEditorPage({
  params,
}: AdminBlogPostEditorPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  if (!(await isAdminAuthenticated())) {
    redirect(getLocalePath(locale, "/admin/login"));
  }

  const content = await getManagedContent();
  const post = content.blogPosts.find((item) => item.slug === slug);

  if (!post && slug !== "new") {
    notFound();
  }

  return (
    <AdminBlogPostEditor
      initialContent={content}
      initialSlug={post ? post.slug : "new"}
      locale={locale}
    />
  );
}
