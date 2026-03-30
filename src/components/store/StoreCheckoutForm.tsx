"use client";

import {
  Building2,
  LoaderCircle,
  MapPinned,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useState } from "react";

import {
  type ManagedStoreCategory,
  type ManagedStoreProduct,
} from "@/lib/cms-types";
import { localize, type AppLocale } from "@/lib/site-data";

interface StoreCheckoutFormProps {
  categories: ManagedStoreCategory[];
  deliveryFee: number;
  initialQuantity: number;
  locale: AppLocale;
  product: ManagedStoreProduct;
}

type ShippingMethod = "pickup" | "delivery";

export function StoreCheckoutForm({
  categories,
  deliveryFee,
  initialQuantity,
  locale,
  product,
}: StoreCheckoutFormProps) {
  const [quantity, setQuantity] = useState(initialQuantity);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("pickup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryRegion, setDeliveryRegion] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("");
  const [deliveryPhone, setDeliveryPhone] = useState("");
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

  const service = categories.find((item) => item.slug === product.category);
  const shippingFee = shippingMethod === "delivery" ? deliveryFee : 0;
  const subtotal = quantity * product.price;
  const total = subtotal + shippingFee;

  const copy =
    locale === "ar"
      ? {
          buyerEmail: "البريد الإلكتروني",
          buyerName: "اسم صاحب الطلب",
          buyerPhone: "رقم الهاتف",
          buyerSection: "بيانات صاحب الطلب",
          checkout: "مواصلة الدفع",
          checkoutHint: "أدخل بياناتك الأساسية وسنتابع معك تفاصيل الطلب مباشرة.",
          deliveryAddress: "بيانات التوصيل",
          deliveryAddressHint: "أدخل بيانات الموقع التي سيتم توصيل الطلب إليها.",
          delivery: "التوصيل",
          deliveryHint: "إرسال الطلب إلى موقعك",
          deliveryCity: "المدينة",
          deliveryPhone: "رقم هاتف المستلم",
          deliveryRegion: "المنطقة",
          free: "مجاني",
          invalid: "يرجى إدخال الاسم والبريد الإلكتروني بشكل صحيح قبل المتابعة.",
          invalidDelivery: "يرجى تعبئة بيانات التوصيل كاملة قبل متابعة الدفع.",
          pickup: "الاستلام",
          pickupHint: "استلام مباشر من ضمة",
          productPrice: "قيمة المنتج",
          quantity: "العدد المطلوب",
          shipping: "طريقة الاستلام والتوصيل",
          shippingFee: "رسوم التوصيل",
          summary: "ملخص الطلب",
          total: "الفاتورة النهائية",
        }
      : {
          buyerEmail: "Email address",
          buyerName: "Customer name",
          buyerPhone: "Phone number",
          buyerSection: "Customer details",
          checkout: "Continue to payment",
          checkoutHint: "Add your basic details and we will proceed with the order.",
          deliveryAddress: "Delivery details",
          deliveryAddressHint: "Add the location details where the order should be sent.",
          delivery: "Delivery",
          deliveryHint: "Ship the order to your location",
          deliveryCity: "City",
          deliveryPhone: "Recipient phone",
          deliveryRegion: "Region",
          free: "Free",
          invalid: "Please provide a valid name and email before continuing.",
          invalidDelivery: "Please complete the delivery details before continuing.",
          pickup: "Pickup",
          pickupHint: "Collect directly from Dhamma",
          productPrice: "Product subtotal",
          quantity: "Requested quantity",
          shipping: "Pickup & delivery",
          shippingFee: "Delivery fee",
          summary: "Order summary",
          total: "Final total",
        };

  const inputClassName =
    "w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/72 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-white/88 dark:bg-white/5 dark:focus:bg-white/8";

  async function handleCheckout() {
    if (!name.trim() || !email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setFeedback({
        status: "error",
        message: copy.invalid,
      });
      return;
    }

    if (
      shippingMethod === "delivery" &&
      (!deliveryRegion.trim() || !deliveryCity.trim() || !deliveryPhone.trim())
    ) {
      setFeedback({
        status: "error",
        message: copy.invalidDelivery,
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
          shipping: {
            method: shippingMethod,
            fee: shippingFee,
            address:
              shippingMethod === "delivery"
                ? {
                    region: deliveryRegion,
                    city: deliveryCity,
                    phone: deliveryPhone,
                  }
                : undefined,
          },
          customer: {
            name,
            email,
            phone,
          },
        }),
      });

      const data = (await response.json()) as { message?: string; url?: string | null };

      if (response.ok && data.url) {
        window.location.href = data.url;
        return;
      }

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

  return (
    <div
      className="grid gap-6 lg:grid-cols-12 lg:[direction:ltr]"
    >
      <div
        className="lg:col-span-5 rounded-[2rem] bg-white p-6 shadow-[0_24px_80px_rgba(30,70,79,0.08)] ring-1 ring-black/5 dark:bg-[#20292d] dark:ring-white/8 md:p-8"
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
          {copy.buyerSection}
        </p>
        <h2 className="mt-4 text-3xl font-black md:text-4xl">
          {locale === "ar" ? "أكمل بياناتك" : "Complete your details"}
        </h2>
        <p className="muted mt-4 max-w-2xl text-base leading-8">{copy.checkoutHint}</p>

        <div className="mt-8 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold" htmlFor="checkout-name">
              {copy.buyerName}
            </label>
            <input
              className={inputClassName}
              id="checkout-name"
              onChange={(event) => setName(event.target.value)}
              value={name}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold" htmlFor="checkout-email">
              {copy.buyerEmail}
            </label>
            <input
              className={inputClassName}
              id="checkout-email"
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              value={email}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold" htmlFor="checkout-phone">
              {copy.buyerPhone}
            </label>
            <input
              className={inputClassName}
              id="checkout-phone"
              onChange={(event) => setPhone(event.target.value)}
              value={phone}
            />
          </div>
        </div>

        {shippingMethod === "delivery" ? (
          <div className="mt-8 rounded-[1.8rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,rgba(234,207,155,0.14),rgba(255,255,255,0.64))] p-5 dark:bg-[linear-gradient(180deg,rgba(234,207,155,0.06),rgba(255,255,255,0.02))]">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
              {copy.deliveryAddress}
            </p>
            <p className="muted mt-3 text-sm leading-7">{copy.deliveryAddressHint}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold" htmlFor="delivery-region">
                  {copy.deliveryRegion}
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 start-4 inline-flex items-center text-[var(--color-accent-2)]/72">
                    <MapPinned size={16} />
                  </span>
                  <input
                    className={`${inputClassName} ps-11`}
                    id="delivery-region"
                    onChange={(event) => setDeliveryRegion(event.target.value)}
                    value={deliveryRegion}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold" htmlFor="delivery-city">
                  {copy.deliveryCity}
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 start-4 inline-flex items-center text-[var(--color-accent-2)]/72">
                    <Building2 size={16} />
                  </span>
                  <input
                    className={`${inputClassName} ps-11`}
                    id="delivery-city"
                    onChange={(event) => setDeliveryCity(event.target.value)}
                    value={deliveryCity}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <label className="text-sm font-semibold" htmlFor="delivery-phone">
                {copy.deliveryPhone}
              </label>
              <input
                className={inputClassName}
                id="delivery-phone"
                onChange={(event) => setDeliveryPhone(event.target.value)}
                value={deliveryPhone}
              />
            </div>
          </div>
        ) : null}

        <button
          className="mt-8 inline-flex min-w-[12rem] items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
          onClick={handleCheckout}
          type="button"
        >
          {isSubmitting ? <LoaderCircle className="animate-spin" size={16} /> : <ShoppingBag size={16} />}
          {copy.checkout}
        </button>

        {feedback ? (
          <p
            className={`mt-4 text-sm ${
              feedback.status === "success"
                ? "text-[var(--color-primary)] dark:text-white"
                : "text-[var(--color-accent-2)]"
            }`}
          >
            {feedback.message}
          </p>
        ) : null}
      </div>

      <aside className="h-fit lg:col-span-7 md:sticky md:top-28" dir={locale === "ar" ? "rtl" : "ltr"}>
        <div className="relative overflow-hidden rounded-[2.35rem] bg-[linear-gradient(180deg,#10262c_0%,#17363d_28%,#24434b_56%,#d8c29a_140%)] p-6 text-white shadow-[0_28px_90px_rgba(16,38,44,0.2)] md:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(234,207,155,0.18),transparent_30%)]" />
          <div className="relative">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-white/58">
              {copy.summary}
            </p>

            <div className="mt-6 border-b border-white/12 pb-6">
              <p className="text-sm font-semibold text-white/68">
                {service ? localize(service.title, locale) : product.category}
              </p>
              <h2 className="mt-3 text-2xl font-black leading-tight">
                {localize(product.title, locale)}
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/78">
                {localize(product.description, locale)}
              </p>
            </div>

            <div className="mt-6 border-b border-white/12 pb-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-white/58">
                  {copy.quantity}
                </p>
                <div className="inline-flex items-center rounded-full border border-white/14 bg-white/10 p-1">
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/12"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    type="button"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="inline-flex min-w-14 items-center justify-center px-3 text-lg font-black">
                    {quantity}
                  </span>
                  <button
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/12"
                    onClick={() => setQuantity((current) => current + 1)}
                    type="button"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 border-b border-white/12 pb-6">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-white/58">
                {copy.shipping}
              </p>

              <div className="mt-4 grid gap-3">
                <button
                  className={`rounded-[1.4rem] border p-4 text-start transition ${
                    shippingMethod === "pickup"
                      ? "border-white/10 bg-white text-[#10262c]"
                      : "border-white/12 bg-white/8 text-white hover:bg-white/12"
                  }`}
                  onClick={() => setShippingMethod("pickup")}
                  type="button"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                          shippingMethod === "pickup"
                            ? "bg-[#10262c]/8 text-[#10262c]"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        <PackageCheck size={18} />
                      </span>
                      <div>
                        <p className="text-sm font-black">{copy.pickup}</p>
                        <p
                          className={`mt-1 text-xs ${
                            shippingMethod === "pickup" ? "text-[#10262c]/68" : "text-white/68"
                          }`}
                        >
                          {copy.pickupHint}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-black">{copy.free}</span>
                  </div>
                </button>

                <button
                  className={`rounded-[1.4rem] border p-4 text-start transition ${
                    shippingMethod === "delivery"
                      ? "border-white/10 bg-white text-[#10262c]"
                      : "border-white/12 bg-white/8 text-white hover:bg-white/12"
                  }`}
                  onClick={() => setShippingMethod("delivery")}
                  type="button"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${
                          shippingMethod === "delivery"
                            ? "bg-[#10262c]/8 text-[#10262c]"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        <Truck size={18} />
                      </span>
                      <div>
                        <p className="text-sm font-black">{copy.delivery}</p>
                        <p
                          className={`mt-1 text-xs ${
                            shippingMethod === "delivery" ? "text-[#10262c]/68" : "text-white/68"
                          }`}
                        >
                          {copy.deliveryHint}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-black">{currency.format(5)}</span>
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-4 text-sm text-white/74">
                <span>{copy.productPrice}</span>
                <span className="font-semibold text-white">{currency.format(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm text-white/74">
                <span>{copy.shippingFee}</span>
                <span className="font-semibold text-white">
                  {shippingFee > 0 ? currency.format(shippingFee) : copy.free}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/12 pt-4">
                <span className="text-sm font-black text-white/72">{copy.total}</span>
                <span className="text-2xl font-black">{currency.format(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
