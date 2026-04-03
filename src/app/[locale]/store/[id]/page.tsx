import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { StoreFloatingPurchaseBar } from "@/components/store/StoreFloatingPurchaseBar";
import { StoreProductGallery } from "@/components/store/StoreProductGallery";
import {
  getManagedStoreCategories,
  getManagedStoreProductById,
} from "@/lib/cms-server";
import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";
import { createMetadata } from "@/lib/metadata";
import { isLocale, localize } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface StoreProductPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({ params }: StoreProductPageProps) {
  const { locale, id } = await params;
  const resolvedLocale = isLocale(locale) ? locale : "ar";
  const product = await getManagedStoreProductById(id);

  return createMetadata(
    resolvedLocale,
    product ? localize(product.title, resolvedLocale) : undefined,
    product ? localize(product.description, resolvedLocale) : undefined,
  );
}

export default async function StoreProductPage({ params }: StoreProductPageProps) {
  const { locale, id } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const [product, categories] = await Promise.all([
    getManagedStoreProductById(id),
    getManagedStoreCategories(),
  ]);

  if (!product) {
    notFound();
  }

  setRequestLocale(locale);
  const heroImage = product.image ?? product.gallery?.[0];
  const galleryImages = product.gallery?.length ? product.gallery : heroImage ? [heroImage] : [];
  const service = categories.find((item) => item.slug === product.category);

  return (
    <>
      <section className="relative isolate flex min-h-[31rem] items-end overflow-hidden md:min-h-[36rem]">
        <Header />

        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroImage ? (
            <Image
              alt={localize(product.title, locale)}
              className="object-cover"
              fill
              priority
              sizes="100vw"
              src={getDisplayImageSrc(heroImage)}
              unoptimized={shouldBypassImageOptimization(heroImage)}
            />
          ) : (
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#17363d_0%,#1E464F_44%,#455D65_72%,#EACF9B_100%)]" />
          )}

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,14,0.94)_0%,rgba(7,12,14,0.72)_22%,rgba(7,12,14,0.34)_58%,rgba(255,255,255,0.08)_100%)]" />
        </div>

        <div className="section relative z-10 w-full pb-10 pt-36 md:pb-12 md:pt-40" />
      </section>

      <section className="relative isolate w-full overflow-hidden bg-[linear-gradient(135deg,rgba(234,207,155,0.18)_0%,rgba(255,255,255,0.95)_28%,rgba(214,233,230,0.82)_58%,rgba(194,112,104,0.12)_100%)] px-6 py-12 text-center md:px-8 md:py-14 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.22),transparent_24%),radial-gradient(circle_at_top_right,rgba(69,93,101,0.12),transparent_30%),radial-gradient(circle_at_bottom_center,rgba(194,112,104,0.12),transparent_28%)]" />
        <div className="absolute -top-10 start-[8%] h-28 w-28 rounded-full bg-white/55 blur-3xl" />
        <div className="absolute bottom-0 end-[10%] h-32 w-32 rounded-full bg-[var(--color-accent)]/10 blur-3xl" />

        <div className="relative z-10 mx-auto flex min-h-[13rem] max-w-4xl flex-col items-center justify-center">
          <p className="inline-flex items-center rounded-full border border-white/60 bg-white/72 px-4 py-2 text-sm font-bold tracking-[0.18em] text-[var(--color-accent-2)] shadow-[0_12px_24px_rgba(30,70,79,0.06)] backdrop-blur-sm uppercase">
            {service ? localize(service.title, locale) : product.category}
          </p>
          <h1 className="mt-4 text-3xl font-black leading-[1.15] md:text-5xl">
            {localize(product.title, locale)}
          </h1>
          <p className="muted mt-4 max-w-3xl text-base leading-8 md:text-lg">
            {localize(product.description, locale)}
          </p>
        </div>
      </section>

      <div className="pb-32 md:pb-36">
        {galleryImages.length > 0 ? (
          <StoreProductGallery
            images={galleryImages}
            locale={locale}
            title={localize(product.title, locale)}
          />
        ) : null}
      </div>

      <StoreFloatingPurchaseBar locale={locale} product={product} />
    </>
  );
}
