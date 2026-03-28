import { ShieldCheck } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getLocalePath } from "@/lib/locale-path";
import { createMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/site-data";

export const dynamic = "force-dynamic";

interface AdminLoginPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AdminLoginPageProps) {
  const { locale } = await params;

  return createMetadata(
    isLocale(locale) ? locale : "ar",
    locale === "en" ? "Admin Login" : "تسجيل دخول الإدارة",
  );
}

export default async function AdminLoginPage({
  params,
}: AdminLoginPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  if (await isAdminAuthenticated()) {
    redirect(getLocalePath(locale, "/admin"));
  }

  return (
    <main
      className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.24),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(194,112,104,0.16),transparent_24%),linear-gradient(180deg,#10262c_0%,#17363d_34%,#1E464F_100%)] px-4 py-10 text-white md:px-6 lg:px-8"
      dir="rtl"
    >
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-semibold text-white/84">
            <ShieldCheck size={16} />
            مساحة داخلية لإدارة الموقع
          </div>
          <div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.1] md:text-6xl">
              محتوى الموقع تحت سيطرة المدير، من لوحة واحدة.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">
              أدر الأعمال، الفريق، التدوينات، والشهادات، ثم دع الموقع نفسه يقرأ
              التغييرات مباشرة من المصدر الجديد.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.8rem] border border-white/10 bg-white/8 p-5 backdrop-blur-md">
              <p className="text-lg font-black">تحرير مباشر</p>
              <p className="mt-2 text-sm leading-7 text-white/68">
                إضافة وتعديل وحذف مع حفظ فعلي في مصدر محتوى واحد.
              </p>
            </div>
            <div className="rounded-[1.8rem] border border-white/10 bg-white/8 p-5 backdrop-blur-md">
              <p className="text-lg font-black">انعكاس فوري</p>
              <p className="mt-2 text-sm leading-7 text-white/68">
                التغييرات تظهر في الصفحة الرئيسية، الأعمال، المدونة، والفريق.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <AdminLoginForm locale={locale} />
        </div>
      </div>
    </main>
  );
}
