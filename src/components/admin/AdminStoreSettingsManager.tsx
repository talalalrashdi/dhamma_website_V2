"use client";

import { Save } from "lucide-react";
import { useMemo, useRef, useState, useTransition } from "react";

import { Field, TextArea, TextInput } from "@/components/admin/AdminFormFields";
import { AdminStoreShell } from "@/components/admin/AdminStoreShell";
import { useRouter } from "@/i18n/navigation";
import { type ManagedAdminUser, type ManagedContent } from "@/lib/cms-types";
import { type AppLocale } from "@/lib/site-data";

type StatusTone = "error" | "success";

type AdminStoreSettingsManagerProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  locale: AppLocale;
};

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

export function AdminStoreSettingsManager({
  currentUser,
  initialContent,
  locale,
}: AdminStoreSettingsManagerProps) {
  const router = useRouter();
  const initialSnapshot = useRef(structuredClone(initialContent));
  const [content, setContent] = useState(() => structuredClone(initialContent));
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();

  const settings = content.storeSettings;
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
        showStatus(payload?.message ?? "تعذر حفظ إعدادات المتجر.", "error");
        return;
      }

      const nextContent = payload.content;
      initialSnapshot.current = structuredClone(nextContent);
      setContent(nextContent);
      showStatus("تم حفظ إعدادات المتجر بنجاح.", "success");
      router.refresh();
    });
  };

  const resetChanges = () => {
    const snapshot = structuredClone(initialSnapshot.current);
    setContent(snapshot);
    showStatus("تمت استعادة النسخة المحفوظة.", "success");
  };

  return (
    <AdminStoreShell
      activeSection="settings"
      content={content}
      currentUser={currentUser}
      description="عدّل عنوان المتجر ووصفه ورسوم التوصيل ووسائل التواصل المستخدمة داخل تجربة الشراء."
      headerActions={
        <button
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/6 bg-white text-[#3a4352] transition hover:border-[#17181b] hover:text-[#17181b] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSaving}
          onClick={saveContent}
          type="button"
        >
          <Save size={16} />
        </button>
      }
      locale={locale}
      onReset={hasChanges ? resetChanges : undefined}
      statusMessage={statusMessage}
      statusTone={statusTone}
      summaryCards={[
        { label: "رسوم التوصيل", value: `${settings.defaultDeliveryFee.toFixed(2)} ر.ع.` },
        { label: "بريد الدعم", value: settings.supportEmail },
        { label: "عدد المنتجات", value: content.storeProducts.length },
      ]}
      title="إعدادات المتجر"
    >
      <div className={panelClassName()}>
        <div>
          <p className="text-2xl font-black">الإعدادات العامة</p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            حدّث النصوص الأساسية ورسوم التوصيل وبيانات التواصل التي يستخدمها مسار المتجر والـ checkout.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Field label="عنوان المتجر بالعربية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.title.ar = value;
                })
              }
              value={settings.title.ar}
            />
          </Field>
          <Field label="عنوان المتجر بالإنجليزية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.title.en = value;
                })
              }
              value={settings.title.en}
            />
          </Field>
          <Field className="md:col-span-2" label="وصف المتجر بالعربية">
            <TextArea
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.description.ar = value;
                })
              }
              rows={4}
              value={settings.description.ar}
            />
          </Field>
          <Field className="md:col-span-2" label="وصف المتجر بالإنجليزية">
            <TextArea
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.description.en = value;
                })
              }
              rows={4}
              value={settings.description.en}
            />
          </Field>
          <Field label="رسوم التوصيل الافتراضية">
            <TextInput
              min={0}
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.defaultDeliveryFee =
                    Number.parseFloat(value || "0") || 0;
                })
              }
              step={0.01}
              type="number"
              value={settings.defaultDeliveryFee}
            />
          </Field>
          <Field label="هاتف الدعم">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.supportPhone = value;
                })
              }
              value={settings.supportPhone}
            />
          </Field>
          <Field label="بريد الدعم">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.supportEmail = value;
                })
              }
              type="email"
              value={settings.supportEmail}
            />
          </Field>
          <Field label="تسمية الاستلام بالعربية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.pickupLabel.ar = value;
                })
              }
              value={settings.pickupLabel.ar}
            />
          </Field>
          <Field label="تسمية الاستلام بالإنجليزية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.pickupLabel.en = value;
                })
              }
              value={settings.pickupLabel.en}
            />
          </Field>
          <Field label="تسمية التوصيل بالعربية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.deliveryLabel.ar = value;
                })
              }
              value={settings.deliveryLabel.ar}
            />
          </Field>
          <Field label="تسمية التوصيل بالإنجليزية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeSettings.deliveryLabel.en = value;
                })
              }
              value={settings.deliveryLabel.en}
            />
          </Field>
        </div>
      </div>
    </AdminStoreShell>
  );
}
