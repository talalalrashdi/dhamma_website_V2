"use client";

import {
  Bell,
  BookText,
  BriefcaseBusiness,
  ExternalLink,
  LayoutGrid,
  Package,
  ReceiptText,
  Settings2,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { type ReactNode, useTransition } from "react";

import { AdminProfileMenu } from "@/components/admin/AdminProfileMenu";
import { Link, useRouter } from "@/i18n/navigation";
import { getAdminRoleLabel } from "@/lib/admin-users";
import { type ManagedAdminUser, type ManagedContent } from "@/lib/cms-types";
import { type AppLocale } from "@/lib/site-data";

type StatusTone = "error" | "success";
type StoreAdminSection =
  | "dashboard"
  | "categories"
  | "orders"
  | "products"
  | "settings";

type SummaryCard = {
  label: string;
  value: number | string;
};

type AdminStoreShellProps = {
  activeSection: StoreAdminSection;
  children: ReactNode;
  content: ManagedContent;
  currentUser: ManagedAdminUser;
  description: string;
  headerActions?: ReactNode;
  locale: AppLocale;
  searchPlaceholder?: string;
  searchQuery?: string;
  statusMessage?: string;
  statusTone?: StatusTone;
  summaryCards: SummaryCard[];
  title: string;
  onReset?: () => void;
  onSearchChange?: (value: string) => void;
};

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

function softPanelClassName(extra = "") {
  return `rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4 ${extra}`.trim();
}

export function AdminStoreShell({
  activeSection,
  children,
  content,
  currentUser,
  description,
  headerActions,
  locale,
  searchPlaceholder = "ابحث داخل المتجر",
  searchQuery = "",
  statusMessage,
  statusTone = "success",
  summaryCards,
  title,
  onReset,
  onSearchChange,
}: AdminStoreShellProps) {
  const router = useRouter();
  const [isLoggingOut, startLoggingOut] = useTransition();
  const isStoreActive = true;

  const logout = () => {
    startLoggingOut(async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    });
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] text-[#161616]" dir="ltr">
      <div className="grid min-h-screen md:grid-cols-12">
        <div className="order-1 min-w-0 md:col-span-10">
          <div className="sticky top-0 z-20 border-b border-black/5 bg-[#f5f6fa]/88 backdrop-blur-xl">
            <div className="px-4 py-4 md:px-6 lg:px-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {onSearchChange ? (
                  <div className="relative w-full max-w-xl" dir="rtl">
                    <SearchIcon />
                    <input
                      className="h-14 w-full rounded-full border border-black/6 bg-white px-5 pe-12 text-sm outline-none transition placeholder:text-[#9ca3af] focus:border-[var(--color-primary)]"
                      onChange={(event) => onSearchChange(event.target.value)}
                      placeholder={searchPlaceholder}
                      value={searchQuery}
                    />
                  </div>
                ) : (
                  <div className="hidden lg:block" />
                )}

                <div className="flex flex-wrap items-center gap-3" dir="rtl">
                  {headerActions}
                  <button
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/6 bg-white text-[#3a4352] transition hover:border-[#17181b] hover:text-[#17181b]"
                    type="button"
                  >
                    <Bell size={16} />
                  </button>
                  <button
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/6 bg-white text-[#3a4352] transition hover:border-[#17181b] hover:text-[#17181b]"
                    type="button"
                  >
                    <Settings2 size={16} />
                  </button>
                  <AdminProfileMenu
                    isLoggingOut={isLoggingOut}
                    onLogout={logout}
                    user={currentUser}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 py-6 md:px-6 lg:px-8">
            <div className="mx-auto max-w-[88rem]" dir="rtl">
              <div className={panelClassName("mb-6 px-5 py-4 md:px-6")}>
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#8a8f98]">
                      <span>لوحة التحكم</span>
                      <span>/</span>
                      <span>المتجر</span>
                      <span>/</span>
                      <span className="font-semibold text-[#20242c]">{title}</span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-[#fcfcfd] px-3 py-1.5 text-xs font-semibold text-[#7d8694]">
                      إدارة المتجر والطلبات والمنتجات من لوحة واحدة
                    </div>
                    <h1 className="mt-3 text-2xl font-black text-[#17181b] md:text-[2.15rem]">
                      {title}
                    </h1>
                    <p className="mt-2 text-sm leading-7 text-[#8a8f98] md:text-base">
                      {description}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[28rem]">
                    {summaryCards.map((card) => (
                      <div className={softPanelClassName("px-4 py-3")} key={card.label}>
                        <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                          {card.label}
                        </p>
                        <p className="mt-2 text-lg font-black text-[#20242c]">
                          {card.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {statusMessage ? (
                <div
                  className={`mb-6 rounded-[1.4rem] border px-4 py-3 text-sm font-medium ${
                    statusTone === "success"
                      ? "border-[#1E464F]/10 bg-[#1E464F]/8 text-[var(--color-primary)]"
                      : "border-[#C27068]/20 bg-[#C27068]/10 text-[#8f5752]"
                  }`}
                >
                  {statusMessage}
                </div>
              ) : null}

              {children}
            </div>
          </div>
        </div>

        <aside className="order-2 hidden border-s border-black/5 bg-white/86 px-5 py-6 md:sticky md:top-0 md:col-span-2 md:flex md:h-screen md:flex-col">
          <div className="pb-8">
            <p className="text-[1.65rem] font-black tracking-tight text-[#141414]">ضمة</p>
            <p className="mt-1 text-sm text-[#8a8f98]">Content control panel</p>
          </div>

          <div className="space-y-6" dir="rtl">
            <div>
              <p className="mb-3 px-2 text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                المحتوى
              </p>
              <div className="space-y-1.5">
                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin?tab=works"
                >
                  <span className="flex items-center gap-3">
                    <BriefcaseBusiness size={16} />
                    الأعمال
                  </span>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#eef1f5] px-1.5 text-xs font-bold text-[#636b77]">
                    {content.works.length}
                  </span>
                </Link>
                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin?tab=team"
                >
                  <span className="flex items-center gap-3">
                    <Users size={16} />
                    الفريق
                  </span>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#eef1f5] px-1.5 text-xs font-bold text-[#636b77]">
                    {content.teamGroups.reduce((total, group) => total + group.members.length, 0)}
                  </span>
                </Link>
                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin?tab=blog"
                >
                  <span className="flex items-center gap-3">
                    <BookText size={16} />
                    التدوينات
                  </span>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#eef1f5] px-1.5 text-xs font-bold text-[#636b77]">
                    {content.blogPosts.length}
                  </span>
                </Link>
                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin?tab=testimonials"
                >
                  <span className="flex items-center gap-3">
                    <BookText size={16} />
                    الشهادات
                  </span>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#eef1f5] px-1.5 text-xs font-bold text-[#636b77]">
                    {content.testimonials.length}
                  </span>
                </Link>
                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin/users"
                >
                  <span className="flex items-center gap-3">
                    <Users size={16} />
                    المستخدمين
                  </span>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#eef1f5] px-1.5 text-xs font-bold text-[#636b77]">
                    {content.users.length}
                  </span>
                </Link>

                <div className="space-y-2">
                  <Link
                    className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold transition ${
                      isStoreActive
                        ? "bg-[#17181b] text-white shadow-[0_16px_30px_rgba(17,24,39,0.16)]"
                        : "text-[#3a4352] hover:bg-black/4"
                    }`}
                    href="/admin/store"
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingBag size={16} />
                      المتجر
                    </span>
                    <span
                      className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
                        isStoreActive
                          ? "bg-white/14 text-white"
                          : "bg-[#eef1f5] text-[#636b77]"
                      }`}
                    >
                      {content.storeProducts.length}
                    </span>
                  </Link>

                  <div className="ms-4 rounded-[1.4rem] border border-black/5 bg-[#fcfcfd] p-2">
                    <SidebarSubLink
                      active={activeSection === "dashboard"}
                      href="/admin/store"
                      icon={<ShoppingBag size={15} />}
                      label="إدارة المتجر"
                    />
                    <SidebarSubLink
                      active={activeSection === "categories"}
                      href="/admin/store/categories"
                      icon={<LayoutGrid size={15} />}
                      label="التصنيفات"
                    />
                    <SidebarSubLink
                      active={activeSection === "products"}
                      href="/admin/store/products"
                      icon={<Package size={15} />}
                      label="المنتجات"
                    />
                    <SidebarSubLink
                      active={activeSection === "orders"}
                      href="/admin/store/orders"
                      icon={<ReceiptText size={15} />}
                      label="الطلبات"
                    />
                    <SidebarSubLink
                      active={activeSection === "settings"}
                      href="/admin/store/settings"
                      icon={<Settings2 size={15} />}
                      label="إعدادات المتجر"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-3 px-2 text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                النظام
              </p>
              <div className="space-y-1.5">
                <Link
                  className="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/"
                  target="_blank"
                >
                  <ExternalLink size={16} />
                  عرض الموقع
                </Link>
                <button
                  className="flex w-full items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={!onReset}
                  onClick={onReset}
                  type="button"
                >
                  <Sparkles size={16} />
                  استعادة النسخة المحفوظة
                </button>
              </div>
            </div>
          </div>

          <div className="mt-auto space-y-3" dir="rtl">
            <div className="rounded-[1.6rem] border border-black/5 bg-[#fcfcfd] p-4">
              <p className="text-sm font-black text-[#20242c]">المستخدم الحالي</p>
              <p className="mt-2 text-sm leading-7 text-[#8a8f98]">
                {currentUser.name} مسجل الدخول بصلاحية {getAdminRoleLabel(currentUser.role, locale)}.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <div className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-[#9ca3af]">
      <svg fill="none" height="18" viewBox="0 0 24 24" width="18">
        <path
          d="m21 21-4.34-4.34"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <circle
          cx="11"
          cy="11"
          r="8"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

function SidebarSubLink({
  active,
  href,
  icon,
  label,
}: {
  active: boolean;
  href: string;
  icon: ReactNode;
  label: string;
}) {
  if (active) {
    return (
      <span className="flex w-full items-center gap-3 rounded-full bg-[#17181b] px-3 py-2.5 text-sm font-semibold text-white">
        {icon}
        {label}
      </span>
    );
  }

  return (
    <Link
      className="flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
      href={href}
    >
      {icon}
      {label}
    </Link>
  );
}
