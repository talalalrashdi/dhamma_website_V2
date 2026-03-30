"use client";

import {
  Bell,
  BookText,
  BriefcaseBusiness,
  ChevronDown,
  ExternalLink,
  LayoutGrid,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Search,
  Settings2,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { type ReactNode, useMemo, useRef, useState, useTransition } from "react";

import { AdminProfileMenu } from "@/components/admin/AdminProfileMenu";
import { Link, useRouter } from "@/i18n/navigation";
import { GradientEditor } from "@/components/admin/GradientEditor";
import { getAdminRoleLabel } from "@/lib/admin-users";
import { type AppLocale } from "@/lib/site-data";
import {
  type ManagedAdminUser,
  type ManagedContent,
  type ManagedWorkCategory,
} from "@/lib/cms-types";

type AdminWorkCategoriesManagerProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  locale: AppLocale;
};

type StatusTone = "error" | "success";

function createLocalizedText(value = "") {
  return {
    ar: value,
    en: value,
  };
}

function createWorkCategoryDraft(index: number): ManagedWorkCategory {
  return {
    accent: "from-[#1E464F] via-[#455D65] to-[#EACF9B]",
    description: createLocalizedText("وصف مختصر للتصنيف."),
    offerings: {
      ar: ["خدمة جديدة"],
      en: ["New offering"],
    },
    slug: `new-work-category-${index + 1}`,
    slogan: createLocalizedText("شعار قصير للتصنيف."),
    title: createLocalizedText("تصنيف جديد"),
  };
}

function getDisplayLabel(value: { ar: string; en: string }) {
  return value.ar || value.en || "بدون عنوان";
}

function parseLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

function softPanelClassName(extra = "") {
  return `rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4 ${extra}`.trim();
}

export function AdminWorkCategoriesManager({
  currentUser,
  initialContent,
  locale,
}: AdminWorkCategoriesManagerProps) {
  const router = useRouter();
  const initialSnapshot = useRef(structuredClone(initialContent));
  const [content, setContent] = useState(() => structuredClone(initialContent));
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();
  const [isLoggingOut, startLoggingOut] = useTransition();

  const hasChanges = useMemo(() => {
    return JSON.stringify(content) !== JSON.stringify(initialSnapshot.current);
  }, [content]);

  const selectedCategory =
    content.workCategories[selectedCategoryIndex] ?? content.workCategories[0] ?? null;
  const selectedCategoryUsage = selectedCategory
    ? content.works.filter((work) => work.category === selectedCategory.slug).length
    : 0;
  const canDeleteSelectedCategory =
    Boolean(selectedCategory) &&
    content.workCategories.length > 1 &&
    selectedCategoryUsage === 0;

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return content.workCategories;
    }

    return content.workCategories.filter((category) => {
      return [
        category.slug,
        category.title.ar,
        category.title.en,
        category.description.ar,
        category.description.en,
      ].some((value) => value.toLowerCase().includes(query));
    });
  }, [content.workCategories, searchQuery]);

  const updateContent = (recipe: (draft: ManagedContent) => void) => {
    setContent((current) => {
      const next = structuredClone(current);
      recipe(next);
      return next;
    });
  };

  const showStatus = (message: string, tone: StatusTone) => {
    setStatusMessage(message);
    setStatusTone(tone);
  };

  const saveContent = () => {
    startSaving(async () => {
      showStatus("", "success");

      const response = await fetch("/api/admin/content", {
        body: JSON.stringify(content),
        headers: {
          "Content-Type": "application/json",
        },
        method: "PUT",
      });

      const payload = (await response.json().catch(() => null)) as
        | { content?: ManagedContent; message?: string }
        | null;

      if (!response.ok || !payload?.content) {
        showStatus(payload?.message ?? "تعذر حفظ التغييرات.", "error");
        return;
      }

      const nextContent = payload.content;

      initialSnapshot.current = structuredClone(nextContent);
      setContent(nextContent);
      setSelectedCategoryIndex((current) =>
        Math.min(current, Math.max(nextContent.workCategories.length - 1, 0)),
      );
      showStatus("تم حفظ تصنيفات الأعمال بنجاح.", "success");
      router.refresh();
    });
  };

  const resetChanges = () => {
    const snapshot = structuredClone(initialSnapshot.current);
    setContent(snapshot);
    setSelectedCategoryIndex(0);
    showStatus("تمت استعادة النسخة المحفوظة.", "success");
  };

  const logout = () => {
    startLoggingOut(async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    });
  };

  const addCategory = () => {
    const nextIndex = content.workCategories.length;
    updateContent((draft) => {
      draft.workCategories.unshift(createWorkCategoryDraft(nextIndex));
    });
    setSelectedCategoryIndex(0);
  };

  const removeSelectedCategory = () => {
    if (!selectedCategory || !canDeleteSelectedCategory) {
      return;
    }

    updateContent((draft) => {
      draft.workCategories.splice(selectedCategoryIndex, 1);
    });
    setSelectedCategoryIndex((current) => Math.max(current - 1, 0));
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] text-[#161616]" dir="ltr">
      <div className="grid min-h-screen md:grid-cols-12">
        <div className="order-1 min-w-0 md:col-span-10">
          <div className="sticky top-0 z-20 border-b border-black/5 bg-[#f5f6fa]/88 backdrop-blur-xl">
            <div className="px-4 py-4 md:px-6 lg:px-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full max-w-xl" dir="rtl">
                  <Search
                    className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-[#9ca3af]"
                    size={18}
                  />
                  <input
                    className="h-14 w-full rounded-full border border-black/6 bg-white px-5 pe-12 text-sm outline-none transition placeholder:text-[#9ca3af] focus:border-[var(--color-primary)]"
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="ابحث داخل تصنيفات الأعمال"
                    value={searchQuery}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3" dir="rtl">
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.14)] transition hover:-translate-y-[1px] hover:brightness-105"
                    onClick={addCategory}
                    type="button"
                  >
                    <Plus size={15} />
                    إضافة تصنيف جديد
                    <ChevronDown size={15} />
                  </button>
                  <button
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/6 bg-white text-[#3a4352] transition hover:border-[#17181b] hover:text-[#17181b] disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isSaving}
                    onClick={saveContent}
                    type="button"
                  >
                    <Save size={16} />
                  </button>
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
                      <span>الأعمال</span>
                      <span>/</span>
                      <span className="font-semibold text-[#20242c]">تصنيف الأعمال</span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-[#fcfcfd] px-3 py-1.5 text-xs font-semibold text-[#7d8694]">
                      {locale === "ar" ? "الواجهة العربية" : "English interface"}
                    </div>
                    <h1 className="mt-3 text-2xl font-black text-[#17181b] md:text-[2.15rem]">
                      إدارة تصنيفات الأعمال
                    </h1>
                    <p className="mt-2 text-sm leading-7 text-[#8a8f98] md:text-base">
                      اعرض جميع التصنيفات الحالية وأضف تصنيفًا جديدًا، ثم حدّث العناوين والوصف والخدمات المرتبطة به.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[28rem]">
                    <div className={softPanelClassName("px-4 py-3")}>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                        إجمالي التصنيفات
                      </p>
                      <p className="mt-2 text-lg font-black text-[#20242c]">
                        {content.workCategories.length}
                      </p>
                    </div>
                    <div className={softPanelClassName("px-4 py-3")}>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                        أعمال التصنيف المحدد
                      </p>
                      <p className="mt-2 text-lg font-black text-[#20242c]">
                        {selectedCategoryUsage}
                      </p>
                    </div>
                    <div className={softPanelClassName("px-4 py-3")}>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                        حالة الحفظ
                      </p>
                      <p className="mt-2 text-lg font-black text-[#20242c]">
                        {hasChanges ? "تعديلات غير محفوظة" : "كل شيء محفوظ"}
                      </p>
                    </div>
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

              <div className="grid gap-6 md:grid-cols-[22rem,minmax(0,1fr)]">
                <div className={panelClassName()}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-black">جميع التصنيفات</p>
                      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                        اختر تصنيفًا من القائمة أو أنشئ واحدًا جديدًا.
                      </p>
                    </div>
                    <button
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                      onClick={addCategory}
                      type="button"
                    >
                      <Plus size={15} />
                      إضافة تصنيف
                    </button>
                  </div>

                  <div className="mt-5 space-y-3">
                    {filteredCategories.map((category) => {
                      const index = content.workCategories.findIndex(
                        (item) => item.slug === category.slug,
                      );
                      const isActive = selectedCategoryIndex === index;
                      const worksCount = content.works.filter(
                        (work) => work.category === category.slug,
                      ).length;

                      return (
                        <button
                          className={`w-full rounded-[1.5rem] border px-4 py-4 text-start transition ${
                            isActive
                              ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                              : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                          }`}
                          key={category.slug}
                          onClick={() => setSelectedCategoryIndex(index)}
                          type="button"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-base font-black">
                              {getDisplayLabel(category.title)}
                            </p>
                            <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                              {worksCount}
                            </span>
                          </div>
                          <p className="mt-2 line-clamp-2 text-sm leading-7 text-[var(--color-text-muted)]">
                            {getDisplayLabel(category.description)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={panelClassName()}>
                  {selectedCategory ? (
                    <>
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div>
                          <p className="text-2xl font-black">تحرير التصنيف</p>
                          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                            عدّل الاسم والشعار والوصف والخدمات المرتبطة بهذا التصنيف.
                          </p>
                        </div>
                        <button
                          className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={!canDeleteSelectedCategory}
                          onClick={removeSelectedCategory}
                          type="button"
                        >
                          <Trash2 size={15} />
                          حذف التصنيف
                        </button>
                      </div>

                      {!canDeleteSelectedCategory ? (
                        <div className="mt-5 rounded-[1.35rem] border border-black/5 bg-[#fcfcfd] px-4 py-3 text-sm text-[#8a8f98]">
                          لا يمكن حذف هذا التصنيف إذا كان مرتبطًا بأعمال حالية أو إذا كان آخر تصنيف متبقٍ.
                        </div>
                      ) : null}

                      <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <Field label="اسم التصنيف بالعربية">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].title.ar = value;
                              })
                            }
                            value={selectedCategory.title.ar}
                          />
                        </Field>
                        <Field label="اسم التصنيف بالإنجليزية">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].title.en = value;
                              })
                            }
                            value={selectedCategory.title.en}
                          />
                        </Field>
                        <Field label="الرابط المختصر">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].slug = value;
                              })
                            }
                            value={selectedCategory.slug}
                          />
                        </Field>
                        <Field label="تدرج اللون">
                          <GradientEditor
                            mode="work"
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].accent = value;
                              })
                            }
                            value={selectedCategory.accent}
                          />
                        </Field>
                        <Field className="md:col-span-2" label="الشعار بالعربية">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].slogan.ar = value;
                              })
                            }
                            value={selectedCategory.slogan.ar}
                          />
                        </Field>
                        <Field className="md:col-span-2" label="الشعار بالإنجليزية">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].slogan.en = value;
                              })
                            }
                            value={selectedCategory.slogan.en}
                          />
                        </Field>
                        <Field className="md:col-span-2" label="وصف التصنيف بالعربية">
                          <TextArea
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].description.ar = value;
                              })
                            }
                            rows={4}
                            value={selectedCategory.description.ar}
                          />
                        </Field>
                        <Field className="md:col-span-2" label="وصف التصنيف بالإنجليزية">
                          <TextArea
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].description.en = value;
                              })
                            }
                            rows={4}
                            value={selectedCategory.description.en}
                          />
                        </Field>
                        <Field hint="اكتب كل عنصر في سطر مستقل." label="الخدمات بالعربية">
                          <TextArea
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].offerings.ar =
                                  parseLines(value);
                              })
                            }
                            rows={6}
                            value={selectedCategory.offerings.ar.join("\n")}
                          />
                        </Field>
                        <Field hint="Write one offering per line." label="الخدمات بالإنجليزية">
                          <TextArea
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.workCategories[selectedCategoryIndex].offerings.en =
                                  parseLines(value);
                              })
                            }
                            rows={6}
                            value={selectedCategory.offerings.en.join("\n")}
                          />
                        </Field>
                      </div>
                    </>
                  ) : (
                    <EmptyState
                      actionLabel="إضافة أول تصنيف"
                      onAction={addCategory}
                      title="لا توجد تصنيفات أعمال بعد"
                    />
                  )}
                </div>
              </div>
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
                <div className="space-y-2">
                  <Link
                    className="flex w-full items-center justify-between rounded-full bg-[#17181b] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.16)] transition"
                    href="/admin"
                  >
                    <span className="flex items-center gap-3">
                      <BriefcaseBusiness size={16} />
                      الأعمال
                    </span>
                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-white/14 px-1.5 text-xs font-bold text-white">
                      {content.works.length}
                    </span>
                  </Link>
                  <div className="ms-4 rounded-[1.4rem] border border-black/5 bg-[#fcfcfd] p-2">
                    <span className="flex w-full items-center gap-3 rounded-full bg-[#17181b] px-3 py-2.5 text-sm font-semibold text-white">
                      <LayoutGrid size={15} />
                      تصنيف الأعمال
                    </span>
                  </div>
                </div>

                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin"
                >
                  <span className="flex items-center gap-3">
                    <Users size={16} />
                    الفريق
                  </span>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#eef1f5] px-1.5 text-xs font-bold text-[#636b77]">
                    {content.teamGroups.reduce((total, group) => total + group.members.length, 0)}
                  </span>
                </Link>
                <div className="ms-4 rounded-[1.4rem] border border-black/5 bg-[#fcfcfd] p-2">
                  <Link
                    className="flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                    href="/admin/team-groups"
                  >
                    <LayoutGrid size={15} />
                    الأقسام
                  </Link>
                </div>
                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin"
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
                  href="/admin"
                >
                  <span className="flex items-center gap-3">
                    <MessageSquareQuote size={16} />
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
              </div>
            </div>
            <div className="space-y-1.5">
              <Link
                className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                href="/admin/store"
              >
                <span className="flex items-center gap-3">
                  <ShoppingBag size={16} />
                  المتجر
                </span>
                <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#eef1f5] px-1.5 text-xs font-bold text-[#636b77]">
                  {content.storeProducts.length}
                </span>
              </Link>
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
                  className="flex w-full items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  disabled={!hasChanges || isSaving}
                  onClick={resetChanges}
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
            <button
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d5d9e2] bg-white px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:border-[#17181b] hover:text-[#17181b] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isLoggingOut}
              onClick={logout}
              type="button"
            >
              <LogOut size={16} />
              {isLoggingOut ? "جارٍ الخروج..." : "تسجيل الخروج"}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function EmptyState({
  actionLabel,
  onAction,
  title,
}: {
  actionLabel: string;
  onAction: () => void;
  title: string;
}) {
  return (
    <div className="flex min-h-[22rem] flex-col items-center justify-center rounded-[1.8rem] border border-dashed border-[var(--color-border)] bg-white/55 px-6 py-10 text-center">
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary)]/8 text-[var(--color-primary)]">
        <LayoutGrid size={26} />
      </span>
      <p className="mt-5 text-2xl font-black">{title}</p>
      <button
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        onClick={onAction}
        type="button"
      >
        <Plus size={15} />
        {actionLabel}
      </button>
    </div>
  );
}

function Field({
  children,
  className = "",
  hint,
  label,
}: {
  children: ReactNode;
  className?: string;
  hint?: string;
  label: string;
}) {
  return (
    <label className={`block space-y-2 ${className}`.trim()}>
      <span className="text-sm font-semibold">{label}</span>
      {children}
      {hint ? (
        <span className="block text-xs leading-6 text-[var(--color-text-muted)]">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

function TextInput({
  onChange,
  value,
}: {
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <input
      className="w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] dark:bg-white/5"
      onChange={(event) => onChange(event.target.value)}
      value={value}
    />
  );
}

function TextArea({
  onChange,
  rows = 4,
  value,
}: {
  onChange: (value: string) => void;
  rows?: number;
  value: string;
}) {
  return (
    <textarea
      className="min-h-[8rem] w-full resize-y rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] dark:bg-white/5"
      onChange={(event) => onChange(event.target.value)}
      rows={rows}
      value={value}
    />
  );
}
