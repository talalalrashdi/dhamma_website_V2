"use client";

import { ArrowLeft, LayoutGrid, Package, ReceiptText, Settings2, ShoppingBag } from "lucide-react";

import { AdminStoreShell } from "@/components/admin/AdminStoreShell";
import { Link } from "@/i18n/navigation";
import { type ManagedAdminUser, type ManagedContent } from "@/lib/cms-types";
import { type AppLocale } from "@/lib/site-data";

type AdminStoreDashboardProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  locale: AppLocale;
};

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

export function AdminStoreDashboard({
  currentUser,
  initialContent,
  locale,
}: AdminStoreDashboardProps) {
  const publishedProducts = initialContent.storeProducts.filter(
    (product) => product.status === "published",
  ).length;
  const pendingOrders = initialContent.storeOrders.filter(
    (order) => order.status === "pending",
  ).length;

  const cards = [
    {
      description: "عرض تصنيفات المتجر وتعديلها أو إضافة تصنيفات جديدة للمنتجات.",
      href: "/admin/store/categories",
      icon: LayoutGrid,
      title: "التصنيفات",
    },
    {
      description: "استعرض المنتجات الحالية، أضف منتجات جديدة، وافتح كل منتج في صفحة تحرير مستقلة.",
      href: "/admin/store/products",
      icon: Package,
      title: "المنتجات",
    },
    {
      description: "تابع الطلبات الجديدة، حدّث حالتها، وراجع تفاصيل العميل والشحن من مكان واحد.",
      href: "/admin/store/orders",
      icon: ReceiptText,
      title: "الطلبات",
    },
    {
      description: "عدّل عنوان المتجر ووصفه ورسوم التوصيل وبيانات التواصل الظاهرة في مسار الشراء.",
      href: "/admin/store/settings",
      icon: Settings2,
      title: "إعدادات المتجر",
    },
  ];

  return (
    <AdminStoreShell
      activeSection="dashboard"
      content={initialContent}
      currentUser={currentUser}
      description="واجهة موحدة لإدارة تصنيفات المتجر ومنتجاته وطلباته وإعداداته الأساسية."
      headerActions={
        <Link
          className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.14)] transition hover:-translate-y-[1px] hover:brightness-105"
          href="/admin/store/products"
        >
          <ShoppingBag size={15} />
          الانتقال إلى المنتجات
        </Link>
      }
      locale={locale}
      summaryCards={[
        { label: "إجمالي المنتجات", value: initialContent.storeProducts.length },
        { label: "المنتجات المنشورة", value: publishedProducts },
        { label: "الطلبات الجديدة", value: pendingOrders },
      ]}
      title="إدارة المتجر"
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            className={`${panelClassName()} group transition hover:-translate-y-1 hover:border-[var(--color-primary)]/20`}
            href={card.href}
            key={card.href}
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary)]/8 text-[var(--color-primary)]">
              <card.icon size={20} />
            </span>
            <h2 className="mt-5 text-xl font-black text-[#17181b]">{card.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#8a8f98]">{card.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
              فتح الصفحة
              <ArrowLeft size={16} />
            </span>
          </Link>
        ))}
      </div>
    </AdminStoreShell>
  );
}
