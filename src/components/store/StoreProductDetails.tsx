"use client";

import Image from "next/image";
import { LoaderCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";

import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";
import { localize, serviceCategories, type AppLocale, type StoreProduct } from "@/lib/site-data";

interface StoreProductDetailsProps {
  locale: AppLocale;
  product: StoreProduct;
}

export function StoreProductDetails({ locale, product }: StoreProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    message: string;
    status: "error" | "success";
  } | null>(null);

  const currency = new Intl.NumberFormat(locale === "ar" ? "ar-OM" : "en-US", {
    currency: "OMR",
    maximumFractionDigits: 2,
    style: "currency",
  });

  const service = serviceCategories.find((item) => item.slug === product.category);
  const gallery = product.gallery?.length
    ? product.gallery
    : product.image
      ? [product.image, product.image, product.image]
      : [];
  const productDetails = product.details ? localize(product.details, locale) : [];
  const total = quantity * product.price;

  const copy =
    locale === "ar"
      ? {
          available: "متاح للشراء الآن",
          buyerEmail: "البريد الإلكتروني",
          buyerName: "اسم صاحب الطلب",
          buyerPhone: "رقم الهاتف",
          buyerSection: "بيانات صاحب الطلب",
          continuePayment: "مواصلة الدفع",
          invalid: "يرجى إدخال الاسم والبريد الإلكتروني بشكل صحيح قبل المتابعة.",
          orderQuantity: "عدد القطع المطلوبة",
          productDetails: "تفاصيل المنتج",
          productPrice: "السعر الإجمالي",
        }
      : {
          available: "Available now",
          buyerEmail: "Email address",
          buyerName: "Customer name",
          buyerPhone: "Phone number",
          buyerSection: "Customer details",
          continuePayment: "Continue to payment",
          invalid: "Please provide a valid name and email before continuing.",
          orderQuantity: "Quantity",
          productDetails: "Product details",
          productPrice: "Total price",
        };

  async function handleContinuePayment() {
    if (!name.trim() || !email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setFeedback({
        status: "error",
        message: copy.invalid,
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const items = Array.from({ length: quantity }, () => ({
      id: product.id,
      name: localize(product.title, locale),
      price: product.price,
    }));

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items,
          customer: {
            name,
            email,
            phone,
          },
        }),
      });

      const data = (await response.json()) as { message?: string };

      setFeedback({
        status: response.ok ? "success" : "error",
        message: data.message ?? copy.invalid,
      });
    } catch {
      setFeedback({
        status: "error",
        message: copy.invalid,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClassName =
    "w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/72 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-white/88 dark:bg-white/5 dark:focus:bg-white/8";

  return (
    <div className="space-y-6 pb-44 md:pb-48" id="purchase-details">
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="w-full space-y-4 lg:max-w-[24rem] lg:shrink-0">
          {gallery.length > 0 ? (
            gallery.map((image, index) => (
              <div
                className={`relative overflow-hidden rounded-[2rem] bg-[#e9efec] dark:bg-[#20292d] ${
                  index === 0 ? "h-[22rem]" : "h-[12rem]"
                }`}
                key={`${product.id}-${index}`}
              >
                <Image
                  alt={`${localize(product.title, locale)} ${index + 1}`}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 24rem"
                  src={getDisplayImageSrc(image)}
                  unoptimized={shouldBypassImageOptimization(image)}
                  style={{
                    objectPosition:
                      index === 0 ? "center center" : index === 1 ? "center top" : "center bottom",
                  }}
                />
              </div>
            ))
          ) : (
            <div className="relative h-[22rem] overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#1E464F_0%,#455D65_46%,#EACF9B_100%)]">
              <div className="absolute inset-x-6 bottom-8 text-white">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-white/68">
                  {service ? localize(service.title, locale) : product.category}
                </p>
                <h2 className="mt-3 text-3xl font-black">{localize(product.title, locale)}</h2>
              </div>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="glass-card rounded-[2rem] p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[var(--color-primary)] px-3.5 py-1.5 text-xs font-black text-white">
                {service ? localize(service.title, locale) : product.category}
              </span>
              <span className="rounded-full bg-[var(--color-accent)]/18 px-3.5 py-1.5 text-xs font-black text-[var(--color-accent-2)]">
                {copy.available}
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-black md:text-[2.65rem]">
              {localize(product.title, locale)}
            </h2>

            <p className="muted mt-4 text-lg leading-8">
              {localize(product.description, locale)}
            </p>

            <div className="mt-8 rounded-[1.8rem] border border-[var(--color-border)] p-5">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                {copy.productDetails}
              </p>
              <div className="mt-4 space-y-3">
                {productDetails.map((item) => (
                  <div
                    className="rounded-[1.2rem] border border-[var(--color-border)] bg-white/55 px-4 py-3 text-sm leading-7 dark:bg-white/5"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[1.8rem] border border-[var(--color-border)] p-5">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                {copy.orderQuantity}
              </p>
              <div className="mt-4 inline-flex items-center rounded-full border border-[var(--color-border)] bg-white/60 p-1 dark:bg-white/5">
                <button
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-white"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  type="button"
                >
                  <Minus size={16} />
                </button>
                <span className="inline-flex min-w-16 items-center justify-center px-4 text-lg font-black">
                  {quantity}
                </span>
                <button
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-white"
                  onClick={() => setQuantity((current) => current + 1)}
                  type="button"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-[1.8rem] border border-[var(--color-border)] p-5">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                {copy.buyerSection}
              </p>
              <div className="mt-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold" htmlFor="customer-name">
                    {copy.buyerName}
                  </label>
                  <input
                    className={inputClassName}
                    id="customer-name"
                    onChange={(event) => setName(event.target.value)}
                    value={name}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold" htmlFor="customer-email">
                    {copy.buyerEmail}
                  </label>
                  <input
                    className={inputClassName}
                    id="customer-email"
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    value={email}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold" htmlFor="customer-phone">
                    {copy.buyerPhone}
                  </label>
                  <input
                    className={inputClassName}
                    id="customer-phone"
                    onChange={(event) => setPhone(event.target.value)}
                    value={phone}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card fixed inset-x-4 bottom-4 z-40 flex flex-col gap-4 rounded-[1.9rem] px-5 py-5 shadow-[0_24px_60px_rgba(9,15,18,0.16)] md:inset-x-8 md:flex-row md:items-center md:justify-between md:px-6 lg:left-1/2 lg:w-[min(calc(100%-4rem),80rem)] lg:-translate-x-1/2">
        <div>
          <p className="muted text-sm">{copy.productPrice}</p>
          <p className="mt-2 text-2xl font-black md:text-3xl">{currency.format(total)}</p>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <button
            className="inline-flex min-w-[12rem] items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isSubmitting}
            onClick={handleContinuePayment}
            type="button"
          >
            {isSubmitting ? <LoaderCircle className="animate-spin" size={16} /> : <ShoppingBag size={16} />}
            {copy.continuePayment}
          </button>

          {feedback ? (
            <p
              className={`text-sm ${
                feedback.status === "success"
                  ? "text-[var(--color-primary)] dark:text-white"
                  : "text-[var(--color-accent-2)]"
              }`}
            >
              {feedback.message}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
