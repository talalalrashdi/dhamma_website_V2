import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { BlogContentRenderer } from "@/components/blog/BlogContentRenderer";
import { BlogPostCover } from "@/components/blog/BlogPostCover";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  getManagedBlogPostBySlug,
  getManagedBlogPosts,
} from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import { isLocale, localize } from "@/lib/site-data";
import { getManagedSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

interface BlogDetailsPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const managedBlogPosts = await getManagedBlogPosts();
  return managedBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailsPageProps) {
  const { locale, slug } = await params;
  const post = await getManagedBlogPostBySlug(slug);

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    post ? localize(post.title, isLocale(locale) ? locale : "ar") : undefined,
  );
}

export default async function BlogDetailsPage({ params }: BlogDetailsPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const siteSettings = await getManagedSiteSettings();

  if (!siteSettings.pageVisibility.blog) {
    notFound();
  }

  const post = await getManagedBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { href: "/blog", label: locale === "ar" ? "المدونة" : "Blog" },
          { label: localize(post.title, locale) },
        ]}
        description={localize(post.excerpt, locale)}
        eyebrow={localize(post.category, locale)}
        meta={localize(post.readTime, locale)}
        title={localize(post.title, locale)}
      />

      <article className="section py-10 md:py-14">
        <div className="mx-auto max-w-4xl space-y-6">
          <ScrollReveal delay={0.04}>
            <BlogPostCover
              category={localize(post.section, locale)}
              className="h-[18rem] md:h-[24rem]"
              image={post.coverImage}
              title={localize(post.title, locale)}
            />
          </ScrollReveal>

          <ScrollReveal
            className="glass-card rounded-[1.8rem] p-6 md:p-8"
            delay={0.08}
          >
            <BlogContentRenderer contentHtml={localize(post.content, locale)} />
          </ScrollReveal>
        </div>
      </article>
    </>
  );
}
