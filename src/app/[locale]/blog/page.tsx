import { ArrowUpRight, BookOpenText, FolderKanban, Tags, UserRoundPen } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { BlogPostCover } from "@/components/blog/BlogPostCover";
import { PageHero } from "@/components/shared/PageHero";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Link } from "@/i18n/navigation";
import { getManagedBlogPosts } from "@/lib/cms-server";
import { createMetadata } from "@/lib/metadata";
import { isLocale, localize } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface BlogPageProps {
  params: Promise<{ locale: string }>;
}

function summarizeEntries(items: string[]) {
  const counts = new Map<string, number>();

  items.forEach((item) => {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  });

  return Array.from(counts, ([label, count]) => ({ label, count }));
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Blog" : "المدونة | ضمة",
  );
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const managedBlogPosts = await getManagedBlogPosts();

  const categories = summarizeEntries(managedBlogPosts.map((post) => localize(post.category, locale)));
  const sections = summarizeEntries(managedBlogPosts.map((post) => localize(post.section, locale)));
  const authors = summarizeEntries(managedBlogPosts.map((post) => localize(post.author, locale)));
  const isArabic = locale === "ar";

  return (
    <>
      <PageHero
        breadcrumb={[
          { href: "/", label: locale === "ar" ? "الرئيسية" : "Home" },
          { label: locale === "ar" ? "المدونة" : "Blog" },
        ]}
        eyebrow={locale === "ar" ? "المدونة" : "Blog"}
        title={
          locale === "ar"
            ? "ملاحظات في اللغة والمحتوى والهوية."
            : "Notes on language, content, and identity."
        }
      />

      <div className="section py-10 md:py-14">
        <div className={`flex flex-col gap-6 lg:items-start ${isArabic ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
          <aside className="w-full space-y-4 lg:sticky lg:top-24 lg:w-[20rem] lg:shrink-0">
            <ScrollReveal className="glass-card rounded-[1.8rem] p-5 md:p-6" delay={0.04}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                  <Tags size={18} />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-accent-2)]">
                    {isArabic ? "التصنيفات" : "Categories"}
                  </p>
                  <p className="muted mt-1 text-sm">
                    {isArabic ? "الزوايا التحريرية المنشورة" : "Published editorial angles"}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2.5">
                {categories.map((item) => (
                  <div
                    className="flex items-center justify-between rounded-[1.2rem] border border-[var(--color-border)] px-4 py-3"
                    key={item.label}
                  >
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)] dark:bg-white/10 dark:text-white">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="glass-card rounded-[1.8rem] p-5 md:p-6" delay={0.1}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent-2)] text-white">
                  <FolderKanban size={18} />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-accent-2)]">
                    {isArabic ? "الأقسام" : "Sections"}
                  </p>
                  <p className="muted mt-1 text-sm">
                    {isArabic ? "المسارات التي تنتمي إليها التدوينات" : "The service tracks behind the posts"}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2.5">
                {sections.map((item) => (
                  <div
                    className="flex items-center justify-between rounded-[1.2rem] border border-[var(--color-border)] px-4 py-3"
                    key={item.label}
                  >
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="rounded-full bg-[var(--color-accent-2)]/10 px-2.5 py-1 text-xs font-semibold text-[var(--color-accent-2)]">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal className="glass-card rounded-[1.8rem] p-5 md:p-6" delay={0.16}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C27068] text-white">
                  <UserRoundPen size={18} />
                </span>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-accent-2)]">
                    {isArabic ? "الكتّاب" : "Authors"}
                  </p>
                  <p className="muted mt-1 text-sm">
                    {isArabic ? "أسماء الكتّاب المشاركين في المدونة" : "Contributing voices across the blog"}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2.5">
                {authors.map((item) => (
                  <div
                    className="flex items-center gap-3 rounded-[1.2rem] border border-[var(--color-border)] px-4 py-3"
                    key={item.label}
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-black text-white">
                      {item.label.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{item.label}</p>
                      <p className="muted mt-1 text-xs">
                        {isArabic ? `${item.count} مقالة` : `${item.count} article${item.count > 1 ? "s" : ""}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </aside>

          <div className="min-w-0 flex-1 space-y-5">
            {managedBlogPosts.map((post, index) => (
              <ScrollReveal className="glass-card rounded-[2rem] p-6 md:p-7" delay={index * 0.08} key={post.slug}>
                <BlogPostCover
                  category={localize(post.section, locale)}
                  className="h-[16rem] md:h-[19rem]"
                  image={post.coverImage}
                  title={localize(post.title, locale)}
                />

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-black text-white">
                    {localize(post.category, locale)}
                  </span>
                  <span className="rounded-full bg-[var(--color-accent-2)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent-2)]">
                    {localize(post.section, locale)}
                  </span>
                  <span className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold">
                    {localize(post.author, locale)}
                  </span>
                </div>

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-black md:text-[2rem]">{localize(post.title, locale)}</h2>
                    <p className="muted mt-4 max-w-3xl leading-8">{localize(post.excerpt, locale)}</p>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-[var(--color-primary)]/6 p-3 text-[var(--color-primary)] lg:inline-flex dark:bg-white/10 dark:text-white">
                    <BookOpenText size={18} />
                  </span>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[var(--color-border)] pt-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="muted">{localize(post.readTime, locale)}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-2)]/55" />
                    <span className="muted">{localize(post.author, locale)}</span>
                  </div>

                  <Link
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-accent-2)]"
                    href={`/blog/${post.slug}`}
                  >
                    {isArabic ? "قراءة المقال" : "Read article"}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
