"use client";

import {
  AlignCenter,
  AlignRight,
  ArrowRight,
  Bold,
  CircleCheckBig,
  CircleDashed,
  ExternalLink,
  FileText,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Palette,
  Pilcrow,
  Quote,
  Redo2,
  Save,
  Trash2,
  Type,
  Underline,
  Undo2,
  Upload,
} from "lucide-react";
import Image from "next/image";
import {
  type ChangeEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";

import { Link, useRouter } from "@/i18n/navigation";
import { uploadAdminMedia } from "@/lib/admin-media-client";
import { adminImageAccept } from "@/lib/admin-media";
import {
  type ManagedBlogPost,
  type ManagedBlogStatus,
  type ManagedContent,
} from "@/lib/cms-types";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { type AppLocale } from "@/lib/site-data";

type AdminBlogPostEditorProps = {
  initialContent: ManagedContent;
  initialSlug: string;
  locale: AppLocale;
};

type StatusTone = "error" | "success";
type EditableLocale = "ar" | "en";
type PersistMode = "autosave" | "draft" | "publish";

type LocalizedFieldKey =
  | "author"
  | "category"
  | "excerpt"
  | "readTime"
  | "section"
  | "title";

function createLocalizedText(value = "") {
  return {
    ar: value,
    en: value,
  };
}

function createBlogDraft(index: number): ManagedBlogPost {
  return {
    author: createLocalizedText("اسم الكاتب"),
    category: createLocalizedText("رأي وخبرة"),
    content: {
      ar: "",
      en: "",
    },
    coverImage: "",
    excerpt: createLocalizedText("اكتب ملخصًا موجزًا يهيئ القارئ لموضوع التدوينة."),
    readTime: createLocalizedText("4 دقائق"),
    section: createLocalizedText("الكتابة الإبداعية"),
    slug: `new-blog-${index + 1}`,
    status: "draft",
    title: createLocalizedText("تدوينة جديدة"),
  };
}

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

function getLocaleName(locale: EditableLocale) {
  return locale === "ar" ? "العربية" : "English";
}

function getBlogStatusLabel(status: ManagedBlogStatus) {
  return status === "published" ? "منشورة" : "مسودة";
}

function getEditorDirection(locale: EditableLocale) {
  return locale === "ar" ? "rtl" : "ltr";
}

function stripHtml(html: string) {
  return html
    .replace(/<img\b[^>]*>/gi, "__image__")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hasMeaningfulContent(html: string) {
  return stripHtml(html).length > 0;
}

function sanitizeRichTextHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<(iframe|object|embed|link|meta)[^>]*?>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(iframe|object|embed|link|meta)[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "")
    .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, "")
    .replace(/(href|src)\s*=\s*("|\')\s*javascript:[^"\']*\2/gi, '$1="#"')
    .trim();
}

function normalizeEditorHtml(html: string) {
  const sanitized = sanitizeRichTextHtml(html);
  return sanitized === "<br>" || !hasMeaningfulContent(sanitized) ? "" : sanitized;
}

function escapeAttribute(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function isValidImageSource(value: string) {
  return /^(https?:\/\/|\/|data:image\/)/i.test(value.trim());
}

function getClosestEditableElement(root: HTMLElement, node: Node | null) {
  let current = node instanceof HTMLElement ? node : node?.parentElement ?? null;

  while (current && current !== root) {
    if (
      ["P", "DIV", "H1", "H2", "H3", "BLOCKQUOTE", "LI", "FIGURE"].includes(
        current.tagName,
      )
    ) {
      return current;
    }

    current = current.parentElement;
  }

  return null;
}

function execEditorCommand(command: string, value?: string) {
  const richDocument = document as Document & {
    execCommand?: (commandId: string, showUi?: boolean, value?: string) => boolean;
  };

  richDocument.execCommand?.(command, false, value);
}

function placeCaretAtEnd(element: HTMLElement) {
  const range = document.createRange();
  const selection = window.getSelection();

  range.selectNodeContents(element);
  range.collapse(false);
  selection?.removeAllRanges();
  selection?.addRange(range);
}

function Field({
  children,
  hint,
  label,
}: {
  children: ReactNode;
  hint?: string;
  label: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-[#1f2937]">{label}</span>
      {children}
      {hint ? (
        <span className="block text-xs leading-6 text-[#8a8f98]">{hint}</span>
      ) : null}
    </label>
  );
}

function TextInput({
  onChange,
  placeholder,
  value,
}: {
  onChange: (value: string) => void;
  placeholder?: string;
  value: string;
}) {
  return (
    <input
      className="w-full rounded-[1.25rem] border border-black/6 bg-[#fcfcfd] px-4 py-3 text-sm outline-none transition placeholder:text-[#9ca3af] focus:border-[var(--color-primary)]"
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      value={value}
    />
  );
}

function ToolbarButton({
  active = false,
  children,
  onMouseDown,
  title,
}: {
  active?: boolean;
  children: ReactNode;
  onMouseDown: (event: ReactMouseEvent<HTMLButtonElement>) => void;
  title: string;
}) {
  return (
    <button
      className={`inline-flex h-10 w-10 items-center justify-center rounded-[0.9rem] border text-[#1f2937] transition ${
        active
          ? "border-[#17181b] bg-[#17181b] text-white"
          : "border-black/6 bg-[#fcfcfd] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
      }`}
      onMouseDown={onMouseDown}
      title={title}
      type="button"
    >
      {children}
    </button>
  );
}

export function AdminBlogPostEditor({
  initialContent,
  initialSlug,
  locale,
}: AdminBlogPostEditorProps) {
  const router = useRouter();
  const contentSnapshot = useRef(structuredClone(initialContent));
  const originSlugRef = useRef(initialSlug === "new" ? "" : initialSlug);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const selectionRangeRef = useRef<Range | null>(null);
  const imageUploadInputRef = useRef<HTMLInputElement | null>(null);
  const coverImageInputRef = useRef<HTMLInputElement | null>(null);
  const didMountRef = useRef(false);
  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestVersionRef = useRef(0);

  const [post, setPost] = useState<ManagedBlogPost>(() => {
    const existingPost = initialContent.blogPosts.find((item) => item.slug === initialSlug);
    return existingPost
      ? structuredClone(existingPost)
      : createBlogDraft(initialContent.blogPosts.length);
  });
  const [activeLocale, setActiveLocale] = useState<EditableLocale>(
    locale === "en" ? "en" : "ar",
  );
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [fontSizeInput, setFontSizeInput] = useState(18);
  const [selectedColor, setSelectedColor] = useState("#1f2937");
  const [imageMenuOpen, setImageMenuOpen] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [isUploadingCoverImage, setIsUploadingCoverImage] = useState(false);
  const [coverImageStatus, setCoverImageStatus] = useState("");
  const [coverImageStatusTone, setCoverImageStatusTone] =
    useState<StatusTone>("success");
  const [isUploadingInlineImage, setIsUploadingInlineImage] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const [isDeleting, startDeleting] = useTransition();
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastAutoSavedAt, setLastAutoSavedAt] = useState("");

  const isNewPost = !originSlugRef.current;
  const publicPreviewHref = post.slug ? `/blog/${post.slug}` : "";
  const editorDirection = getEditorDirection(activeLocale);
  const currentBody = post.content[activeLocale] ?? "";
  const currentTitle = post.title[activeLocale] ?? "";
  const currentExcerpt = post.excerpt[activeLocale] ?? "";
  const currentAuthor = post.author[activeLocale] ?? "";
  const currentCategory = post.category[activeLocale] ?? "";
  const currentSection = post.section[activeLocale] ?? "";
  const currentReadTime = post.readTime[activeLocale] ?? "";
  const isPublished = post.status === "published";

  useEffect(() => {
    if (!editorRef.current) {
      return;
    }

    if (editorRef.current.innerHTML !== currentBody) {
      editorRef.current.innerHTML = currentBody;
    }
  }, [activeLocale, currentBody]);

  const updatePost = (recipe: (draft: ManagedBlogPost) => void) => {
    setPost((current) => {
      const next = structuredClone(current);
      recipe(next);
      return next;
    });
  };

  const updateLocalizedField = (
    field: LocalizedFieldKey,
    localeKey: EditableLocale,
    value: string,
  ) => {
    updatePost((draft) => {
      draft[field][localeKey] = value;
    });
  };

  const showStatus = (message: string, tone: StatusTone) => {
    setStatusMessage(message);
    setStatusTone(tone);
  };

  const captureSelection = () => {
    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0 || !editorRef.current) {
      return;
    }

    const range = selection.getRangeAt(0);

    if (!editorRef.current.contains(range.commonAncestorContainer)) {
      return;
    }

    selectionRangeRef.current = range.cloneRange();
  };

  const restoreSelection = () => {
    const selection = window.getSelection();
    const range = selectionRangeRef.current;

    if (!selection || !range) {
      return false;
    }

    selection.removeAllRanges();
    selection.addRange(range);
    return true;
  };

  const syncEditorContent = (localeKey: EditableLocale = activeLocale) => {
    if (!editorRef.current) {
      return;
    }

    const nextHtml = normalizeEditorHtml(editorRef.current.innerHTML);

    setPost((current) => {
      if (current.content[localeKey] === nextHtml) {
        return current;
      }

      return {
        ...current,
        content: {
          ...current.content,
          [localeKey]: nextHtml,
        },
      };
    });
  };

  const withEditorSelection = (callback: () => void) => {
    if (!editorRef.current) {
      return;
    }

    if (!restoreSelection()) {
      placeCaretAtEnd(editorRef.current);
    }
    editorRef.current.focus({ preventScroll: true });
    callback();
    syncEditorContent(activeLocale);
    captureSelection();
  };

  const applyInlineStyle = (style: { color?: string; fontSize?: string }) => {
    withEditorSelection(() => {
      const selection = window.getSelection();

      if (!selection || selection.rangeCount === 0 || !editorRef.current) {
        return;
      }

      const range = selection.getRangeAt(0);

      if (!editorRef.current.contains(range.commonAncestorContainer)) {
        return;
      }

      if (range.collapsed) {
        const target = getClosestEditableElement(editorRef.current, range.startContainer);

        if (!target) {
          return;
        }

        if (style.color) {
          target.style.color = style.color;
        }

        if (style.fontSize) {
          target.style.fontSize = style.fontSize;
        }

        return;
      }

      const span = document.createElement("span");

      if (style.color) {
        span.style.color = style.color;
      }

      if (style.fontSize) {
        span.style.fontSize = style.fontSize;
      }

      try {
        range.surroundContents(span);
      } catch {
        const content = range.extractContents();
        span.appendChild(content);
        range.insertNode(span);
      }

      const nextRange = document.createRange();
      nextRange.selectNodeContents(span);
      nextRange.collapse(false);
      selection.removeAllRanges();
      selection.addRange(nextRange);
      selectionRangeRef.current = nextRange.cloneRange();
    });
  };

  const applyBlockFormat = (tagName: "p" | "h2" | "blockquote") => {
    withEditorSelection(() => {
      execEditorCommand("formatBlock", `<${tagName}>`);
    });
  };

  const applyTextAlignment = (align: "start" | "center") => {
    withEditorSelection(() => {
      const selection = window.getSelection();

      if (!selection || selection.rangeCount === 0 || !editorRef.current) {
        return;
      }

      const target = getClosestEditableElement(
        editorRef.current,
        selection.getRangeAt(0).startContainer,
      );

      if (!target) {
        return;
      }

      target.style.textAlign =
        align === "center" ? "center" : activeLocale === "ar" ? "right" : "left";
    });
  };

  const insertImage = (src: string) => {
    const resolvedSource = src.trim();

    if (!resolvedSource || !isValidImageSource(resolvedSource)) {
      showStatus("أدخل رابط صورة صالحًا أو ارفع صورة من جهازك.", "error");
      return;
    }

    withEditorSelection(() => {
      execEditorCommand(
        "insertHTML",
        `<figure style="margin:1.75rem 0;text-align:center;"><img src="${escapeAttribute(resolvedSource)}" alt="" style="max-width:100%;height:auto;border-radius:1.5rem;" /></figure><p></p>`,
      );
    });

    setImageMenuOpen(false);
    setImageUrlInput("");
  };

  const uploadCoverImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      event.target.value = "";
      return;
    }

    setIsUploadingCoverImage(true);
    setCoverImageStatus("");

    try {
      const imagePath = await uploadAdminMedia({
        file,
        folder: "blog",
        slug: post.slug || post.title.ar || post.title.en || "blog-post",
      });

      updatePost((draft) => {
        draft.coverImage = imagePath;
      });
      setCoverImageStatusTone("success");
      setCoverImageStatus("تم رفع غلاف التدوينة، وسيتم تثبيت الرابط بعد الحفظ.");
    } catch (error) {
      setCoverImageStatusTone("error");
      setCoverImageStatus(
        error instanceof Error ? error.message : "تعذر رفع غلاف التدوينة حاليًا.",
      );
    } finally {
      setIsUploadingCoverImage(false);
      event.target.value = "";
    }
  };

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      event.target.value = "";
      return;
    }

    setIsUploadingInlineImage(true);

    try {
      const imagePath = await uploadAdminMedia({
        file,
        folder: "blog",
        slug: post.slug || post.title.ar || post.title.en || "blog-post",
      });

      insertImage(imagePath);
      showStatus("تم رفع الصورة وإدراجها داخل التدوينة.", "success");
    } catch (error) {
      showStatus(
        error instanceof Error ? error.message : "تعذر رفع الصورة داخل التدوينة.",
        "error",
      );
    } finally {
      setIsUploadingInlineImage(false);
      event.target.value = "";
    }
  };

  const switchLocale = (nextLocale: EditableLocale) => {
    syncEditorContent(activeLocale);
    setActiveLocale(nextLocale);
    setImageMenuOpen(false);
  };

  const buildPreparedPost = useCallback(() => {
    const latestHtml = editorRef.current
      ? normalizeEditorHtml(editorRef.current.innerHTML)
      : normalizeEditorHtml(post.content[activeLocale]);

    return {
      ...post,
      author: {
        ar: post.author.ar.trim(),
        en: post.author.en.trim(),
      },
      category: {
        ar: post.category.ar.trim(),
        en: post.category.en.trim(),
      },
      content: {
        ar: normalizeEditorHtml(activeLocale === "ar" ? latestHtml : post.content.ar),
        en: normalizeEditorHtml(activeLocale === "en" ? latestHtml : post.content.en),
      },
      coverImage: post.coverImage?.trim() ?? "",
      excerpt: {
        ar: post.excerpt.ar.trim(),
        en: post.excerpt.en.trim(),
      },
      readTime: {
        ar: post.readTime.ar.trim(),
        en: post.readTime.en.trim(),
      },
      section: {
        ar: post.section.ar.trim(),
        en: post.section.en.trim(),
      },
      slug: post.slug.trim(),
      status: post.status,
      title: {
        ar: post.title.ar.trim(),
        en: post.title.en.trim(),
      },
    };
  }, [activeLocale, post]);

  const hasPendingChanges = useCallback((candidate: ManagedBlogPost) => {
    const savedPost =
      contentSnapshot.current.blogPosts.find(
        (item) => item.slug === originSlugRef.current || item.slug === candidate.slug,
      ) ?? null;

    if (!savedPost) {
      return true;
    }

    return JSON.stringify(savedPost) !== JSON.stringify(candidate);
  }, []);

  const persistPost = useCallback(async (mode: PersistMode) => {
    const basePost = buildPreparedPost();
    const nextPost: ManagedBlogPost = {
      ...basePost,
      status: mode === "publish" ? "published" : basePost.status,
    };

    if (!nextPost.slug) {
      if (mode !== "autosave") {
        showStatus("أدخل الرابط المختصر للتدوينة قبل الحفظ.", "error");
      }
      return false;
    }

    const hasConflict = contentSnapshot.current.blogPosts.some(
      (item) => item.slug === nextPost.slug && item.slug !== originSlugRef.current,
    );

    if (hasConflict) {
      if (mode !== "autosave") {
        showStatus("هذا الرابط المختصر مستخدم بالفعل في تدوينة أخرى.", "error");
      }
      return false;
    }

    if (mode === "autosave" && !hasPendingChanges(nextPost)) {
      return true;
    }

    const currentRequestVersion = ++requestVersionRef.current;
    const previousSlug = originSlugRef.current;
    const nextContent = structuredClone(contentSnapshot.current);
    const existingIndex = nextContent.blogPosts.findIndex(
      (item) => item.slug === originSlugRef.current,
    );

    if (existingIndex >= 0) {
      nextContent.blogPosts[existingIndex] = nextPost;
    } else {
      nextContent.blogPosts.unshift(nextPost);
    }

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
      if (mode !== "autosave") {
        showStatus(payload?.message ?? "تعذر حفظ التدوينة.", "error");
      }
      return false;
    }

    if (currentRequestVersion !== requestVersionRef.current) {
      return true;
    }

    contentSnapshot.current = structuredClone(payload.content);
    const savedPost =
      payload.content.blogPosts.find((item) => item.slug === nextPost.slug) ?? nextPost;

    originSlugRef.current = savedPost.slug;
    setPost(savedPost);

    if (mode === "publish") {
      showStatus("تم نشر التدوينة وأصبحت ظاهرة في الموقع.", "success");
    } else if (mode === "draft") {
      showStatus(
        savedPost.status === "published"
          ? "تم حفظ التعديلات على التدوينة المنشورة."
          : "تم حفظ التدوينة كمسودة.",
        "success",
      );
    } else {
      setLastAutoSavedAt(
        new Intl.DateTimeFormat("ar", {
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date()),
      );
    }

    if (initialSlug === "new" || previousSlug !== savedPost.slug) {
      router.replace(`/admin/blog-posts/${savedPost.slug}`);
    }

    if (mode === "publish") {
      router.refresh();
    }

    return true;
  }, [buildPreparedPost, hasPendingChanges, initialSlug, router]);

  const savePost = () => {
    startSaving(async () => {
      await persistPost("draft");
    });
  };

  const publishPost = () => {
    startSaving(async () => {
      await persistPost("publish");
    });
  };

  const deletePost = () => {
    if (!originSlugRef.current) {
      router.replace("/admin?tab=blog");
      return;
    }

    const isConfirmed = window.confirm("هل تريد حذف هذه التدوينة نهائيًا؟");

    if (!isConfirmed) {
      return;
    }

    startDeleting(async () => {
      const nextContent = structuredClone(contentSnapshot.current);
      nextContent.blogPosts = nextContent.blogPosts.filter(
        (item) => item.slug !== originSlugRef.current,
      );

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
        showStatus(payload?.message ?? "تعذر حذف التدوينة.", "error");
        return;
      }

      contentSnapshot.current = structuredClone(payload.content);
      router.replace("/admin?tab=blog");
      router.refresh();
    });
  };

  const handleToolbarMouseDown = (
    action: () => void,
    event: ReactMouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    action();
  };

  const toolbarMeta = useMemo(
    () => ({
      locale: getLocaleName(activeLocale),
      bodyType: hasMeaningfulContent(currentBody) ? "محتوى حر" : "مساحة فارغة",
    }),
    [activeLocale, currentBody],
  );

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }

    if (!hasPendingChanges(buildPreparedPost())) {
      return;
    }

    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    autoSaveTimerRef.current = setTimeout(() => {
      setIsAutoSaving(true);
      void persistPost("autosave").finally(() => {
        setIsAutoSaving(false);
      });
    }, 1400);

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [buildPreparedPost, hasPendingChanges, persistPost, post]);

  return (
    <div className="min-h-screen bg-[#f5f6fa] px-4 py-6 text-[#161616] md:px-6 lg:px-8" dir="rtl">
      <div className="mx-auto max-w-[96rem] space-y-6">
        <div className={panelClassName("px-5 py-4 md:px-6")}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white px-4 py-2 text-sm font-semibold text-[#3a4352] transition hover:border-[#17181b] hover:text-[#17181b]"
                href="/admin?tab=blog"
              >
                <ArrowRight size={15} />
                العودة إلى قائمة التدوينات
              </Link>
              <div>
                <p className="text-sm font-semibold tracking-[0.18em] text-[#9ca3af] uppercase">
                  Blog Editor
                </p>
                <h1 className="mt-2 text-2xl font-black text-[#17181b] md:text-[2.2rem]">
                  {isNewPost ? "تدوينة جديدة" : "تحرير التدوينة"}
                </h1>
                <p className="mt-2 text-sm leading-7 text-[#8a8f98] md:text-base">
                  مساحة تحرير حرة تشبه صفحة المقال الحقيقية، مع أدوات تنسيق ثابتة وصياغة مستقلة لكل لغة.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                      isPublished
                        ? "bg-[#1E464F]/10 text-[var(--color-primary)]"
                        : "bg-[#EACF9B]/28 text-[#7b5a1b]"
                    }`}
                  >
                    {isPublished ? <CircleCheckBig size={14} /> : <CircleDashed size={14} />}
                    {getBlogStatusLabel(post.status)}
                  </span>
                  <span className="rounded-full border border-black/6 bg-white px-3 py-1.5 text-xs font-semibold text-[#8a8f98]">
                    {isAutoSaving
                      ? "جارٍ الحفظ التلقائي..."
                      : lastAutoSavedAt
                        ? `آخر حفظ تلقائي ${lastAutoSavedAt}`
                        : "الحفظ التلقائي مفعل"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {publicPreviewHref && isPublished ? (
                <Link
                  className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white px-4 py-2.5 text-sm font-semibold text-[#3a4352] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  href={publicPreviewHref}
                  target="_blank"
                >
                  معاينة التدوينة
                  <ExternalLink size={15} />
                </Link>
              ) : null}

              <button
                className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white px-5 py-2.5 text-sm font-semibold text-[#17181b] transition hover:border-[#17181b] hover:text-[#17181b] disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSaving}
                onClick={savePost}
                type="button"
              >
                <Save size={16} />
                {isSaving
                  ? "جارٍ الحفظ..."
                  : isPublished
                    ? "حفظ التعديلات"
                    : "حفظ كمسودة"}
              </button>

              <button
                className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.14)] transition hover:-translate-y-[1px] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isSaving}
                onClick={publishPost}
                type="button"
              >
                <CircleCheckBig size={16} />
                {isPublished ? "تحديث المنشور" : "نشر التدوينة"}
              </button>

              <button
                className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                disabled={isDeleting}
                onClick={deletePost}
                type="button"
              >
                <Trash2 size={15} />
                {isDeleting ? "جارٍ الحذف..." : "حذف التدوينة"}
              </button>
            </div>
          </div>
        </div>

        {statusMessage ? (
          <div
            className={`rounded-[1.5rem] border px-4 py-3 text-sm font-medium ${
              statusTone === "success"
                ? "border-[#1E464F]/10 bg-[#1E464F]/8 text-[var(--color-primary)]"
                : "border-[#C27068]/20 bg-[#C27068]/10 text-[#8f5752]"
            }`}
          >
            {statusMessage}
          </div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-12">
          <aside className="space-y-6 xl:col-span-2 xl:sticky xl:top-6 xl:self-start">
            <div className={panelClassName()}>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary)] text-white">
                  <FileText size={18} />
                </span>
                <div>
                  <p className="text-lg font-black text-[#17181b]">إعدادات التدوينة</p>
                  <p className="mt-1 text-sm leading-6 text-[#8a8f98]">
                    إعدادات مختصرة ومربوطة باللغة الحالية.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <Field label="الرابط المختصر">
                  <TextInput onChange={(value) => updatePost((draft) => {
                    draft.slug = value;
                  })} value={post.slug} />
                </Field>

                <Field
                  hint="يمكنك استخدام رابط خارجي أو مسار من public/."
                  label="الصورة البارزة"
                >
                  <div className="space-y-3">
                    <TextInput
                      onChange={(value) =>
                        updatePost((draft) => {
                          draft.coverImage = value;
                        })
                      }
                      placeholder="https://..."
                      value={post.coverImage ?? ""}
                    />

                    <div className="rounded-[1.25rem] border border-black/6 bg-[#fcfcfd] p-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            accept={adminImageAccept}
                            className="hidden"
                            onChange={uploadCoverImage}
                            ref={coverImageInputRef}
                            type="file"
                          />
                          <button
                            className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                            disabled={isUploadingCoverImage}
                            onClick={() => coverImageInputRef.current?.click()}
                            type="button"
                          >
                            <Upload size={14} />
                            {isUploadingCoverImage ? "جارٍ الرفع..." : "رفع الغلاف من الجهاز"}
                          </button>
                          {post.coverImage ? (
                            <button
                              className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white px-3 py-2 text-xs font-semibold text-[#3a4352] transition hover:border-[#C27068] hover:text-[#C27068]"
                              onClick={() =>
                                updatePost((draft) => {
                                  draft.coverImage = "";
                                })
                              }
                              type="button"
                            >
                              إزالة الصورة
                            </button>
                          ) : null}
                        </div>

                        {coverImageStatus ? (
                          <div
                            className={`rounded-[1rem] px-3 py-2 text-sm ${
                              coverImageStatusTone === "success"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {coverImageStatus}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </Field>

                {post.coverImage ? (
                  <div className="overflow-hidden rounded-[1.4rem] border border-black/6 bg-[#fcfcfd]">
                    <div className="relative aspect-[16/10]">
                      <Image
                        alt={currentTitle || "Blog cover"}
                        className="object-cover"
                        fill
                        sizes="20rem"
                        src={getDisplayImageSrc(post.coverImage)}
                        unoptimized
                      />
                    </div>
                  </div>
                ) : null}

                <div className="rounded-[1.3rem] border border-black/6 bg-[#fcfcfd] px-3 py-2 text-xs font-semibold text-[#7b8190]">
                  إعدادات {getLocaleName(activeLocale)}
                </div>

                <Field label={activeLocale === "ar" ? "اسم الكاتب" : "Author"}>
                  <TextInput
                    onChange={(value) => updateLocalizedField("author", activeLocale, value)}
                    value={currentAuthor}
                  />
                </Field>

                <Field label={activeLocale === "ar" ? "التصنيف" : "Category"}>
                  <TextInput
                    onChange={(value) => updateLocalizedField("category", activeLocale, value)}
                    value={currentCategory}
                  />
                </Field>

                <Field label={activeLocale === "ar" ? "القسم" : "Section"}>
                  <TextInput
                    onChange={(value) => updateLocalizedField("section", activeLocale, value)}
                    value={currentSection}
                  />
                </Field>

                <Field label={activeLocale === "ar" ? "مدة القراءة" : "Read Time"}>
                  <TextInput
                    onChange={(value) => updateLocalizedField("readTime", activeLocale, value)}
                    value={currentReadTime}
                  />
                </Field>
              </div>
            </div>
          </aside>

          <div className="space-y-6 xl:col-span-10">
            <div className={panelClassName("overflow-hidden p-0")}>
              <div className="border-b border-black/5 bg-[#fcfcfd] px-5 py-4 md:px-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center rounded-full border border-black/6 bg-white p-1">
                    {(["ar", "en"] as const).map((localeKey) => {
                      const isActive = activeLocale === localeKey;

                      return (
                        <button
                          className={`inline-flex min-w-[7.5rem] items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                            isActive
                              ? "bg-[#17181b] text-white shadow-[0_12px_24px_rgba(17,24,39,0.14)]"
                              : "text-[#4b5563] hover:bg-black/4"
                          }`}
                          key={localeKey}
                          onClick={() => switchLocale(localeKey)}
                          type="button"
                        >
                          {getLocaleName(localeKey)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8a8f98]">
                    <span className="rounded-full border border-black/6 bg-white px-3 py-1.5">
                      اللغة الحالية: {toolbarMeta.locale}
                    </span>
                    <span className="rounded-full border border-black/6 bg-white px-3 py-1.5">
                      مساحة التحرير: {toolbarMeta.bodyType}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="sticky top-4 z-20 rounded-[1.35rem] border border-black/6 bg-white/90 px-3 py-3 shadow-[0_18px_38px_rgba(15,23,42,0.08)] backdrop-blur-xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => applyBlockFormat("p"), event)
                        }
                        title="تحويل إلى فقرة"
                      >
                        <Pilcrow size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => applyBlockFormat("h2"), event)
                        }
                        title="تحويل إلى عنوان"
                      >
                        <Type size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => applyBlockFormat("blockquote"), event)
                        }
                        title="تحويل إلى اقتباس"
                      >
                        <Quote size={16} />
                      </ToolbarButton>
                      <div className="mx-1 hidden h-8 w-px bg-black/8 md:block" />
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => withEditorSelection(() => {
                            execEditorCommand("bold");
                          }), event)
                        }
                        title="غامق"
                      >
                        <Bold size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => withEditorSelection(() => {
                            execEditorCommand("italic");
                          }), event)
                        }
                        title="مائل"
                      >
                        <Italic size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => withEditorSelection(() => {
                            execEditorCommand("underline");
                          }), event)
                        }
                        title="تحته خط"
                      >
                        <Underline size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => withEditorSelection(() => {
                            execEditorCommand("insertUnorderedList");
                          }), event)
                        }
                        title="قائمة نقطية"
                      >
                        <List size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => withEditorSelection(() => {
                            execEditorCommand("insertOrderedList");
                          }), event)
                        }
                        title="قائمة رقمية"
                      >
                        <ListOrdered size={16} />
                      </ToolbarButton>
                      <div className="mx-1 hidden h-8 w-px bg-black/8 md:block" />
                      <ToolbarButton
                        active={editorDirection === "rtl"}
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => applyTextAlignment("start"), event)
                        }
                        title="محاذاة البداية"
                      >
                        <AlignRight size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => applyTextAlignment("center"), event)
                        }
                        title="محاذاة الوسط"
                      >
                        <AlignCenter size={16} />
                      </ToolbarButton>

                      <div className="inline-flex items-center gap-2 rounded-[0.95rem] border border-black/6 bg-[#fcfcfd] px-2 py-1">
                        <Type className="text-[#4b5563]" size={15} />
                        <input
                          className="w-16 border-0 bg-transparent text-center text-xs font-bold text-[#1f2937] outline-none"
                          max={100}
                          min={5}
                          onChange={(event) =>
                            setFontSizeInput(Number(event.target.value) || 18)
                          }
                          type="number"
                          value={fontSizeInput}
                        />
                        <span className="text-[11px] font-bold text-[#8a8f98]">px</span>
                        <button
                          className="inline-flex items-center justify-center rounded-[0.7rem] bg-[#17181b] px-2 py-1 text-[11px] font-bold text-white transition hover:brightness-110"
                          onMouseDown={(event) =>
                            handleToolbarMouseDown(() => {
                              const clamped = Math.min(100, Math.max(5, fontSizeInput));
                              setFontSizeInput(clamped);
                              applyInlineStyle({ fontSize: `${clamped}px` });
                            }, event)
                          }
                          type="button"
                        >
                          تطبيق
                        </button>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-[0.95rem] border border-black/6 bg-[#fcfcfd] px-2 py-1">
                        <Palette className="text-[#4b5563]" size={15} />
                        <input
                          className="h-8 w-10 cursor-pointer rounded border border-black/6 bg-transparent p-0"
                          onChange={(event) => {
                            const nextColor = event.target.value;
                            setSelectedColor(nextColor);
                            applyInlineStyle({ color: nextColor });
                          }}
                          title="اختر لون النص"
                          type="color"
                          value={selectedColor}
                        />
                      </div>

                      <div className="mx-1 hidden h-8 w-px bg-black/8 md:block" />

                      <div className="relative">
                        <ToolbarButton
                          active={imageMenuOpen}
                          onMouseDown={(event) =>
                            handleToolbarMouseDown(() => {
                              setImageMenuOpen((current) => !current);
                            }, event)
                          }
                          title="إدراج صورة"
                        >
                          <ImagePlus size={16} />
                        </ToolbarButton>

                        {imageMenuOpen ? (
                          <div className="absolute end-0 top-[calc(100%+0.75rem)] z-30 w-[20rem] rounded-[1.2rem] border border-black/6 bg-white p-3 shadow-[0_24px_50px_rgba(15,23,42,0.12)]">
                            <p className="text-sm font-black text-[#17181b]">إضافة صورة</p>
                            <p className="mt-1 text-xs leading-6 text-[#8a8f98]">
                              اختر رفع صورة من جهازك أو إدراجها عبر رابط مباشر.
                            </p>

                            <div className="mt-3 space-y-3">
                              <input
                                className="w-full rounded-[1rem] border border-black/6 bg-[#fcfcfd] px-3 py-2.5 text-sm outline-none transition placeholder:text-[#9ca3af] focus:border-[var(--color-primary)]"
                                onChange={(event) => setImageUrlInput(event.target.value)}
                                placeholder="https://..."
                                value={imageUrlInput}
                              />

                              <div className="flex flex-wrap gap-2">
                                <button
                                  className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                                  onClick={() => insertImage(imageUrlInput)}
                                  type="button"
                                >
                                  <Link2 size={14} />
                                  إدراج من الرابط
                                </button>
                                <button
                                  className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white px-3 py-2 text-xs font-semibold text-[#3a4352] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-60"
                                  disabled={isUploadingInlineImage}
                                  onClick={() => imageUploadInputRef.current?.click()}
                                  type="button"
                                >
                                  <Upload size={14} />
                                  {isUploadingInlineImage ? "جارٍ الرفع..." : "رفع من الجهاز"}
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>

                      <input
                        accept={adminImageAccept}
                        className="hidden"
                        onChange={handleImageUpload}
                        ref={imageUploadInputRef}
                        type="file"
                      />

                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => withEditorSelection(() => {
                            execEditorCommand("undo");
                          }), event)
                        }
                        title="تراجع"
                      >
                        <Undo2 size={16} />
                      </ToolbarButton>
                      <ToolbarButton
                        onMouseDown={(event) =>
                          handleToolbarMouseDown(() => withEditorSelection(() => {
                            execEditorCommand("redo");
                          }), event)
                        }
                        title="إعادة"
                      >
                        <Redo2 size={16} />
                      </ToolbarButton>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white px-5 py-6 md:px-8">
                <div className="mx-auto max-w-[72rem] space-y-6">
                  <div className="space-y-4">
                    <input
                      className="w-full border-0 bg-transparent text-3xl font-black leading-[1.25] text-[#17181b] outline-none placeholder:text-[#c0c5cf] md:text-[3rem]"
                      onChange={(event) =>
                        updateLocalizedField("title", activeLocale, event.target.value)
                      }
                      placeholder={
                        activeLocale === "ar"
                          ? "عنوان التدوينة"
                          : "Blog post title"
                      }
                      value={currentTitle}
                    />

                    <textarea
                      className="min-h-[6.5rem] w-full resize-none rounded-[1.5rem] border border-black/6 bg-[#fcfcfd] px-5 py-4 text-base leading-8 text-[#374151] outline-none transition placeholder:text-[#9ca3af] focus:border-[var(--color-primary)]"
                      onChange={(event) =>
                        updateLocalizedField("excerpt", activeLocale, event.target.value)
                      }
                      placeholder={
                        activeLocale === "ar"
                          ? "ملخص تمهيدي للتدوينة يظهر في البطاقة وصفحة المقال."
                          : "A concise excerpt that appears in the blog card and article hero."
                      }
                      rows={3}
                      value={currentExcerpt}
                    />
                  </div>

                  <div className="relative min-h-[36rem] rounded-[1.9rem] border border-dashed border-black/8 bg-white px-5 py-6 md:px-8">
                    {!hasMeaningfulContent(currentBody) ? (
                      <div className="pointer-events-none absolute inset-x-8 top-8 text-base leading-8 text-[#b1b7c2]">
                        {activeLocale === "ar"
                          ? "ابدأ كتابة التدوينة بحرية هنا. يمكنك تنسيق النصوص، تغيير الأحجام والألوان، وإدراج الصور أينما أردت."
                          : "Start writing freely here. Style text, change size and color, and insert images anywhere in the article."}
                      </div>
                    ) : null}

                    <div
                      className="blog-editor-content min-h-[32rem] outline-none [&_blockquote]:my-7 [&_blockquote]:rounded-[1.6rem] [&_blockquote]:border [&_blockquote]:border-[var(--color-primary)]/12 [&_blockquote]:bg-[var(--color-primary)]/6 [&_blockquote]:px-6 [&_blockquote]:py-5 [&_blockquote]:italic [&_blockquote]:text-[var(--color-primary)] [&_div]:my-5 [&_div]:leading-9 [&_figure]:my-8 [&_figure]:space-y-3 [&_figcaption]:text-sm [&_figcaption]:text-[#8a8f98] [&_h1]:my-6 [&_h1]:text-4xl [&_h1]:font-black [&_h1]:leading-[1.2] [&_h2]:my-6 [&_h2]:text-3xl [&_h2]:font-black [&_h2]:leading-[1.25] [&_h3]:my-5 [&_h3]:text-2xl [&_h3]:font-black [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-[1.5rem] [&_li]:my-2 [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:ps-7 [&_p]:my-5 [&_p]:text-lg [&_p]:leading-9 [&_ul]:my-5 [&_ul]:list-disc [&_ul]:ps-7"
                      contentEditable
                      dir={editorDirection}
                      onBlur={() => {
                        captureSelection();
                        syncEditorContent(activeLocale);
                      }}
                      onInput={() => {
                        syncEditorContent(activeLocale);
                        captureSelection();
                      }}
                      onKeyUp={captureSelection}
                      onMouseUp={captureSelection}
                      ref={editorRef}
                      suppressContentEditableWarning
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
