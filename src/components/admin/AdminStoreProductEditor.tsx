"use client";

import { ExternalLink, Save, Trash2, Upload, X } from "lucide-react";
import Image from "next/image";
import { type ChangeEvent, useRef, useState, useTransition } from "react";

import { Field, SelectInput, TextArea, TextInput } from "@/components/admin/AdminFormFields";
import { AdminStoreShell } from "@/components/admin/AdminStoreShell";
import { Link, useRouter } from "@/i18n/navigation";
import { uploadAdminMedia } from "@/lib/admin-media-client";
import { adminImageAccept } from "@/lib/admin-media";
import {
  type ManagedAdminUser,
  type ManagedContent,
  type ManagedStoreProduct,
  type ManagedStoreProductStatus,
} from "@/lib/cms-types";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { localize, type AppLocale } from "@/lib/site-data";

type StatusTone = "error" | "success";

type AdminStoreProductEditorProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  initialProductId: string;
  locale: AppLocale;
};

function createLocalizedText(value = "") {
  return {
    ar: value,
    en: value,
  };
}

function createStoreProductDraft(index: number): ManagedStoreProduct {
  return {
    category: "creative-writing",
    description: createLocalizedText("وصف مختصر للمنتج."),
    details: {
      ar: ["ميزة أولى"],
      en: ["First feature"],
    },
    gallery: [],
    id: `store-product-${index + 1}`,
    image: "",
    price: 0,
    sku: `SKU-${index + 1}`.toUpperCase(),
    status: "draft",
    title: createLocalizedText("منتج جديد"),
  };
}

function parseLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function buildSeededState(content: ManagedContent, productId: string) {
  const draft = structuredClone(content);

  if (productId !== "new") {
    return {
      content: draft,
      productId,
    };
  }

  const created = createStoreProductDraft(draft.storeProducts.length);
  draft.storeProducts.unshift(created);

  return {
    content: draft,
    productId: created.id,
  };
}

export function AdminStoreProductEditor({
  currentUser,
  initialContent,
  initialProductId,
  locale,
}: AdminStoreProductEditorProps) {
  const router = useRouter();
  const seededStateRef = useRef(buildSeededState(initialContent, initialProductId));
  const initialSnapshot = useRef(structuredClone(seededStateRef.current.content));
  const [content, setContent] = useState(() => structuredClone(seededStateRef.current.content));
  const [currentProductId, setCurrentProductId] = useState(seededStateRef.current.productId);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [isUploadingProductImage, setIsUploadingProductImage] = useState(false);
  const [productImageStatus, setProductImageStatus] = useState("");
  const [productImageStatusTone, setProductImageStatusTone] =
    useState<StatusTone>("success");
  const [isUploadingProductGallery, setIsUploadingProductGallery] = useState(false);
  const [productGalleryStatus, setProductGalleryStatus] = useState("");
  const [productGalleryStatusTone, setProductGalleryStatusTone] =
    useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();
  const productImageInputRef = useRef<HTMLInputElement | null>(null);
  const productGalleryInputRef = useRef<HTMLInputElement | null>(null);

  const productIndex = content.storeProducts.findIndex((product) => product.id === currentProductId);
  const product = content.storeProducts[productIndex] ?? null;
  const categoryOptions = content.storeCategories.map((category) => ({
    label: category.title.ar,
    value: category.slug,
  }));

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

  const uploadProductImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file || !product) {
      event.target.value = "";
      return;
    }

    setIsUploadingProductImage(true);
    setProductImageStatus("");

    try {
      const imagePath = await uploadAdminMedia({
        file,
        folder: "products",
        slug: product.id || product.title.ar || product.title.en || "product",
      });

      updateContent((draft) => {
        draft.storeProducts[productIndex].image = imagePath;
      });
      setProductImageStatusTone("success");
      setProductImageStatus("تم رفع صورة المنتج، وسيتم تثبيت المسار بعد الحفظ.");
    } catch (error) {
      setProductImageStatusTone("error");
      setProductImageStatus(
        error instanceof Error ? error.message : "تعذر رفع صورة المنتج حاليًا.",
      );
    } finally {
      setIsUploadingProductImage(false);
      event.target.value = "";
    }
  };

  const uploadProductGallery = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0 || !product) {
      event.target.value = "";
      return;
    }

    setIsUploadingProductGallery(true);
    setProductGalleryStatus("");

    try {
      const uploadedPaths: string[] = [];

      for (const file of files) {
        uploadedPaths.push(
          await uploadAdminMedia({
            file,
            folder: "products",
            slug: product.id || product.title.ar || product.title.en || "product",
          }),
        );
      }

      updateContent((draft) => {
        draft.storeProducts[productIndex].gallery = [
          ...(draft.storeProducts[productIndex].gallery ?? []),
          ...uploadedPaths,
        ];
      });
      setProductGalleryStatusTone("success");
      setProductGalleryStatus(
        files.length === 1
          ? "تم رفع صورة واحدة وإضافتها إلى معرض المنتج."
          : `تم رفع ${files.length} صور وإضافتها إلى معرض المنتج.`,
      );
    } catch (error) {
      setProductGalleryStatusTone("error");
      setProductGalleryStatus(
        error instanceof Error ? error.message : "تعذر رفع صور المنتج حاليًا.",
      );
    } finally {
      setIsUploadingProductGallery(false);
      event.target.value = "";
    }
  };

  const saveContent = () => {
    if (!product) {
      return;
    }

    startSaving(async () => {
      if (!product.id.trim()) {
        showStatus("أدخل معرفًا صالحًا للمنتج قبل الحفظ.", "error");
        return;
      }

      const duplicatedId = content.storeProducts.find((item, index) => {
        return item.id === product.id && index !== productIndex;
      });

      if (duplicatedId) {
        showStatus("يوجد منتج آخر بنفس المعرف.", "error");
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
        showStatus(payload?.message ?? "تعذر حفظ المنتج.", "error");
        return;
      }

      const nextContent = payload.content;
      initialSnapshot.current = structuredClone(nextContent);
      setContent(nextContent);
      setCurrentProductId(product.id);
      showStatus("تم حفظ المنتج بنجاح.", "success");
      router.replace(`/admin/store/products/${product.id}`);
      router.refresh();
    });
  };

  const deleteProduct = () => {
    if (!product) {
      return;
    }

    startSaving(async () => {
      const nextContent = structuredClone(content);
      nextContent.storeProducts.splice(productIndex, 1);

      const response = await fetch("/api/admin/content", {
        body: JSON.stringify(nextContent),
        headers: {
          "Content-Type": "application/json",
        },
        method: "PUT",
      });

      const payload = (await response.json().catch(() => null)) as
        | { content?: ManagedContent; message?: string }
        | null;

      if (!response.ok || !payload?.content) {
        showStatus(payload?.message ?? "تعذر حذف المنتج.", "error");
        return;
      }

      router.replace("/admin/store/products");
      router.refresh();
    });
  };

  if (!product) {
    return null;
  }

  return (
    <AdminStoreShell
      activeSection="products"
      content={content}
      currentUser={currentUser}
      description="عدّل عنوان المنتج وسعره وصوره وحالته وتفاصيله قبل نشره داخل المتجر."
      headerActions={
        <>
          {product.status === "published" ? (
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-4 py-3 text-sm font-semibold transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              href={`/store/${product.id}`}
              target="_blank"
            >
              معاينة المنتج
              <ExternalLink size={15} />
            </Link>
          ) : null}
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
      statusMessage={statusMessage}
      statusTone={statusTone}
      summaryCards={[
        {
          label: "حالة المنتج",
          value: product.status === "published" ? "منشور" : "مسودة",
        },
        { label: "السعر", value: `${product.price.toFixed(2)} ر.ع.` },
        { label: "صور المعرض", value: product.gallery.length },
      ]}
      title={initialProductId === "new" ? "إضافة منتج جديد" : `تحرير ${localize(product.title, locale)}`}
    >
      <div className="rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-2xl font-black">تفاصيل المنتج</p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              حدّث البيانات الأساسية وصور المنتج ووصفه وتفاصيله، ثم احفظ التغييرات.
            </p>
          </div>
          <button
            className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white"
            onClick={deleteProduct}
            type="button"
          >
            <Trash2 size={15} />
            حذف المنتج
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Field label="عنوان المنتج بالعربية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].title.ar = value;
                })
              }
              value={product.title.ar}
            />
          </Field>
          <Field label="عنوان المنتج بالإنجليزية">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].title.en = value;
                })
              }
              value={product.title.en}
            />
          </Field>
          <Field label="معرف المنتج">
            <TextInput
              onChange={(value) => {
                const nextId = value.trim();
                updateContent((draft) => {
                  draft.storeProducts[productIndex].id = nextId;
                });
                setCurrentProductId(nextId);
              }}
              value={product.id}
            />
          </Field>
          <Field label="SKU">
            <TextInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].sku = value;
                })
              }
              value={product.sku}
            />
          </Field>
          <Field label="التصنيف">
            <SelectInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].category = value;
                })
              }
              options={categoryOptions}
              value={product.category}
            />
          </Field>
          <Field label="حالة المنتج">
            <SelectInput
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].status = value as ManagedStoreProductStatus;
                })
              }
              options={[
                { label: "مسودة", value: "draft" },
                { label: "منشور", value: "published" },
              ]}
              value={product.status}
            />
          </Field>
          <Field label="السعر">
            <TextInput
              min={0}
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].price = Number.parseFloat(value || "0") || 0;
                })
              }
              step={0.01}
              type="number"
              value={product.price}
            />
          </Field>
          <Field label="الصورة البارزة">
            <div className="space-y-3">
              <TextInput
                onChange={(value) =>
                  updateContent((draft) => {
                    draft.storeProducts[productIndex].image = value;
                  })
                }
                value={product.image}
              />

              <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-[#fcfcfd] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    accept={adminImageAccept}
                    className="hidden"
                    onChange={uploadProductImage}
                    ref={productImageInputRef}
                    type="file"
                  />
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isUploadingProductImage}
                    onClick={() => productImageInputRef.current?.click()}
                    type="button"
                  >
                    <Upload size={15} />
                    {isUploadingProductImage ? "جارٍ الرفع..." : "رفع من الجهاز"}
                  </button>
                  {product.image ? (
                    <button
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text-muted)] transition hover:border-[#C27068] hover:text-[#C27068]"
                      onClick={() =>
                        updateContent((draft) => {
                          draft.storeProducts[productIndex].image = "";
                        })
                      }
                      type="button"
                    >
                      <X size={15} />
                      إزالة الصورة
                    </button>
                  ) : null}
                </div>

                {productImageStatus ? (
                  <div
                    className={`mt-3 rounded-[1rem] px-3 py-2 text-sm ${
                      productImageStatusTone === "success"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {productImageStatus}
                  </div>
                ) : null}

                {product.image ? (
                  <div className="mt-4 overflow-hidden rounded-[1.25rem] border border-[var(--color-border)] bg-white">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        alt={localize(product.title, locale)}
                        className="object-cover"
                        fill
                        sizes="(max-width: 768px) 100vw, 28rem"
                        src={getDisplayImageSrc(product.image)}
                        unoptimized
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </Field>
          <Field className="md:col-span-2" hint="يمكنك إضافة الصور بالرفع من الجهاز أو بإدخال روابط يدوية كل سطر على حدة." label="صور المعرض">
            <div className="space-y-3">
              <TextArea
                onChange={(value) =>
                  updateContent((draft) => {
                    draft.storeProducts[productIndex].gallery = parseLines(value);
                  })
                }
                rows={5}
                value={product.gallery.join("\n")}
              />

              <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-[#fcfcfd] p-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold">رفع صور المنتج</p>
                    <p className="text-xs leading-6 text-[var(--color-text-muted)]">
                      يمكنك رفع عدة صور دفعة واحدة، وسيتم حفظ روابطها داخل بيانات المنتج.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      accept={adminImageAccept}
                      className="hidden"
                      multiple
                      onChange={uploadProductGallery}
                      ref={productGalleryInputRef}
                      type="file"
                    />
                    <button
                      className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                      disabled={isUploadingProductGallery}
                      onClick={() => productGalleryInputRef.current?.click()}
                      type="button"
                    >
                      <Upload size={15} />
                      {isUploadingProductGallery ? "جارٍ رفع الصور..." : "إضافة صور من الجهاز"}
                    </button>
                  </div>
                </div>

                {productGalleryStatus ? (
                  <div
                    className={`mt-3 rounded-[1rem] px-3 py-2 text-sm ${
                      productGalleryStatusTone === "success"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {productGalleryStatus}
                  </div>
                ) : null}

                {product.gallery.length > 0 ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {product.gallery.map((imagePath, imageIndex) => (
                      <div
                        className="overflow-hidden rounded-[1.25rem] border border-[var(--color-border)] bg-white"
                        key={`${imagePath}-${imageIndex}`}
                      >
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            alt={`${localize(product.title, locale)} ${imageIndex + 1}`}
                            className="object-cover"
                            fill
                            sizes="(max-width: 768px) 100vw, 20rem"
                            src={getDisplayImageSrc(imagePath)}
                            unoptimized
                          />
                        </div>
                        <div className="flex items-center justify-between gap-3 px-3 py-3">
                          <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                            صورة {imageIndex + 1}
                          </span>
                          <button
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3 py-1.5 text-xs font-semibold text-[#8f5752] transition hover:border-[#C27068] hover:bg-[#C27068] hover:text-white"
                            onClick={() =>
                              updateContent((draft) => {
                                draft.storeProducts[productIndex].gallery = draft.storeProducts[
                                  productIndex
                                ].gallery.filter((_, index) => index !== imageIndex);
                              })
                            }
                            type="button"
                          >
                            <X size={13} />
                            إزالة
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </Field>
          <Field className="md:col-span-2" label="الوصف بالعربية">
            <TextArea
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].description.ar = value;
                })
              }
              rows={4}
              value={product.description.ar}
            />
          </Field>
          <Field className="md:col-span-2" label="الوصف بالإنجليزية">
            <TextArea
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].description.en = value;
                })
              }
              rows={4}
              value={product.description.en}
            />
          </Field>
          <Field hint="اكتب كل تفصيل في سطر مستقل." label="تفاصيل المنتج بالعربية">
            <TextArea
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].details.ar = parseLines(value);
                })
              }
              rows={7}
              value={product.details.ar.join("\n")}
            />
          </Field>
          <Field hint="Write one detail per line." label="تفاصيل المنتج بالإنجليزية">
            <TextArea
              onChange={(value) =>
                updateContent((draft) => {
                  draft.storeProducts[productIndex].details.en = parseLines(value);
                })
              }
              rows={7}
              value={product.details.en.join("\n")}
            />
          </Field>
        </div>
      </div>
    </AdminStoreShell>
  );
}
