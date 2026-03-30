type BlogContentRendererProps = {
  className?: string;
  contentHtml: string;
};

export function BlogContentRenderer({
  className = "",
  contentHtml,
}: BlogContentRendererProps) {
  if (!contentHtml.trim()) {
    return null;
  }

  return (
    <div
      className={`blog-content-renderer space-y-5 [&_a]:font-semibold [&_a]:text-[var(--color-primary)] [&_a]:underline-offset-4 hover:[&_a]:underline [&_blockquote]:my-8 [&_blockquote]:rounded-[1.8rem] [&_blockquote]:border [&_blockquote]:border-[var(--color-primary)]/12 [&_blockquote]:bg-[var(--color-primary)]/7 [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:text-xl [&_blockquote]:italic [&_blockquote]:leading-10 [&_blockquote]:text-[var(--color-primary)] [&_div]:my-5 [&_div]:text-lg [&_div]:leading-9 [&_figure]:my-8 [&_figure]:space-y-3 [&_figcaption]:text-center [&_figcaption]:text-sm [&_figcaption]:text-[var(--color-text-muted)] [&_h1]:my-7 [&_h1]:text-4xl [&_h1]:font-black [&_h1]:leading-[1.15] [&_h2]:my-7 [&_h2]:text-3xl [&_h2]:font-black [&_h2]:leading-[1.2] [&_h3]:my-6 [&_h3]:text-2xl [&_h3]:font-black [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[1.8rem] [&_li]:my-2 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:ps-7 [&_p]:my-5 [&_p]:text-lg [&_p]:leading-9 [&_strong]:font-black [&_ul]:my-5 [&_ul]:list-disc [&_ul]:ps-7 ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: contentHtml }}
    />
  );
}
