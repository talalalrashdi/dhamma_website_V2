import { redirect } from "next/navigation";

interface AdminBlogPostsIndexPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AdminBlogPostsIndexPage({
  params,
}: AdminBlogPostsIndexPageProps) {
  const { locale } = await params;

  redirect(`/${locale}/admin?tab=blog`);
}
