"use client";

import { Save } from "lucide-react";
import { useMemo, useRef, useState, useTransition } from "react";

import { Field, SelectInput, TextArea } from "@/components/admin/AdminFormFields";
import { AdminStoreShell } from "@/components/admin/AdminStoreShell";
import { useRouter } from "@/i18n/navigation";
import {
  type ManagedAdminUser,
  type ManagedContent,
  type ManagedStoreOrderStatus,
} from "@/lib/cms-types";
import { type AppLocale } from "@/lib/site-data";

type StatusTone = "error" | "success";

type AdminStoreOrdersManagerProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  locale: AppLocale;
};

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

function getOrderStatusLabel(status: ManagedStoreOrderStatus) {
  switch (status) {
    case "processing":
      return "قيد المعالجة";
    case "fulfilled":
      return "مكتمل";
    case "cancelled":
      return "ملغي";
    default:
      return "جديد";
  }
}

export function AdminStoreOrdersManager({
  currentUser,
  initialContent,
  locale,
}: AdminStoreOrdersManagerProps) {
  const router = useRouter();
  const initialSnapshot = useRef(structuredClone(initialContent));
  const [content, setContent] = useState(() => structuredClone(initialContent));
  const [selectedOrderIndex, setSelectedOrderIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();

  const selectedOrder = content.storeOrders[selectedOrderIndex] ?? content.storeOrders[0] ?? null;
  const hasChanges = useMemo(() => {
    return JSON.stringify(content) !== JSON.stringify(initialSnapshot.current);
  }, [content]);

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return content.storeOrders.map((order, index) => ({ index, order }));
    }

    return content.storeOrders
      .map((order, index) => ({ index, order }))
      .filter(({ order }) =>
        [
          order.id,
          order.customer.name,
          order.customer.email,
          order.customer.phone,
          order.shipping.address?.city ?? "",
          order.shipping.address?.region ?? "",
        ].some((value) => value.toLowerCase().includes(query)),
      );
  }, [content.storeOrders, searchQuery]);

  const pendingOrders = content.storeOrders.filter((order) => order.status === "pending").length;
  const totalRevenue = content.storeOrders.reduce((sum, order) => sum + order.total, 0);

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
        showStatus(payload?.message ?? "تعذر حفظ الطلبات.", "error");
        return;
      }

      const nextContent = payload.content;
      initialSnapshot.current = structuredClone(nextContent);
      setContent(nextContent);
      setSelectedOrderIndex((current) =>
        Math.min(current, Math.max(nextContent.storeOrders.length - 1, 0)),
      );
      showStatus("تم حفظ الطلبات بنجاح.", "success");
      router.refresh();
    });
  };

  const resetChanges = () => {
    const snapshot = structuredClone(initialSnapshot.current);
    setContent(snapshot);
    setSelectedOrderIndex(0);
    showStatus("تمت استعادة النسخة المحفوظة.", "success");
  };

  const dateFormatter = new Intl.DateTimeFormat(locale === "ar" ? "ar-OM" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <AdminStoreShell
      activeSection="orders"
      content={content}
      currentUser={currentUser}
      description="استعرض الطلبات الواردة من المتجر، تابع حالتها، وراجع بيانات العميل والشحن والملاحظات الداخلية."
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
      onSearchChange={setSearchQuery}
      searchPlaceholder="ابحث داخل الطلبات"
      searchQuery={searchQuery}
      statusMessage={statusMessage}
      statusTone={statusTone}
      summaryCards={[
        { label: "إجمالي الطلبات", value: content.storeOrders.length },
        { label: "طلبات جديدة", value: pendingOrders },
        { label: "إجمالي الإيراد", value: `${totalRevenue.toFixed(2)} ر.ع.` },
      ]}
      title="إدارة الطلبات"
    >
      <div className="grid gap-6 md:grid-cols-12">
        <div className={`${panelClassName()} md:col-span-4`}>
          <div>
            <p className="text-lg font-black">جميع الطلبات</p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              اختر طلبًا من القائمة لعرض تفاصيله وتحديث حالته.
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {filteredOrders.map(({ index, order }) => {
              const isActive = selectedOrderIndex === index;

              return (
                <button
                  className={`w-full rounded-[1.5rem] border px-4 py-4 text-start transition ${
                    isActive
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                      : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                  }`}
                  key={order.id}
                  onClick={() => setSelectedOrderIndex(index)}
                  type="button"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-black">{order.customer.name || order.id}</p>
                    <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                      {getOrderStatusLabel(order.status)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">{order.customer.email}</p>
                  <p className="mt-2 text-xs text-[#8a8f98]">{dateFormatter.format(new Date(order.createdAt))}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`${panelClassName()} md:col-span-8`}>
          {selectedOrder ? (
            <>
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-2xl font-black">تفاصيل الطلب</p>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    راجع بيانات العميل والمنتجات والشحن ثم حدّث حالة الطلب عند الحاجة.
                  </p>
                </div>
                <div className="rounded-full bg-[#fcfcfd] px-4 py-2 text-sm font-semibold text-[#3a4352]">
                  {selectedOrder.id}
                </div>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <Field label="حالة الطلب">
                  <SelectInput
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeOrders[selectedOrderIndex].status = value as ManagedStoreOrderStatus;
                      })
                    }
                    options={[
                      { label: "جديد", value: "pending" },
                      { label: "قيد المعالجة", value: "processing" },
                      { label: "مكتمل", value: "fulfilled" },
                      { label: "ملغي", value: "cancelled" },
                    ]}
                    value={selectedOrder.status}
                  />
                </Field>
                <Field label="طريقة الاستلام">
                  <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm">
                    {selectedOrder.shipping.method === "delivery" ? "توصيل" : "استلام"}
                  </div>
                </Field>
                <Field label="اسم العميل">
                  <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm">
                    {selectedOrder.customer.name}
                  </div>
                </Field>
                <Field label="البريد الإلكتروني">
                  <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm">
                    {selectedOrder.customer.email}
                  </div>
                </Field>
                <Field label="رقم الهاتف">
                  <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm">
                    {selectedOrder.customer.phone || "—"}
                  </div>
                </Field>
                <Field label="رسوم التوصيل">
                  <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm">
                    {selectedOrder.shipping.fee.toFixed(2)} ر.ع.
                  </div>
                </Field>
                <Field className="md:col-span-2" label="عنوان التوصيل">
                  <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm leading-7">
                    {selectedOrder.shipping.address
                      ? `${selectedOrder.shipping.address.region}، ${selectedOrder.shipping.address.city}، ${selectedOrder.shipping.address.phone}`
                      : "لا يوجد عنوان توصيل لهذا الطلب."}
                  </div>
                </Field>
                <Field className="md:col-span-2" label="المنتجات">
                  <div className="space-y-3 rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-4">
                    {selectedOrder.items.map((item) => (
                      <div
                        className="flex items-center justify-between gap-4 rounded-[1rem] border border-black/5 bg-[#fcfcfd] px-4 py-3 text-sm"
                        key={`${selectedOrder.id}-${item.id}`}
                      >
                        <div>
                          <p className="font-semibold text-[#17181b]">{item.name}</p>
                          <p className="mt-1 text-xs text-[#8a8f98]">
                            الكمية: {item.quantity}
                          </p>
                        </div>
                        <span className="font-black text-[#20242c]">
                          {(item.price * item.quantity).toFixed(2)} ر.ع.
                        </span>
                      </div>
                    ))}
                  </div>
                </Field>
                <Field className="md:col-span-2" label="ملاحظات داخلية">
                  <TextArea
                    onChange={(value) =>
                      updateContent((draft) => {
                        draft.storeOrders[selectedOrderIndex].notes = value;
                      })
                    }
                    rows={5}
                    value={selectedOrder.notes}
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
