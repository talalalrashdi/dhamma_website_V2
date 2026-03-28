"use client";

import {
  Bell,
  BookText,
  BriefcaseBusiness,
  ChevronDown,
  CircleUserRound,
  ExternalLink,
  LayoutGrid,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Search,
  Settings2,
  Sparkles,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { type ReactNode, useEffect, useMemo, useRef, useState, useTransition } from "react";

import { Link, useRouter } from "@/i18n/navigation";
import {
  type AppLocale,
} from "@/lib/site-data";
import {
  type ManagedBlogPost,
  type ManagedContent,
  type ManagedTeamMember,
  type ManagedTestimonial,
  type ManagedWork,
  type ManagedWorkCategory,
  type TeamGroupKey,
} from "@/lib/cms-types";

type AdminDashboardProps = {
  initialContent: ManagedContent;
  locale: AppLocale;
};

type AdminTab = "works" | "team" | "blog" | "testimonials";
type StatusTone = "error" | "success";

type TabItem = {
  count: number;
  icon: LucideIcon;
  key: AdminTab;
  label: string;
};

function createLocalizedText(value = "") {
  return {
    ar: value,
    en: value,
  };
}

function createWorkDraft(index: number, category = "creative-writing"): ManagedWork {
  return {
    category,
    client: createLocalizedText("اسم الجهة"),
    coverImage: "",
    deliverables: {
      ar: ["مخرج جديد"],
      en: ["New deliverable"],
    },
    excerpt: createLocalizedText("وصف مختصر للعمل."),
    results: {
      ar: ["نتيجة جديدة"],
      en: ["New result"],
    },
    slug: `new-work-${index + 1}`,
    summary: createLocalizedText("نبذة مفصلة عن هذا المشروع."),
    title: createLocalizedText("عمل جديد"),
  };
}

function createBlogDraft(index: number): ManagedBlogPost {
  return {
    author: createLocalizedText("اسم الكاتب"),
    category: createLocalizedText("تصنيف التدوينة"),
    content: {
      ar: ["فقرة أولى للتدوينة."],
      en: ["The first paragraph of the article."],
    },
    excerpt: createLocalizedText("وصف موجز للتدوينة."),
    readTime: createLocalizedText("4 دقائق"),
    section: createLocalizedText("القسم"),
    slug: `new-blog-${index + 1}`,
    title: createLocalizedText("تدوينة جديدة"),
  };
}

function createTestimonialDraft(): ManagedTestimonial {
  return {
    author: createLocalizedText("اسم صاحب الشهادة"),
    portrait: "/testimonials/thuraya.svg",
    quote: createLocalizedText("اكتب الشهادة هنا."),
    role: createLocalizedText("المنصب أو الجهة"),
  };
}

function createTeamMemberDraft(index: number): ManagedTeamMember {
  return {
    email: `team${index + 1}@dhamma.om`,
    image: `/team/asset-${String(((index % 12) + 1)).padStart(2, "0")}.svg`,
    instagram: "https://instagram.com/dhamma_om",
    linkedin: "https://linkedin.com/company/dhamma-om",
    name: createLocalizedText("عضو جديد"),
    title: createLocalizedText("المسمى الوظيفي"),
    twitter: "https://x.com/dhamma_om",
  };
}

function parseLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function getDisplayLabel(value: { ar: string; en: string }) {
  return value.ar || value.en || "بدون عنوان";
}

function getServiceLabel(slug: string, categories: ManagedWorkCategory[]) {
  const service = categories.find((item) => item.slug === slug);
  return service?.title.ar ?? slug;
}

function clampIndex(value: number, length: number) {
  if (length <= 0) {
    return 0;
  }

  return Math.max(0, Math.min(value, length - 1));
}

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

function softPanelClassName(extra = "") {
  return `rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4 ${extra}`.trim();
}

export function AdminDashboard({
  initialContent,
  locale,
}: AdminDashboardProps) {
  const router = useRouter();
  const initialSnapshot = useRef(structuredClone(initialContent));
  const [content, setContent] = useState(() => structuredClone(initialContent));
  const [activeTab, setActiveTab] = useState<AdminTab>("works");
  const [selectedWorkIndex, setSelectedWorkIndex] = useState(0);
  const [selectedBlogIndex, setSelectedBlogIndex] = useState(0);
  const [selectedTestimonialIndex, setSelectedTestimonialIndex] = useState(0);
  const [worksCategoryFilter, setWorksCategoryFilter] = useState("all");
  const [activeTeamGroupKey, setActiveTeamGroupKey] = useState<TeamGroupKey>(
    initialContent.teamGroups[0]?.key ?? "leadership",
  );
  const [selectedTeamMemberIndex, setSelectedTeamMemberIndex] = useState(0);
  const [isWorksSubmenuOpen, setIsWorksSubmenuOpen] = useState(false);
  const [isTeamSubmenuOpen, setIsTeamSubmenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();
  const [isLoggingOut, startLoggingOut] = useTransition();

  const hasChanges = useMemo(() => {
    return JSON.stringify(content) !== JSON.stringify(initialSnapshot.current);
  }, [content]);

  const teamMembersCount = useMemo(
    () => content.teamGroups.reduce((total, group) => total + group.members.length, 0),
    [content.teamGroups],
  );

  const activeTeamGroupIndex = Math.max(
    0,
    content.teamGroups.findIndex((group) => group.key === activeTeamGroupKey),
  );
  const activeTeamGroup =
    content.teamGroups[activeTeamGroupIndex] ?? content.teamGroups[0];
  const selectedTeamMember =
    activeTeamGroup?.members[selectedTeamMemberIndex] ?? null;
  const selectedWork = content.works[selectedWorkIndex] ?? null;
  const selectedBlog = content.blogPosts[selectedBlogIndex] ?? null;
  const selectedTestimonial =
    content.testimonials[selectedTestimonialIndex] ?? null;
  const filteredWorks = useMemo(
    () =>
      content.works
        .map((work, index) => ({ index, work }))
        .filter(({ work }) =>
          worksCategoryFilter === "all" ? true : work.category === worksCategoryFilter,
        ),
    [content.works, worksCategoryFilter],
  );

  const tabs: TabItem[] = [
    {
      count: content.works.length,
      icon: BriefcaseBusiness,
      key: "works",
      label: "الأعمال",
    },
    {
      count: teamMembersCount,
      icon: Users,
      key: "team",
      label: "الفريق",
    },
    {
      count: content.blogPosts.length,
      icon: BookText,
      key: "blog",
      label: "التدوينات",
    },
    {
      count: content.testimonials.length,
      icon: MessageSquareQuote,
      key: "testimonials",
      label: "الشهادات",
    },
  ];
  const activeTabItem = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];

  useEffect(() => {
    if (activeTab !== "works" || filteredWorks.length === 0) {
      return;
    }

    const selectedWorkStillVisible = filteredWorks.some(
      ({ index }) => index === selectedWorkIndex,
    );

    if (!selectedWorkStillVisible) {
      setSelectedWorkIndex(filteredWorks[0].index);
    }
  }, [activeTab, filteredWorks, selectedWorkIndex]);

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

      initialSnapshot.current = structuredClone(payload.content);
      setContent(payload.content);
      showStatus("تم حفظ المحتوى بنجاح.", "success");
      router.refresh();
    });
  };

  const logout = () => {
    startLoggingOut(async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    });
  };

  const resetChanges = () => {
    const snapshot = structuredClone(initialSnapshot.current);
    setContent(snapshot);
    setSelectedWorkIndex(0);
    setSelectedBlogIndex(0);
    setSelectedTestimonialIndex(0);
    setActiveTeamGroupKey(snapshot.teamGroups[0]?.key ?? "leadership");
    setSelectedTeamMemberIndex(0);
    showStatus("تم التراجع عن التعديلات غير المحفوظة.", "success");
  };

  const addWork = () => {
    const nextIndex = content.works.length;
    const firstCategory = content.workCategories[0]?.slug ?? "creative-writing";
    updateContent((draft) => {
      draft.works.unshift(createWorkDraft(nextIndex, firstCategory));
    });
    setActiveTab("works");
    setSelectedWorkIndex(0);
  };

  const removeWork = (index: number) => {
    updateContent((draft) => {
      draft.works.splice(index, 1);
    });
    setSelectedWorkIndex((current) => clampIndex(current > index ? current - 1 : current, content.works.length - 1));
  };

  const addBlogPost = () => {
    const nextIndex = content.blogPosts.length;
    updateContent((draft) => {
      draft.blogPosts.unshift(createBlogDraft(nextIndex));
    });
    setActiveTab("blog");
    setSelectedBlogIndex(0);
  };

  const removeBlogPost = (index: number) => {
    updateContent((draft) => {
      draft.blogPosts.splice(index, 1);
    });
    setSelectedBlogIndex((current) => clampIndex(current > index ? current - 1 : current, content.blogPosts.length - 1));
  };

  const addTestimonial = () => {
    updateContent((draft) => {
      draft.testimonials.unshift(createTestimonialDraft());
    });
    setActiveTab("testimonials");
    setSelectedTestimonialIndex(0);
  };

  const removeTestimonial = (index: number) => {
    updateContent((draft) => {
      draft.testimonials.splice(index, 1);
    });
    setSelectedTestimonialIndex((current) =>
      clampIndex(current > index ? current - 1 : current, content.testimonials.length - 1),
    );
  };

  const addTeamMember = () => {
    const groupIndex = activeTeamGroupIndex;
    const nextIndex = activeTeamGroup?.members.length ?? 0;

    updateContent((draft) => {
      draft.teamGroups[groupIndex].members.push(createTeamMemberDraft(nextIndex));
    });
    setActiveTab("team");
    setSelectedTeamMemberIndex(nextIndex);
  };

  const removeTeamMember = (index: number) => {
    const groupIndex = activeTeamGroupIndex;
    updateContent((draft) => {
      draft.teamGroups[groupIndex].members.splice(index, 1);
    });
    setSelectedTeamMemberIndex((current) =>
      clampIndex(current > index ? current - 1 : current, (activeTeamGroup?.members.length ?? 1) - 1),
    );
  };

  const handlePrimaryAdd = () => {
    if (activeTab === "works") {
      addWork();
      return;
    }

    if (activeTab === "team") {
      addTeamMember();
      return;
    }

    if (activeTab === "blog") {
      addBlogPost();
      return;
    }

    addTestimonial();
  };

  const handleSidebarTabClick = (tabKey: AdminTab) => {
    if (tabKey === "works") {
      setActiveTab("works");
      setIsWorksSubmenuOpen((current) => (activeTab === "works" ? !current : true));
      setIsTeamSubmenuOpen(false);
      return;
    }

    if (tabKey === "team") {
      setActiveTab("team");
      setIsTeamSubmenuOpen((current) => (activeTab === "team" ? !current : true));
      setIsWorksSubmenuOpen(false);
      return;
    }

    setActiveTab(tabKey);
    setIsWorksSubmenuOpen(false);
    setIsTeamSubmenuOpen(false);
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
                    placeholder="ابحث داخل القسم الحالي"
                    value={searchQuery}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3" dir="rtl">
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.14)] transition hover:-translate-y-[1px] hover:brightness-105"
                    onClick={handlePrimaryAdd}
                    type="button"
                  >
                    <Plus size={15} />
                    إضافة {activeTabItem.label}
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
                  <div className="flex items-center gap-3 rounded-full border border-black/6 bg-white px-3 py-2.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#eef1f5] text-[#17181b]">
                      <CircleUserRound size={18} />
                    </span>
                    <div className="text-start leading-tight">
                      <p className="text-sm font-black text-[#17181b]">مدير الموقع</p>
                      <p className="mt-1 text-xs text-[#8a8f98]">dr.usb3@gmail.com</p>
                    </div>
                    <ChevronDown className="text-[#8a8f98]" size={15} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 py-6 md:px-6 lg:px-8">
            <div className="mx-auto max-w-[88rem]" dir="rtl">
              <div className="mb-4 md:hidden">
                <div className="flex flex-wrap items-center gap-2 rounded-[1.5rem] border border-black/5 bg-white p-2">
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.key;

                    return (
                      <button
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                          isActive
                            ? "bg-[#17181b] text-white"
                            : "text-[#3a4352] hover:bg-black/4"
                        }`}
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        type="button"
                      >
                        <tab.icon size={15} />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={panelClassName("mb-6 px-5 py-4 md:px-6")}>
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#8a8f98]">
                      <span>لوحة التحكم</span>
                      <span>/</span>
                      <span className="font-semibold text-[#20242c]">{activeTabItem.label}</span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-[#fcfcfd] px-3 py-1.5 text-xs font-semibold text-[#7d8694]">
                      {locale === "ar" ? "الواجهة العربية" : "English interface"}
                    </div>
                    <h1 className="mt-3 text-2xl font-black text-[#17181b] md:text-[2.15rem]">
                      إدارة {activeTabItem.label}
                    </h1>
                    <p className="mt-2 text-sm leading-7 text-[#8a8f98] md:text-base">
                      أضف وعدّل واحذف المحتوى من واجهة داخلية واحدة، بنفس هدوء وبنية لوحات الإدارة الحديثة.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[28rem]">
                    <div className={softPanelClassName("px-4 py-3")}>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                        القسم النشط
                      </p>
                      <p className="mt-2 text-lg font-black text-[#20242c]">
                        {activeTabItem.label}
                      </p>
                    </div>
                    <div className={softPanelClassName("px-4 py-3")}>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                        عناصر هذا القسم
                      </p>
                      <p className="mt-2 text-lg font-black text-[#20242c]">
                        {activeTabItem.count}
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

        {activeTab === "works" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className={`${panelClassName()} md:col-span-3`}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-black">قائمة الأعمال</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    اختر تصنيفًا ثم افتح المشروع الذي تريد تحريره.
                  </p>
                </div>
                <div className="w-full max-w-[12.5rem]">
                  <SelectInput
                    onChange={setWorksCategoryFilter}
                    options={[
                      { label: "كل التصنيفات", value: "all" },
                      ...content.workCategories.map((service) => ({
                        label: service.title.ar,
                        value: service.slug,
                      })),
                    ]}
                    value={worksCategoryFilter}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {filteredWorks.length === 0 ? (
                  <div className="rounded-[1.5rem] border border-dashed border-[var(--color-border)] bg-white/55 px-4 py-5 text-sm leading-7 text-[var(--color-text-muted)]">
                    لا توجد أعمال ضمن هذا التصنيف حاليًا.
                  </div>
                ) : null}
                {filteredWorks.map(({ work, index }) => {
                  const isActive = selectedWorkIndex === index;

                  return (
                    <button
                      className={`w-full rounded-[1.5rem] border px-4 py-4 text-start transition ${
                        isActive
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                          : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                      }`}
                      key={`${work.slug}-${index}`}
                      onClick={() => setSelectedWorkIndex(index)}
                      type="button"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-base font-black">
                            {getDisplayLabel(work.title)}
                          </p>
                          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                            {getServiceLabel(work.category, content.workCategories)}
                          </p>
                        </div>
                        <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                          {index + 1}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`${panelClassName()} md:col-span-9`}>
              {selectedWork ? (
                <>
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-2xl font-black">تحرير العمل</p>
                      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                        حدث العنوان والنبذة والمخرجات والنتائج، ثم احفظ التغييرات.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      {selectedWork.slug ? (
                        <Link
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                          href={`/works/${selectedWork.slug}`}
                          target="_blank"
                        >
                          معاينة المشروع
                          <ExternalLink size={15} />
                        </Link>
                      ) : null}
                      <button
                        className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white"
                        onClick={() => removeWork(selectedWorkIndex)}
                        type="button"
                      >
                        <Trash2 size={15} />
                        حذف العمل
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <Field label="عنوان العمل بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].title.ar = value;
                          })
                        }
                        value={selectedWork.title.ar}
                      />
                    </Field>
                    <Field label="عنوان العمل بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].title.en = value;
                          })
                        }
                        value={selectedWork.title.en}
                      />
                    </Field>
                    <Field label="اسم الجهة بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].client.ar = value;
                          })
                        }
                        value={selectedWork.client.ar}
                      />
                    </Field>
                    <Field label="اسم الجهة بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].client.en = value;
                          })
                        }
                        value={selectedWork.client.en}
                      />
                    </Field>
                    <Field label="الرابط المختصر">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].slug = value;
                          })
                        }
                        value={selectedWork.slug}
                      />
                    </Field>
                    <Field label="قسم العمل">
                      <SelectInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].category = value;
                          })
                        }
                        options={content.workCategories.map((service) => ({
                          label: service.title.ar,
                          value: service.slug,
                        }))}
                        value={selectedWork.category}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="صورة الغلاف">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].coverImage = value;
                          })
                        }
                        placeholder="/works/cover.jpg"
                        value={selectedWork.coverImage ?? ""}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="وصف مختصر بالعربية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].excerpt.ar = value;
                          })
                        }
                        rows={4}
                        value={selectedWork.excerpt.ar}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="وصف مختصر بالإنجليزية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].excerpt.en = value;
                          })
                        }
                        rows={4}
                        value={selectedWork.excerpt.en}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="نبذة المشروع بالعربية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].summary.ar = value;
                          })
                        }
                        rows={5}
                        value={selectedWork.summary.ar}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="نبذة المشروع بالإنجليزية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].summary.en = value;
                          })
                        }
                        rows={5}
                        value={selectedWork.summary.en}
                      />
                    </Field>
                    <Field
                      hint="اكتب كل مخرج في سطر مستقل."
                      label="المخرجات بالعربية"
                    >
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].deliverables.ar = parseLines(value);
                          })
                        }
                        rows={6}
                        value={selectedWork.deliverables.ar.join("\n")}
                      />
                    </Field>
                    <Field
                      hint="Write one deliverable per line."
                      label="المخرجات بالإنجليزية"
                    >
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].deliverables.en = parseLines(value);
                          })
                        }
                        rows={6}
                        value={selectedWork.deliverables.en.join("\n")}
                      />
                    </Field>
                    <Field
                      hint="اكتب كل نتيجة في سطر مستقل."
                      label="النتائج بالعربية"
                    >
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].results.ar = parseLines(value);
                          })
                        }
                        rows={6}
                        value={selectedWork.results.ar.join("\n")}
                      />
                    </Field>
                    <Field
                      hint="Write one result per line."
                      label="النتائج بالإنجليزية"
                    >
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.works[selectedWorkIndex].results.en = parseLines(value);
                          })
                        }
                        rows={6}
                        value={selectedWork.results.en.join("\n")}
                      />
                    </Field>
                  </div>
                </>
              ) : (
                <EmptyState
                  actionLabel="إضافة أول عمل"
                  onAction={addWork}
                  title="لا يوجد أعمال بعد"
                />
              )}
            </div>
          </div>
        ) : null}

        {activeTab === "team" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-[22rem,minmax(0,1fr)]">
            <div className={panelClassName()}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-black">أقسام الفريق</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    اختر القسم ثم أضف أعضاءه أو عدّل بياناتهم.
                  </p>
                </div>
                <button
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  onClick={addTeamMember}
                  type="button"
                >
                  <Plus size={15} />
                  إضافة شخص
                </button>
              </div>

              <div className="mt-5 grid gap-3">
                {content.teamGroups.map((group) => {
                  const isActive = group.key === activeTeamGroupKey;

                  return (
                    <button
                      className={`w-full rounded-[1.5rem] border px-4 py-4 text-start transition ${
                        isActive
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                          : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                      }`}
                      key={group.key}
                      onClick={() => {
                        setActiveTeamGroupKey(group.key);
                        setSelectedTeamMemberIndex(0);
                      }}
                      type="button"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-base font-black">
                          {getDisplayLabel(group.title)}
                        </p>
                        <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                          {group.members.length}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-7 text-[var(--color-text-muted)]">
                        {getDisplayLabel(group.description)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                <p className="text-sm font-black">أعضاء القسم</p>
                <div className="mt-3 space-y-2.5">
                  {activeTeamGroup?.members.map((member, index) => {
                    const isActive = selectedTeamMemberIndex === index;

                    return (
                      <button
                        className={`w-full rounded-[1.3rem] border px-4 py-3 text-start transition ${
                          isActive
                            ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                            : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                        }`}
                        key={`${member.email}-${index}`}
                        onClick={() => setSelectedTeamMemberIndex(index)}
                        type="button"
                      >
                        <p className="text-sm font-semibold">
                          {getDisplayLabel(member.name)}
                        </p>
                        <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                          {getDisplayLabel(member.title)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={panelClassName()}>
              {activeTeamGroup ? (
                <div className="space-y-8">
                  <div>
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-2xl font-black">تحرير القسم</p>
                        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                          عدّل اسم القسم ووصفه، ثم تحكم في بيانات أعضاء الفريق.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)]/8 px-4 py-2 text-sm font-semibold text-[var(--color-primary)]">
                        <LayoutGrid size={15} />
                        {activeTeamGroup.members.length} أعضاء
                      </span>
                    </div>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                      <Field label="اسم القسم بالعربية">
                        <TextInput
                          onChange={(value) =>
                            updateContent((draft) => {
                              draft.teamGroups[activeTeamGroupIndex].title.ar = value;
                            })
                          }
                          value={activeTeamGroup.title.ar}
                        />
                      </Field>
                      <Field label="اسم القسم بالإنجليزية">
                        <TextInput
                          onChange={(value) =>
                            updateContent((draft) => {
                              draft.teamGroups[activeTeamGroupIndex].title.en = value;
                            })
                          }
                          value={activeTeamGroup.title.en}
                        />
                      </Field>
                      <Field className="md:col-span-2" label="وصف القسم بالعربية">
                        <TextArea
                          onChange={(value) =>
                            updateContent((draft) => {
                              draft.teamGroups[activeTeamGroupIndex].description.ar = value;
                            })
                          }
                          rows={4}
                          value={activeTeamGroup.description.ar}
                        />
                      </Field>
                      <Field className="md:col-span-2" label="وصف القسم بالإنجليزية">
                        <TextArea
                          onChange={(value) =>
                            updateContent((draft) => {
                              draft.teamGroups[activeTeamGroupIndex].description.en = value;
                            })
                          }
                          rows={4}
                          value={activeTeamGroup.description.en}
                        />
                      </Field>
                      <Field className="md:col-span-2" label="خلفية القسم">
                        <TextInput
                          onChange={(value) =>
                            updateContent((draft) => {
                              draft.teamGroups[activeTeamGroupIndex].accent = value;
                            })
                          }
                          value={activeTeamGroup.accent}
                        />
                      </Field>
                    </div>
                  </div>

                  <div className="border-t border-[var(--color-border)] pt-8">
                    {selectedTeamMember ? (
                      <>
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div>
                            <p className="text-2xl font-black">تحرير العضو</p>
                            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                              حدّث الاسم والمسمى وصورته وروابطه الاجتماعية.
                            </p>
                          </div>
                          <button
                            className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white"
                            onClick={() => removeTeamMember(selectedTeamMemberIndex)}
                            type="button"
                          >
                            <Trash2 size={15} />
                            حذف العضو
                          </button>
                        </div>

                        <div className="mt-6 grid gap-6 md:grid-cols-2">
                          <Field label="الاسم بالعربية">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].name.ar = value;
                                })
                              }
                              value={selectedTeamMember.name.ar}
                            />
                          </Field>
                          <Field label="الاسم بالإنجليزية">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].name.en = value;
                                })
                              }
                              value={selectedTeamMember.name.en}
                            />
                          </Field>
                          <Field label="المسمى بالعربية">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].title.ar = value;
                                })
                              }
                              value={selectedTeamMember.title.ar}
                            />
                          </Field>
                          <Field label="المسمى بالإنجليزية">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].title.en = value;
                                })
                              }
                              value={selectedTeamMember.title.en}
                            />
                          </Field>
                          <Field className="md:col-span-2" label="مسار الصورة">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].image = value;
                                })
                              }
                              value={selectedTeamMember.image}
                            />
                          </Field>
                          <Field label="البريد الإلكتروني">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].email = value;
                                })
                              }
                              value={selectedTeamMember.email}
                            />
                          </Field>
                          <Field label="رابط Instagram">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].instagram = value;
                                })
                              }
                              value={selectedTeamMember.instagram}
                            />
                          </Field>
                          <Field label="رابط X">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].twitter = value;
                                })
                              }
                              value={selectedTeamMember.twitter}
                            />
                          </Field>
                          <Field label="رابط LinkedIn">
                            <TextInput
                              onChange={(value) =>
                                updateContent((draft) => {
                                  draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].linkedin = value;
                                })
                              }
                              value={selectedTeamMember.linkedin}
                            />
                          </Field>
                        </div>
                      </>
                    ) : (
                      <EmptyState
                        actionLabel="إضافة أول عضو"
                        onAction={addTeamMember}
                        title="لا يوجد أعضاء في هذا القسم"
                      />
                    )}
                  </div>
                </div>
              ) : (
                <EmptyState
                  actionLabel="إضافة قسم لاحقًا"
                  onAction={() => undefined}
                  title="لا توجد أقسام فريق"
                />
              )}
            </div>
          </div>
        ) : null}

        {activeTab === "blog" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-[24rem,minmax(0,1fr)]">
            <div className={panelClassName()}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-black">قائمة التدوينات</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    أضف التدوينات وعدّل عنوانها ومحتواها والكاتب.
                  </p>
                </div>
                <button
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  onClick={addBlogPost}
                  type="button"
                >
                  <Plus size={15} />
                  إضافة تدوينة
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {content.blogPosts.map((post, index) => {
                  const isActive = selectedBlogIndex === index;

                  return (
                    <button
                      className={`w-full rounded-[1.5rem] border px-4 py-4 text-start transition ${
                        isActive
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                          : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                      }`}
                      key={`${post.slug}-${index}`}
                      onClick={() => setSelectedBlogIndex(index)}
                      type="button"
                    >
                      <p className="text-base font-black">{getDisplayLabel(post.title)}</p>
                      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                        {getDisplayLabel(post.author)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={panelClassName()}>
              {selectedBlog ? (
                <>
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-2xl font-black">تحرير التدوينة</p>
                      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                        أدر العنوان والوصف والمحتوى والكاتب من نفس الشاشة.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      {selectedBlog.slug ? (
                        <Link
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                          href={`/blog/${selectedBlog.slug}`}
                          target="_blank"
                        >
                          معاينة التدوينة
                          <ExternalLink size={15} />
                        </Link>
                      ) : null}
                      <button
                        className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white"
                        onClick={() => removeBlogPost(selectedBlogIndex)}
                        type="button"
                      >
                        <Trash2 size={15} />
                        حذف التدوينة
                      </button>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <Field label="عنوان التدوينة بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].title.ar = value;
                          })
                        }
                        value={selectedBlog.title.ar}
                      />
                    </Field>
                    <Field label="عنوان التدوينة بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].title.en = value;
                          })
                        }
                        value={selectedBlog.title.en}
                      />
                    </Field>
                    <Field label="الرابط المختصر">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].slug = value;
                          })
                        }
                        value={selectedBlog.slug}
                      />
                    </Field>
                    <Field label="اسم الكاتب بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].author.ar = value;
                          })
                        }
                        value={selectedBlog.author.ar}
                      />
                    </Field>
                    <Field label="اسم الكاتب بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].author.en = value;
                          })
                        }
                        value={selectedBlog.author.en}
                      />
                    </Field>
                    <Field label="التصنيف بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].category.ar = value;
                          })
                        }
                        value={selectedBlog.category.ar}
                      />
                    </Field>
                    <Field label="التصنيف بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].category.en = value;
                          })
                        }
                        value={selectedBlog.category.en}
                      />
                    </Field>
                    <Field label="القسم بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].section.ar = value;
                          })
                        }
                        value={selectedBlog.section.ar}
                      />
                    </Field>
                    <Field label="القسم بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].section.en = value;
                          })
                        }
                        value={selectedBlog.section.en}
                      />
                    </Field>
                    <Field label="مدة القراءة بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].readTime.ar = value;
                          })
                        }
                        value={selectedBlog.readTime.ar}
                      />
                    </Field>
                    <Field label="مدة القراءة بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].readTime.en = value;
                          })
                        }
                        value={selectedBlog.readTime.en}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="ملخص التدوينة بالعربية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].excerpt.ar = value;
                          })
                        }
                        rows={4}
                        value={selectedBlog.excerpt.ar}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="ملخص التدوينة بالإنجليزية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].excerpt.en = value;
                          })
                        }
                        rows={4}
                        value={selectedBlog.excerpt.en}
                      />
                    </Field>
                    <Field
                      className="md:col-span-2"
                      hint="اكتب كل فقرة في سطر مستقل."
                      label="محتوى التدوينة بالعربية"
                    >
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].content.ar = parseLines(value);
                          })
                        }
                        rows={10}
                        value={selectedBlog.content.ar.join("\n")}
                      />
                    </Field>
                    <Field
                      className="md:col-span-2"
                      hint="Write one paragraph per line."
                      label="محتوى التدوينة بالإنجليزية"
                    >
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.blogPosts[selectedBlogIndex].content.en = parseLines(value);
                          })
                        }
                        rows={10}
                        value={selectedBlog.content.en.join("\n")}
                      />
                    </Field>
                  </div>
                </>
              ) : (
                <EmptyState
                  actionLabel="إضافة أول تدوينة"
                  onAction={addBlogPost}
                  title="لا توجد تدوينات بعد"
                />
              )}
            </div>
          </div>
        ) : null}

        {activeTab === "testimonials" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-[24rem,minmax(0,1fr)]">
            <div className={panelClassName()}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-black">قائمة الشهادات</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    أضف آراء العملاء والشركاء مع الصورة والمنصب.
                  </p>
                </div>
                <button
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  onClick={addTestimonial}
                  type="button"
                >
                  <Plus size={15} />
                  إضافة شهادة
                </button>
              </div>

              <div className="mt-5 space-y-3">
                {content.testimonials.map((item, index) => {
                  const isActive = selectedTestimonialIndex === index;

                  return (
                    <button
                      className={`w-full rounded-[1.5rem] border px-4 py-4 text-start transition ${
                        isActive
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                          : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                      }`}
                      key={`${item.author.ar}-${index}`}
                      onClick={() => setSelectedTestimonialIndex(index)}
                      type="button"
                    >
                      <p className="text-base font-black">
                        {getDisplayLabel(item.author)}
                      </p>
                      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                        {getDisplayLabel(item.role)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={panelClassName()}>
              {selectedTestimonial ? (
                <>
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-2xl font-black">تحرير الشهادة</p>
                      <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                        عدّل اسم صاحب الشهادة ومنصبه والنص والصورة.
                      </p>
                    </div>
                    <button
                      className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white"
                      onClick={() => removeTestimonial(selectedTestimonialIndex)}
                      type="button"
                    >
                      <Trash2 size={15} />
                      حذف الشهادة
                    </button>
                  </div>

                  <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <Field label="اسم صاحب الشهادة بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.testimonials[selectedTestimonialIndex].author.ar = value;
                          })
                        }
                        value={selectedTestimonial.author.ar}
                      />
                    </Field>
                    <Field label="اسم صاحب الشهادة بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.testimonials[selectedTestimonialIndex].author.en = value;
                          })
                        }
                        value={selectedTestimonial.author.en}
                      />
                    </Field>
                    <Field label="المسمى بالعربية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.testimonials[selectedTestimonialIndex].role.ar = value;
                          })
                        }
                        value={selectedTestimonial.role.ar}
                      />
                    </Field>
                    <Field label="المسمى بالإنجليزية">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.testimonials[selectedTestimonialIndex].role.en = value;
                          })
                        }
                        value={selectedTestimonial.role.en}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="مسار الصورة">
                      <TextInput
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.testimonials[selectedTestimonialIndex].portrait = value;
                          })
                        }
                        value={selectedTestimonial.portrait}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="نص الشهادة بالعربية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.testimonials[selectedTestimonialIndex].quote.ar = value;
                          })
                        }
                        rows={5}
                        value={selectedTestimonial.quote.ar}
                      />
                    </Field>
                    <Field className="md:col-span-2" label="نص الشهادة بالإنجليزية">
                      <TextArea
                        onChange={(value) =>
                          updateContent((draft) => {
                            draft.testimonials[selectedTestimonialIndex].quote.en = value;
                          })
                        }
                        rows={5}
                        value={selectedTestimonial.quote.en}
                      />
                    </Field>
                  </div>
                </>
              ) : (
                <EmptyState
                  actionLabel="إضافة أول شهادة"
                  onAction={addTestimonial}
                  title="لا توجد شهادات بعد"
                />
              )}
            </div>
          </div>
        ) : null}
            </div>
          </div>
        </div>

        <aside className="order-2 hidden border-s border-black/5 bg-white/86 px-5 py-6 md:sticky md:top-0 md:col-span-2 md:flex md:h-screen md:flex-col">
          <div className="pb-8">
            <p className="text-[1.65rem] font-black tracking-tight text-[#141414]">
              ضمة
            </p>
            <p className="mt-1 text-sm text-[#8a8f98]">Content control panel</p>
          </div>

          <div className="space-y-6" dir="rtl">
            <div>
              <p className="mb-3 px-2 text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                المحتوى
              </p>
              <div className="space-y-1.5">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.key;

                  return (
                    <div className="space-y-2" key={tab.key}>
                      <button
                        className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? "bg-[#17181b] text-white shadow-[0_16px_30px_rgba(17,24,39,0.16)]"
                            : "text-[#3a4352] hover:bg-black/4"
                        }`}
                        onClick={() => handleSidebarTabClick(tab.key)}
                        type="button"
                      >
                        <span className="flex items-center gap-3">
                          <tab.icon size={16} />
                          {tab.label}
                        </span>
                        <span
                          className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
                            isActive
                              ? "bg-white/14 text-white"
                              : "bg-[#eef1f5] text-[#636b77]"
                          }`}
                        >
                          {tab.count}
                        </span>
                      </button>

                      {tab.key === "works" && isWorksSubmenuOpen ? (
                        <div className="ms-4 rounded-[1.4rem] border border-black/5 bg-[#fcfcfd] p-2">
                          <Link
                            className="flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                            href="/admin/work-categories"
                          >
                            <LayoutGrid size={15} />
                            تصنيف الأعمال
                          </Link>
                        </div>
                      ) : null}

                      {tab.key === "team" && isTeamSubmenuOpen ? (
                        <div className="ms-4 rounded-[1.4rem] border border-black/5 bg-[#fcfcfd] p-2">
                          <Link
                            className="flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                            href="/admin/team-groups"
                          >
                            <LayoutGrid size={15} />
                            الأقسام
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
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
              <p className="text-sm font-black text-[#20242c]">حالة الجلسة</p>
              <p className="mt-2 text-sm leading-7 text-[#8a8f98]">
                مدير الموقع مسجل الدخول ويمكنه تعديل المحتوى وحفظه مباشرة.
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
  placeholder,
  value,
}: {
  onChange: (value: string) => void;
  placeholder?: string;
  value: string;
}) {
  return (
    <input
      className="w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] dark:bg-white/5"
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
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

function SelectInput({
  onChange,
  options,
  value,
}: {
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string }>;
  value: string;
}) {
  return (
    <select
      className="w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition focus:border-[var(--color-primary)] dark:bg-white/5"
      onChange={(event) => onChange(event.target.value)}
      value={value}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
