import Image from "next/image";

import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";

type BlogPostCoverProps = {
  category?: string;
  className?: string;
  image?: string;
  title: string;
};

export function BlogPostCover({
  category,
  className = "",
  image,
  title,
}: BlogPostCoverProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[1.8rem] bg-[linear-gradient(135deg,#17363D_0%,#1E464F_34%,#6E848A_64%,#EACF9B_100%)] ${className}`.trim()}
    >
      {image ? (
        <>
          <Image
            alt={title}
            className="object-cover transition duration-700 group-hover:scale-[1.03]"
            fill
            sizes="(max-width: 768px) 100vw, 36rem"
            src={getDisplayImageSrc(image)}
            unoptimized={shouldBypassImageOptimization(image)}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,14,0.18)_0%,rgba(8,12,14,0.08)_28%,rgba(8,12,14,0.58)_100%)]" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(194,112,104,0.38),transparent_32%),radial-gradient(circle_at_center,rgba(234,207,155,0.24),transparent_46%)]" />
          <div className="absolute -start-8 top-8 h-28 w-28 rounded-full bg-white/18 blur-2xl" />
          <div className="absolute end-6 top-12 h-20 w-20 rounded-full border border-white/18 bg-white/12 backdrop-blur-sm" />
          <div className="absolute bottom-10 start-8 h-16 w-16 rounded-[1.4rem] border border-white/14 bg-black/12 backdrop-blur-sm" />
        </>
      )}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(11,18,21,0.12)_34%,rgba(11,18,21,0.76)_100%)]" />

      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
        {category ? (
          <span className="inline-flex rounded-full border border-white/16 bg-white/10 px-3 py-1 text-[11px] font-bold text-white/88 backdrop-blur-md">
            {category}
          </span>
        ) : (
          <span />
        )}
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 bg-white/10 text-sm font-black text-white/88 backdrop-blur-md">
          ض
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-4">
        <div className="rounded-[1.6rem] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.1)_100%)] p-4 shadow-[0_24px_48px_rgba(9,15,18,0.18)] backdrop-blur-[20px]">
          <p className="line-clamp-2 text-lg font-black leading-[1.3] text-white md:text-[1.35rem]">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}
