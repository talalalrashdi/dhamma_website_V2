import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/shared/PageHero";
import { StoreCartCheckoutForm } from "@/components/store/StoreCartCheckoutForm";
import { StoreCheckoutForm } from "@/components/store/StoreCheckoutForm";
import { createMetadata } from "@/lib/metadata";
import { getStoreProductById, isLocale, localize } from "@/lib/site-data";

interface StoreCheckoutPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string; quantity?: string }>;
}

export async function generateMetadata({ params }: StoreCheckoutPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "ar" ? "إتمام الطلب | ضمة" : "Checkout | Dhamma",
  );
}

export default async function StoreCheckoutPage({
  params,
  searchParams,
}: StoreCheckoutPageProps) {
  const { locale } = await params;
  const { product: productId, quantity: rawQuantity } = await searchParams;

  if (!isLocale(locale)) {
    notFound();
  }

  const product = productId ? getStoreProductById(productId) : undefined;

  setRequestLocale(locale);

  const parsedQuantity = Number.parseInt(rawQuantity ?? "1", 10);
  const quantity = Number.isNaN(parsedQuantity) ? 1 : Math.max(1, parsedQuantity);

  if (productId && !product) {
    notFound();
  }

  return (
    <>
      <PageHero
        breadcrumb={[]}
        description={
          product
            ? locale === "ar"
              ? `أكمل بيانات الطلب الخاصة بمنتج ${localize(product.title, locale)} وتابع إلى الدفع مباشرة.`
              : `Complete the order details for ${localize(product.title, locale)} and continue to payment.`
            : locale === "ar"
              ? "أكمل بيانات طلب السلة وحدد طريقة الاستلام أو التوصيل قبل متابعة الدفع."
              : "Complete your cart order details and choose pickup or delivery before payment."
        }
        eyebrow={locale === "ar" ? "الدفع" : "Checkout"}
        theme="store"
        title={locale === "ar" ? "إتمام الطلب" : "Complete your order"}
      />

      <div className="section py-10 md:py-14">
        {product ? (
          <StoreCheckoutForm initialQuantity={quantity} locale={locale} product={product} />
        ) : (
          <StoreCartCheckoutForm locale={locale} />
        )}
      </div>
    </>
  );
}
