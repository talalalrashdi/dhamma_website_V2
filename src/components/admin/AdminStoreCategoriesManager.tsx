"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import { useMemo, useRef, useState, useTransition } from "react";

import { Field, TextArea, TextInput } from "@/components/admin/AdminFormFields";
import { GradientEditor } from "@/components/admin/GradientEditor";
import { AdminStoreShell } from "@/components/admin/AdminStoreShell";
import { useRouter } from "@/i18n/navigation";
import {
  type ManagedAdminUser,
  type ManagedContent,
  type ManagedStoreCategory,
} from "@/lib/cms-types";
import { type AppLocale } from "@/lib/site-data";

type StatusTone = "error" | "success";

type AdminStoreCategoriesManagerProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  locale: AppLocale;
};

function createLocalizedText(value = "") {
  return {
    ar: value,
    en: value,
  };
}

function createStoreCategoryDraft(index: number): ManagedStoreCategory {
  return {
    accent: "from-[#1E464F] via-[#455D65] to-[#EACF9B]",
    description: createLocalizedText("وصف مختصر للتصنيف."),
    slug: `store-category-${index + 1}`,
    title: createLocalizedText("تصنيف جديد"),
  };
}

function getDisplayLabel(value: { ar: string; en: string }) {
  return value.ar || value.en || "بدون عنوان";
}

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

export function AdminStoreCategoriesManager({
  currentUser,
  initialContent,
  locale,
}: AdminStoreCategoriesManagerProps) {
  const router = useRouter();
  const initialSnapshot = useRef(structuredClone(initialContent));
  const [content, setContent] = useState(() => structuredClone(initialContent));
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();

  const selectedCategory =
    content.storeCategories[selectedCategoryIndex] ?? content.storeCategories[0] ?? null;
  const selectedCategoryUsage = selectedCategory
    ? content.storeProducts.filter((product) => product.category === selectedCategory.slug).length
    : 0;
  const canDeleteSelectedCategory =
    Boolean(selectedCategory) &&
    content.storeCategories.length > 1 &&
    selectedCategoryUsage === 0;

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return content.storeCategories;
    }

    return content.storeCategories.filter((category) =>
      [
        category.slug,
        category.title.ar,
        category.title.en,
        category.description.ar,
        category.description.en,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [content.storeCategories, searchQuery]);

  const hasChanges = useMemo(() => {
    return JSON.stringify(content) !== JSON.stringify(initialSnapshot.current);
  }, [content]);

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
      const duplicatedSlug = content.storeCategories.find((category, index) => {
        return (
          content.storeCategories.findIndex((candidate) => candidate.slug === category.slug) !==
          index
        );
      });

      if (duplicatedSlug) {
        showStatus("يوجد أكثر من تصنيف بنفس الرابط المختصر.", "error");
        return;
      }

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
        showStatus(payload?.message ?? "تعذر حفظ تصنيفات المتجر.", "error");
        return;
      }

      const nextContent = payload.content;
      initialSnapshot.current = structuredClone(nextContent);
      setContent(nextContent);
      setSelectedCategoryIndex((current) =>
        Math.min(current, Math.max(nextContent.storeCategories.length - 1, 0)),
      );
      showStatus("تم حفظ تصنيفات المتجر بنجاح.", "success");
      router.refresh();
    });
  };

  const resetChanges = () => {
    const snapshot = structuredClone(initialSnapshot.current);
    setContent(snapshot);
    setSelectedCategoryIndex(0);
    showStatus("تمت استعادة النسخة المحفوظة.", "success");
  };

  const addCategory = () => {
    updateContent((draft) => {
      draft.storeCategories.unshift(createStoreCategoryDraft(draft.storeCategories.length));
    });
    setSelectedCategoryIndex(0);
  };

  const removeSelectedCategory = () => {
    if (!selectedCategory || !canDeleteSelectedCategory) {
      return;
    }

    updateContent((draft) => {
      draft.storeCategories.splice(selectedCategoryIndex, 1);
    });
    setSelectedCategoryIndex((current) => Math.max(current - 1, 0));
  };

  return (
    <AdminStoreShell
      activeSection="categories"
      content={content}
      currentUser={currentUser}
      description="اعرض جميع تصنيفات المتجر الحالية وأضف تصنيفات جديدة ثم عدّل أسماءها ووصفها وهويتها اللونية."
      headerActions={
        <>
          <button
            className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.14)] transition hover:-translate-y-[1px] hover:brightness-105"
            onClick={addCategory}
            type="button"
          >
            <Plus size={15} />
            إضافة تصنيف
          </button>
          <button
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/6 bg-white text-[#3a4352] transition hover:border-[#17181b] hover:text-[#17181b] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSaving}
            onClick={saveContent}
            type="button"
          >
            <Save size={16} />
          </button>
        </>
      }
      locale={locale}
      onReset={hasChanges ? resetChanges : undefined}
      onSearchChange={setSearchQuery}
      searchPlaceholder="ابحث داخل تصنيفات المتجر"
      searchQuery={searchQuery}
      statusMessage={statusMessage}
      statusTone={statusTone}
      summaryCards={[
        { label: "إجمالي التصنيفات", value: content.storeCategories.length },
        { label: "منتجات التصنيف", value: selectedCategoryUsage },
        { label: "حالة الحفظ", value: hasChanges ? "غير محفوظ" : "محفوظ" },
      ]}
      title="تصنيفات المتجر"
    >
      <div className="grid gap-6 md:grid-cols-12">
        <div className={`${panelClassName()} md:col-span-3`}>
          <div>
            <p className="text-lg font-black">جميع التصنيفات</p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              اختر تصنيفًا من القائمة أو أضف تصنيفًا جديدًا.
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {filteredCategories.map((category) => {
              const index = content.storeCategories.findIndex((item) => item.slug === category.slug);
              const isActive = selectedCategoryIndex === index;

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
                    <p className="text-base font-black">{getDisplayLabel(category.title)}</p>
                    <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                      {content.storeProducts.filter((product) => product.category === category.slug).length}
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

        <div className={`${panelClassName()} md:col-span-9`}>
          {selectedCategory ? (
            <>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-2xl font-black">تحرير التصنيف</p>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    حدّث الاسم والوصف والرابط المختصر والتدرج اللوني لهذا التصنيف.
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
                  لا يمكن حذف هذا التصنيف إذا كان مرتبطًا بمنتجات حالية أو إذا كان آخر تصنيف متبقٍ.
                </div>
              ) : null}

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <Field label="اسم التصنيف بالعربية">
                  <TextInput
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeCategories[selectedCategoryIndex].title.ar = value;
                      })
                    }
                    value={selectedCategory.title.ar}
                  />
                </Field>
                <Field label="اسم التصنيف بالإنجليزية">
                  <TextInput
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeCategories[selectedCategoryIndex].title.en = value;
                      })
                    }
                    value={selectedCategory.title.en}
                  />
                </Field>
                <Field label="الرابط المختصر">
                  <TextInput
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeCategories[selectedCategoryIndex].slug = value.trim();
                      })
                    }
                    value={selectedCategory.slug}
                  />
                </Field>
                <Field label="التدرج اللوني">
                  <GradientEditor
                    mode="work"
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeCategories[selectedCategoryIndex].accent = value;
                      })
                    }
                    value={selectedCategory.accent}
                  />
                </Field>
                <Field className="md:col-span-2" label="الوصف بالعربية">
                  <TextArea
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeCategories[selectedCategoryIndex].description.ar = value;
                      })
                    }
                    rows={4}
                    value={selectedCategory.description.ar}
                  />
                </Field>
                <Field className="md:col-span-2" label="الوصف بالإنجليزية">
                  <TextArea
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeCategories[selectedCategoryIndex].description.en = value;
                      })
                    }
                    rows={4}
                    value={selectedCategory.description.en}
                  />
                </Field>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </AdminStoreShell>
  );
}
