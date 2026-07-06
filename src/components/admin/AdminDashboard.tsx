"use client";

import {
  ArrowDown,
  ArrowUp,
  Bell,
  BookText,
  BriefcaseBusiness,
  Check,
  CircleCheckBig,
  CircleDashed,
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
  Upload,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import {
  type ChangeEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";

import { AdminProfileMenu } from "@/components/admin/AdminProfileMenu";
import { BlogPostCover } from "@/components/blog/BlogPostCover";
import { Link, useRouter } from "@/i18n/navigation";
import { uploadAdminMedia } from "@/lib/admin-media-client";
import {
  adminImageAccept,
  adminSupportedImageFormatsLabel,
} from "@/lib/admin-media";
import { getAdminRoleLabel } from "@/lib/admin-users";
import { getDisplayImageSrc } from "@/lib/image-utils";
import {
  managedPageKeys,
  type ManagedPageKey,
  type ManagedSiteSettings,
} from "@/lib/site-settings-shared";
import {
  type AppLocale,
} from "@/lib/site-data";
import {
  type ManagedAdminUser,
  type ManagedContent,
  type ManagedTeamGroup,
  type ManagedTeamMember,
  type ManagedTestimonial,
  type ManagedWork,
  type ManagedWorkCategory,
  type TeamGroupKey,
} from "@/lib/cms-types";

type AdminDashboardProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  initialSiteSettings: ManagedSiteSettings;
  initialTab?: AdminTab;
  locale: AppLocale;
};

type AdminTab = "works" | "team" | "logos" | "blog" | "testimonials";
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
    gallery: [],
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

function createTestimonialDraft(): ManagedTestimonial {
  return {
    author: createLocalizedText("اسم صاحب الشهادة"),
    portrait: "/testimonials/female.png",
    quote: createLocalizedText("اكتب الشهادة هنا."),
    role: createLocalizedText("المنصب أو الجهة"),
  };
}

function createTeamMemberDraft(index: number): ManagedTeamMember {
  return {
    email: `team${index + 1}@dhamma.om`,
    image: "",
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

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <rect
        height="14"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.8"
        width="14"
        x="5"
        y="5"
      />
      <circle
        cx="12"
        cy="12"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="16.6" cy="7.4" fill="currentColor" r="1.1" />
    </svg>
  );
}

function TwitterIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M18.9 3H22l-6.76 7.73L23 21h-6.1l-4.78-6.26L6.64 21H3.52l7.23-8.26L3 3h6.25l4.32 5.72zm-1.07 16.17h1.69L8.33 4.74H6.52z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M6.94 8.5H3.56V20h3.38zM5.25 3a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94M20.44 12.54c0-3.41-1.82-5-4.24-5-1.95 0-2.82 1.08-3.31 1.83V8.5H9.5c.05.57 0 11.5 0 11.5h3.38v-6.42c0-.34.03-.68.13-.92.27-.68.88-1.39 1.9-1.39 1.34 0 1.88 1.02 1.88 2.51V20h3.38z" />
    </svg>
  );
}

function getMemberSummary(
  group: ManagedTeamGroup,
  member: ManagedTeamMember,
  locale: AppLocale,
) {
  if (locale === "ar") {
    return `${member.title.ar} ضمن ${group.title.ar} وتسهم في تطوير مخرجات القسم وصناعة حضور أكثر وضوحًا للمشاريع.`;
  }

  return `${member.title.en} in the ${group.title.en} team, helping shape stronger project output and clearer presence.`;
}

function clampIndex(value: number, length: number) {
  if (length <= 0) {
    return 0;
  }

  return Math.max(0, Math.min(value, length - 1));
}

const pageVisibilityLabels: Record<ManagedPageKey, string> = {
  about: "صفحة من نحن",
  blog: "صفحة المدونة",
  contact: "صفحة تواصل معنا",
  services: "صفحة الخدمات",
  works: "صفحة الأعمال",
};

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

function softPanelClassName(extra = "") {
  return `rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4 ${extra}`.trim();
}

export function AdminDashboard({
  currentUser,
  initialContent,
  initialSiteSettings,
  initialTab,
  locale,
}: AdminDashboardProps) {
  const router = useRouter();
  const initialSnapshot = useRef(structuredClone(initialContent));
  const initialSiteSettingsSnapshot = useRef(structuredClone(initialSiteSettings));
  const [content, setContent] = useState(() => structuredClone(initialContent));
  const [siteSettings, setSiteSettings] = useState(() =>
    structuredClone(initialSiteSettings),
  );
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab ?? "works");
  const [selectedWorkIndex, setSelectedWorkIndex] = useState(0);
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
  const [isUploadingWorkImage, setIsUploadingWorkImage] = useState(false);
  const [workImageStatus, setWorkImageStatus] = useState("");
  const [workImageStatusTone, setWorkImageStatusTone] =
    useState<StatusTone>("success");
  const [isUploadingWorkGallery, setIsUploadingWorkGallery] = useState(false);
  const [workGalleryStatus, setWorkGalleryStatus] = useState("");
  const [workGalleryStatusTone, setWorkGalleryStatusTone] =
    useState<StatusTone>("success");
  const [isUploadingTeamImage, setIsUploadingTeamImage] = useState(false);
  const [teamImageStatus, setTeamImageStatus] = useState("");
  const [teamImageStatusTone, setTeamImageStatusTone] =
    useState<StatusTone>("success");
  const [isUploadingTestimonialImage, setIsUploadingTestimonialImage] =
    useState(false);
  const [testimonialImageStatus, setTestimonialImageStatus] = useState("");
  const [testimonialImageStatusTone, setTestimonialImageStatusTone] =
    useState<StatusTone>("success");
  const [isUploadingClientLogos, setIsUploadingClientLogos] = useState(false);
  const [clientLogosStatus, setClientLogosStatus] = useState("");
  const [clientLogosStatusTone, setClientLogosStatusTone] =
    useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();
  const [isLoggingOut, startLoggingOut] = useTransition();
  const workImageInputRef = useRef<HTMLInputElement | null>(null);
  const workGalleryInputRef = useRef<HTMLInputElement | null>(null);
  const teamImageInputRef = useRef<HTMLInputElement | null>(null);
  const testimonialImageInputRef = useRef<HTMLInputElement | null>(null);
  const clientLogosInputRef = useRef<HTMLInputElement | null>(null);

  const hasChanges = useMemo(() => {
    return (
      JSON.stringify(content) !== JSON.stringify(initialSnapshot.current) ||
      JSON.stringify(siteSettings) !==
        JSON.stringify(initialSiteSettingsSnapshot.current)
    );
  }, [content, siteSettings]);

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
  const filteredBlogPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return content.blogPosts;
    }

    return content.blogPosts.filter((post) =>
      [
        post.title.ar,
        post.title.en,
        post.author.ar,
        post.author.en,
        post.category.ar,
        post.category.en,
        post.section.ar,
        post.section.en,
        post.slug,
      ].some((value) => value.toLowerCase().includes(query)),
    );
  }, [content.blogPosts, searchQuery]);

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
      count: content.clientLogos.length,
      icon: Upload,
      key: "logos",
      label: "شعارات العملاء",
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

  useEffect(() => {
    setWorkImageStatus("");
    setWorkGalleryStatus("");
  }, [selectedWorkIndex]);

  const updateContent = (recipe: (draft: ManagedContent) => void) => {
    setContent((current) => {
      const next = structuredClone(current);
      recipe(next);
      return next;
    });
  };

  const updateSiteSettings = (recipe: (draft: ManagedSiteSettings) => void) => {
    setSiteSettings((current) => {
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

      const [contentResponse, siteSettingsResponse] = await Promise.all([
        fetch("/api/admin/content", {
          body: JSON.stringify(content),
          headers: {
            "Content-Type": "application/json",
          },
          method: "PUT",
        }),
        fetch("/api/admin/site-settings", {
          body: JSON.stringify(siteSettings),
          headers: {
            "Content-Type": "application/json",
          },
          method: "PUT",
        }),
      ]);

      const contentPayload = (await contentResponse.json().catch(() => null)) as
        | { content?: ManagedContent; message?: string }
        | null;
      const siteSettingsPayload = (await siteSettingsResponse
        .json()
        .catch(() => null)) as
        | { message?: string; settings?: ManagedSiteSettings }
        | null;

      if (!contentResponse.ok || !contentPayload?.content) {
        showStatus(contentPayload?.message ?? "تعذر حفظ المحتوى.", "error");
        return;
      }

      if (!siteSettingsResponse.ok || !siteSettingsPayload?.settings) {
        showStatus(
          siteSettingsPayload?.message ?? "تعذر حفظ إعدادات الظهور.",
          "error",
        );
        return;
      }

      initialSnapshot.current = structuredClone(contentPayload.content);
      initialSiteSettingsSnapshot.current = structuredClone(
        siteSettingsPayload.settings,
      );
      setContent(contentPayload.content);
      setSiteSettings(siteSettingsPayload.settings);
      showStatus("تم حفظ المحتوى والإعدادات بنجاح.", "success");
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
    const contentSnapshot = structuredClone(initialSnapshot.current);
    const settingsSnapshot = structuredClone(initialSiteSettingsSnapshot.current);
    setContent(contentSnapshot);
    setSiteSettings(settingsSnapshot);
    setSelectedWorkIndex(0);
    setSelectedTestimonialIndex(0);
    setActiveTeamGroupKey(contentSnapshot.teamGroups[0]?.key ?? "leadership");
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

  const uploadWorkFile = async (file: File, slug: string) => {
    return uploadAdminMedia({
      file,
      folder: "works",
      slug,
    });
  };

  const uploadWorkImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file || !selectedWork) {
      event.target.value = "";
      return;
    }

    setIsUploadingWorkImage(true);
    setWorkImageStatus("");

    try {
      const imagePath = await uploadWorkFile(
        file,
        selectedWork.slug || selectedWork.title.ar || selectedWork.title.en || "work",
      );

      updateContent((draft) => {
        draft.works[selectedWorkIndex].coverImage = imagePath;
      });
      setWorkImageStatusTone("success");
      setWorkImageStatus("تم رفع الصورة، وسيتم تثبيت المسار بعد حفظ العمل.");
    } catch (error) {
      setWorkImageStatusTone("error");
      setWorkImageStatus(
        error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء رفع الصورة.",
      );
    } finally {
      setIsUploadingWorkImage(false);
      event.target.value = "";
    }
  };

  const uploadWorkGallery = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0 || !selectedWork) {
      event.target.value = "";
      return;
    }

    setIsUploadingWorkGallery(true);
    setWorkGalleryStatus("");

    try {
      const slug =
        selectedWork.slug || selectedWork.title.ar || selectedWork.title.en || "work";
      const uploadedPaths: string[] = [];

      for (const file of files) {
        uploadedPaths.push(await uploadWorkFile(file, slug));
      }

      updateContent((draft) => {
        const currentGallery = draft.works[selectedWorkIndex].gallery ?? [];
        draft.works[selectedWorkIndex].gallery = [...currentGallery, ...uploadedPaths];
      });
      setWorkGalleryStatusTone("success");
      setWorkGalleryStatus(
        files.length === 1
          ? "تم رفع صورة المشروع وإضافتها إلى المعرض."
          : `تم رفع ${files.length} صور وإضافتها إلى معرض المشروع.`,
      );
    } catch (error) {
      setWorkGalleryStatusTone("error");
      setWorkGalleryStatus(
        error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء رفع صور المشروع.",
      );
    } finally {
      setIsUploadingWorkGallery(false);
      event.target.value = "";
    }
  };

  const uploadTeamImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file || !selectedTeamMember || !activeTeamGroup) {
      event.target.value = "";
      return;
    }

    setIsUploadingTeamImage(true);
    setTeamImageStatus("");

    try {
      const imagePath = await uploadAdminMedia({
        file,
        folder: "team",
        slug:
          selectedTeamMember.name.ar ||
          selectedTeamMember.name.en ||
          activeTeamGroup.title.ar ||
          activeTeamGroup.title.en ||
          "team-member",
      });

      updateContent((draft) => {
        draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].image =
          imagePath;
      });
      setTeamImageStatusTone("success");
      setTeamImageStatus("تم رفع صورة العضو، وسيتم تثبيت المسار بعد الحفظ.");
    } catch (error) {
      setTeamImageStatusTone("error");
      setTeamImageStatus(
        error instanceof Error ? error.message : "تعذر رفع صورة العضو حاليًا.",
      );
    } finally {
      setIsUploadingTeamImage(false);
      event.target.value = "";
    }
  };

  const uploadTestimonialImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file || !selectedTestimonial) {
      event.target.value = "";
      return;
    }

    setIsUploadingTestimonialImage(true);
    setTestimonialImageStatus("");

    try {
      const imagePath = await uploadAdminMedia({
        file,
        folder: "testimonials",
        slug:
          selectedTestimonial.author.ar ||
          selectedTestimonial.author.en ||
          "testimonial",
      });

      updateContent((draft) => {
        draft.testimonials[selectedTestimonialIndex].portrait = imagePath;
      });
      setTestimonialImageStatusTone("success");
      setTestimonialImageStatus("تم رفع صورة الشهادة، وسيتم تثبيت المسار بعد الحفظ.");
    } catch (error) {
      setTestimonialImageStatusTone("error");
      setTestimonialImageStatus(
        error instanceof Error ? error.message : "تعذر رفع صورة الشهادة حاليًا.",
      );
    } finally {
      setIsUploadingTestimonialImage(false);
      event.target.value = "";
    }
  };

  const uploadClientLogos = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0) {
      event.target.value = "";
      return;
    }

    setIsUploadingClientLogos(true);
    setClientLogosStatus("");

    try {
      const uploadedPaths: string[] = [];

      for (const file of files) {
        uploadedPaths.push(
          await uploadAdminMedia({
            file,
            folder: "clients",
            slug: "client-logo",
          }),
        );
      }

      updateContent((draft) => {
        draft.clientLogos = [...draft.clientLogos, ...uploadedPaths];
      });
      setClientLogosStatusTone("success");
      setClientLogosStatus(
        files.length === 1
          ? "تم رفع الشعار، وسيظهر بعد الحفظ مباشرة في الشريط المتحرك."
          : `تم رفع ${files.length} شعارات، وسيتم تثبيت الترتيب والمسارات بعد الحفظ.`,
      );
    } catch (error) {
      setClientLogosStatusTone("error");
      setClientLogosStatus(
        error instanceof Error ? error.message : "تعذر رفع الشعارات حاليًا.",
      );
    } finally {
      setIsUploadingClientLogos(false);
      event.target.value = "";
    }
  };

  const moveClientLogo = (index: number, direction: "up" | "down") => {
    updateContent((draft) => {
      const targetIndex = direction === "up" ? index - 1 : index + 1;

      if (
        targetIndex < 0 ||
        targetIndex >= draft.clientLogos.length ||
        targetIndex === index
      ) {
        return;
      }

      const nextLogos = [...draft.clientLogos];
      const [movedLogo] = nextLogos.splice(index, 1);
      nextLogos.splice(targetIndex, 0, movedLogo);
      draft.clientLogos = nextLogos;
    });
  };

  const removeClientLogo = (index: number) => {
    updateContent((draft) => {
      draft.clientLogos = draft.clientLogos.filter((_, itemIndex) => itemIndex !== index);
    });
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

    if (activeTab === "logos") {
      clientLogosInputRef.current?.click();
      return;
    }

    if (activeTab === "blog") {
      router.push("/admin/blog-posts/new");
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

              <div className={panelClassName("mb-6 px-5 py-5 md:px-6")} dir="rtl">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-lg font-black text-[#20242c]">
                      إعدادات الظهور في الموقع
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">
                      من هنا يمكنك إخفاء الصفحات الرئيسية من الواجهة وإيقاف زر تغيير
                      اللغة عند الحاجة. التغييرات لا تُنشر إلا بعد الضغط على حفظ.
                    </p>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {managedPageKeys.map((pageKey) => {
                      const isVisible = siteSettings.pageVisibility[pageKey];

                      return (
                        <button
                          className={`flex min-w-[13rem] items-center justify-between rounded-[1.35rem] border px-4 py-3 text-right transition ${
                            isVisible
                              ? "border-[var(--color-primary)]/16 bg-[var(--color-primary)]/6"
                              : "border-black/6 bg-[#fcfcfd]"
                          }`}
                          key={pageKey}
                          onClick={() =>
                            updateSiteSettings((draft) => {
                              draft.pageVisibility[pageKey] =
                                !draft.pageVisibility[pageKey];
                            })
                          }
                          type="button"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#20242c]">
                              {pageVisibilityLabels[pageKey]}
                            </p>
                            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                              {isVisible ? "ظاهرة الآن" : "مخفية الآن"}
                            </p>
                          </div>
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                              isVisible
                                ? "bg-[var(--color-primary)] text-white"
                                : "bg-[#eef1f5] text-[#636b77]"
                            }`}
                          >
                            {isVisible ? "ON" : "OFF"}
                          </span>
                        </button>
                      );
                    })}

                    <button
                      className={`flex min-w-[13rem] items-center justify-between rounded-[1.35rem] border px-4 py-3 text-right transition ${
                        siteSettings.showLanguageSwitcher
                          ? "border-[var(--color-primary)]/16 bg-[var(--color-primary)]/6"
                          : "border-black/6 bg-[#fcfcfd]"
                      }`}
                      onClick={() =>
                        updateSiteSettings((draft) => {
                          draft.showLanguageSwitcher = !draft.showLanguageSwitcher;
                        })
                      }
                      type="button"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#20242c]">
                          زر تغيير اللغة
                        </p>
                        <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                          {siteSettings.showLanguageSwitcher
                            ? "ظاهر حاليًا في الموقع"
                            : "مخفي حاليًا من الموقع"}
                        </p>
                      </div>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                          siteSettings.showLanguageSwitcher
                            ? "bg-[var(--color-primary)] text-white"
                            : "bg-[#eef1f5] text-[#636b77]"
                        }`}
                      >
                        {siteSettings.showLanguageSwitcher ? "ON" : "OFF"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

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
                      <div className="space-y-3">
                        <TextInput
                          onChange={(value) =>
                            updateContent((draft) => {
                              draft.works[selectedWorkIndex].coverImage = value;
                            })
                          }
                          placeholder="/works/cover.jpg"
                          value={selectedWork.coverImage ?? ""}
                        />

                        <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-[#fcfcfd] p-4">
                          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-semibold">
                                رفع صورة من الجهاز
                              </p>
                              <p className="text-xs leading-6 text-[var(--color-text-muted)]">
                                يدعم {adminSupportedImageFormatsLabel} حتى 20MB. سيتم تحويل
                                الصورة تلقائيًا إلى WebP ثم حفظ مسارها مع العمل عند الضغط
                                على حفظ.
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <input
                                accept={adminImageAccept}
                                className="hidden"
                                onChange={uploadWorkImage}
                                ref={workImageInputRef}
                                type="file"
                              />
                              <button
                                className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                                disabled={isUploadingWorkImage}
                                onClick={() => workImageInputRef.current?.click()}
                                type="button"
                              >
                                <Upload size={15} />
                                {isUploadingWorkImage ? "جارٍ الرفع..." : "رفع من الجهاز"}
                              </button>
                              {selectedWork.coverImage ? (
                                <button
                                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text-muted)] transition hover:border-[#C27068] hover:text-[#C27068]"
                                  onClick={() =>
                                    updateContent((draft) => {
                                      draft.works[selectedWorkIndex].coverImage = "";
                                    })
                                  }
                                  type="button"
                                >
                                  <X size={15} />
                                  إزالة الصورة
                                </button>
                              ) : null}
                            </div>
                          </div>

                          {workImageStatus ? (
                            <div
                              className={`mt-3 rounded-[1rem] px-3 py-2 text-sm ${
                                workImageStatusTone === "success"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-rose-50 text-rose-700"
                              }`}
                            >
                              {workImageStatus}
                            </div>
                          ) : null}

                          {selectedWork.coverImage ? (
                            <div className="mt-4 overflow-hidden rounded-[1.25rem] border border-[var(--color-border)] bg-white">
                              <div className="relative aspect-[16/9] w-full">
                                <Image
                                  alt={getDisplayLabel(selectedWork.title)}
                                  className="object-cover"
                                  fill
                                  sizes="(max-width: 768px) 100vw, 48rem"
                                  src={getDisplayImageSrc(selectedWork.coverImage)}
                                  unoptimized
                                />
                              </div>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </Field>
                    <Field
                      className="md:col-span-2"
                      hint="هذه الصور ستظهر داخل صفحة المشروع بدل البطاقات التوضيحية الحالية."
                      label="صور المشروع"
                    >
                      <div className="space-y-4 rounded-[1.35rem] border border-[var(--color-border)] bg-[#fcfcfd] p-4">
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                          <div className="space-y-1">
                            <p className="text-sm font-semibold">معرض صور العمل</p>
                            <p className="text-xs leading-6 text-[var(--color-text-muted)]">
                              يمكنك رفع عدة صور دفعة واحدة، وسيتم تحويلها تلقائيًا إلى
                              WebP ثم عرضها داخل صفحة المشروع بتنسيق بصري مباشر.
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <input
                              accept={adminImageAccept}
                              className="hidden"
                              multiple
                              onChange={uploadWorkGallery}
                              ref={workGalleryInputRef}
                              type="file"
                            />
                            <button
                              className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                              disabled={isUploadingWorkGallery}
                              onClick={() => workGalleryInputRef.current?.click()}
                              type="button"
                            >
                              <Upload size={15} />
                              {isUploadingWorkGallery ? "جارٍ رفع الصور..." : "إضافة صور من الجهاز"}
                            </button>
                          </div>
                        </div>

                        {workGalleryStatus ? (
                          <div
                            className={`rounded-[1rem] px-3 py-2 text-sm ${
                              workGalleryStatusTone === "success"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {workGalleryStatus}
                          </div>
                        ) : null}

                        {selectedWork.gallery.length > 0 ? (
                          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                            {selectedWork.gallery.map((imagePath, imageIndex) => (
                              <div
                                className="overflow-hidden rounded-[1.25rem] border border-[var(--color-border)] bg-white"
                                key={`${imagePath}-${imageIndex}`}
                              >
                                <div className="relative aspect-[4/3] w-full">
                                  <Image
                                    alt={`${getDisplayLabel(selectedWork.title)} ${imageIndex + 1}`}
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
                                        draft.works[selectedWorkIndex].gallery = draft.works[
                                          selectedWorkIndex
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
                        ) : (
                          <div className="rounded-[1.2rem] border border-dashed border-[var(--color-border)] bg-white/70 px-4 py-5 text-sm leading-7 text-[var(--color-text-muted)]">
                            لا توجد صور مرفوعة لهذا المشروع حتى الآن.
                          </div>
                        )}
                      </div>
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
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className={`${panelClassName()} md:col-span-7`}>
              <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                <div>
                  <p className="text-lg font-black">استعراض الفريق</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    اختر القسم ثم اضغط على بطاقة العضو نفسها لبدء التعديل عليه.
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

              <div className="mt-6 overflow-x-auto pb-2">
                <div className="inline-flex min-w-max items-center gap-2 rounded-full border border-white/30 bg-white/72 p-1.5 backdrop-blur-xl">
                  {content.teamGroups.map((group) => (
                    <button
                      aria-pressed={activeTeamGroupKey === group.key}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
                        activeTeamGroupKey === group.key
                          ? "bg-[var(--color-primary)] text-white shadow-[0_14px_28px_rgba(30,70,79,0.18)]"
                          : "text-[var(--color-text)] hover:text-[var(--color-primary)]"
                      }`}
                      key={group.key}
                      onClick={() => {
                        setActiveTeamGroupKey(group.key);
                        setSelectedTeamMemberIndex(0);
                      }}
                      type="button"
                    >
                      <span>{getDisplayLabel(group.title)}</span>
                      <span
                        className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
                          activeTeamGroupKey === group.key
                            ? "bg-white/16 text-white"
                            : "bg-[var(--color-primary)]/8 text-[var(--color-primary)]"
                        }`}
                      >
                        {group.members.length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                {activeTeamGroup?.members.length ? (
                  <div className="grid justify-center gap-5 [grid-template-columns:repeat(auto-fit,minmax(18.75rem,19.75rem))]">
                    {activeTeamGroup.members.map((member, index) => {
                      const isActive = selectedTeamMemberIndex === index;

                      return (
                        <button
                          className="group block w-full max-w-[19.75rem] text-start"
                          key={`${member.email}-${index}`}
                          onClick={() => setSelectedTeamMemberIndex(index)}
                          type="button"
                        >
                          <article
                            className={`relative h-[33rem] w-full overflow-hidden rounded-[2.1rem] bg-[#e9efec] transition hover:-translate-y-1 dark:bg-[#20292d] ${
                              isActive
                                ? "shadow-[0_28px_70px_rgba(30,70,79,0.14)] ring-2 ring-[var(--color-accent)]/70"
                                : "shadow-[0_22px_60px_rgba(30,70,79,0.08)] ring-1 ring-white/80"
                            }`}
                          >
                            <Image
                              alt={member.name[locale]}
                              className="object-cover transition duration-700 group-hover:scale-[1.03]"
                              fill
                              sizes="(max-width: 768px) 100vw, 19.75rem"
                              src={getDisplayImageSrc(member.image)}
                              unoptimized
                            />
                            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(255,255,255,0.01)_26%,rgba(11,18,21,0.18)_54%,rgba(11,18,21,0.62)_100%)]" />
                            <div className="absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.05)_18%,rgba(19,28,31,0.2)_42%,rgba(11,18,21,0.84)_100%)]" />

                            <div className="absolute inset-x-4 bottom-4">
                              <div className="relative overflow-hidden rounded-[1.8rem] border border-white/18 bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.16)_24%,rgba(255,255,255,0.06)_100%)] p-4 shadow-[0_24px_48px_rgba(9,15,18,0.18)] backdrop-blur-[24px] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.14)_0%,rgba(31,43,48,0.34)_34%,rgba(11,18,21,0.52)_100%)]">
                                <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,rgba(234,207,155,0)_0%,rgba(234,207,155,0.16)_100%)]" />
                                <div className="flex items-center gap-2">
                                  <p className="text-[1.45rem] font-black leading-tight text-white">
                                    {member.name[locale]}
                                  </p>
                                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2f7d32] text-white shadow-[0_8px_18px_rgba(47,125,50,0.24)]">
                                    <Check size={14} strokeWidth={3} />
                                  </span>
                                </div>

                                <p className="mt-2 text-sm font-medium text-white/72">
                                  {member.title[locale]}
                                </p>

                                <p className="mt-3 max-w-[18rem] text-base leading-8 text-white/84">
                                  {getMemberSummary(activeTeamGroup, member, locale)}
                                </p>

                                <div className="mt-5 flex items-center gap-4 border-t border-white/14 pt-4 text-white/82">
                                  <span className="inline-flex h-8 w-8 items-center justify-center">
                                    <InstagramIcon className="h-[1.05rem] w-[1.05rem]" />
                                  </span>
                                  <span className="inline-flex h-8 w-8 items-center justify-center">
                                    <TwitterIcon className="h-[0.95rem] w-[0.95rem]" />
                                  </span>
                                  <span className="inline-flex h-8 w-8 items-center justify-center">
                                    <LinkedInIcon className="h-[1rem] w-[1rem]" />
                                  </span>
                                </div>
                              </div>
                            </div>
                          </article>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <EmptyState
                    actionLabel="إضافة أول عضو"
                    onAction={addTeamMember}
                    title="لا يوجد أعضاء في هذا القسم"
                  />
                )}
              </div>
            </div>

            <div className={`${panelClassName()} md:col-span-5`}>
              {activeTeamGroup ? (
                <div className="space-y-8">
                  {selectedTeamMember ? (
                    <>
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div>
                          <p className="text-2xl font-black">تحرير العضو</p>
                          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                            حدّث الاسم والمسمى وصورته وروابطه الاجتماعية.
                          </p>
                        </div>
                        <div className="inline-flex overflow-hidden rounded-full border border-black/6 bg-[#fcfcfd] shadow-[0_10px_24px_rgba(15,23,42,0.05)]">
                          <span className="inline-flex items-center gap-1.5 bg-[var(--color-primary)]/8 px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)]">
                            <LayoutGrid size={13} />
                            {getDisplayLabel(activeTeamGroup.title)}
                          </span>
                          <button
                            className="inline-flex items-center gap-1.5 border-s border-[#C27068]/18 bg-white px-3 py-1.5 text-xs font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white"
                            onClick={() => removeTeamMember(selectedTeamMemberIndex)}
                            type="button"
                          >
                            <Trash2 size={13} />
                            حذف العضو
                          </button>
                        </div>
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
                            <div className="space-y-3">
                              <TextInput
                                onChange={(value) =>
                                  updateContent((draft) => {
                                    draft.teamGroups[activeTeamGroupIndex].members[selectedTeamMemberIndex].image = value;
                                  })
                                }
                                value={selectedTeamMember.image}
                              />

                              <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-[#fcfcfd] p-4">
                                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                  <div className="space-y-1">
                                    <p className="text-sm font-semibold">رفع صورة العضو</p>
                                    <p className="text-xs leading-6 text-[var(--color-text-muted)]">
                                      تُحفظ الصورة على الخادم ويُحفظ رابطها فقط داخل البيانات.
                                    </p>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <input
                                      accept={adminImageAccept}
                                      className="hidden"
                                      onChange={uploadTeamImage}
                                      ref={teamImageInputRef}
                                      type="file"
                                    />
                                    <button
                                      className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                                      disabled={isUploadingTeamImage}
                                      onClick={() => teamImageInputRef.current?.click()}
                                      type="button"
                                    >
                                      <Upload size={15} />
                                      {isUploadingTeamImage ? "جارٍ الرفع..." : "رفع من الجهاز"}
                                    </button>
                                    {selectedTeamMember.image ? (
                                      <button
                                        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text-muted)] transition hover:border-[#C27068] hover:text-[#C27068]"
                                        onClick={() =>
                                          updateContent((draft) => {
                                            draft.teamGroups[activeTeamGroupIndex].members[
                                              selectedTeamMemberIndex
                                            ].image = "";
                                          })
                                        }
                                        type="button"
                                      >
                                        <X size={15} />
                                        إزالة الصورة
                                      </button>
                                    ) : null}
                                  </div>
                                </div>

                                {teamImageStatus ? (
                                  <div
                                    className={`mt-3 rounded-[1rem] px-3 py-2 text-sm ${
                                      teamImageStatusTone === "success"
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-rose-50 text-rose-700"
                                    }`}
                                  >
                                    {teamImageStatus}
                                  </div>
                                ) : null}

                                {selectedTeamMember.image ? (
                                  <div className="mt-4 overflow-hidden rounded-[1.25rem] border border-[var(--color-border)] bg-white">
                                    <div className="relative aspect-[4/3] w-full">
                                      <Image
                                        alt={getDisplayLabel(selectedTeamMember.name)}
                                        className="object-cover"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 28rem"
                                        src={getDisplayImageSrc(selectedTeamMember.image)}
                                        unoptimized
                                      />
                                    </div>
                                  </div>
                                ) : null}
                              </div>
                            </div>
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

        {activeTab === "logos" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className={`${panelClassName()} md:col-span-4`}>
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-lg font-black">مكتبة شعارات العملاء</p>
                  <p className="mt-1 text-sm leading-7 text-[var(--color-text-muted)]">
                    ارفع الشعارات هنا بدل الاعتماد على الملفات الثابتة، وحدد ترتيب
                    ظهورها داخل الشريط المتحرك في الصفحة الرئيسية.
                  </p>
                </div>

                <div className={softPanelClassName("space-y-3")}>
                  <p className="text-sm font-semibold text-[#20242c]">
                    رفع شعارات جديدة
                  </p>
                  <p className="text-xs leading-6 text-[var(--color-text-muted)]">
                    يدعم {adminSupportedImageFormatsLabel}. يفضل استخدام SVG أو PNG
                    بخلفية شفافة حتى تظهر بجودة أفضل.
                  </p>
                  <input
                    accept={adminImageAccept}
                    className="hidden"
                    multiple
                    onChange={uploadClientLogos}
                    ref={clientLogosInputRef}
                    type="file"
                  />
                  <button
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#17181b] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isUploadingClientLogos}
                    onClick={() => clientLogosInputRef.current?.click()}
                    type="button"
                  >
                    <Upload size={15} />
                    {isUploadingClientLogos ? "جارٍ رفع الشعارات..." : "اختيار شعارات من الجهاز"}
                  </button>
                </div>

                {clientLogosStatus ? (
                  <div
                    className={`rounded-[1.2rem] px-4 py-3 text-sm ${
                      clientLogosStatusTone === "success"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {clientLogosStatus}
                  </div>
                ) : null}

                <div className={softPanelClassName("grid gap-3 sm:grid-cols-2 md:grid-cols-1")}>
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                      عدد الشعارات
                    </p>
                    <p className="mt-2 text-2xl font-black text-[#20242c]">
                      {content.clientLogos.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                      الظهور
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[#5f6773]">
                      أي تغيير في الترتيب أو الحذف ينعكس على الماركيه بعد الضغط على حفظ.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`${panelClassName()} md:col-span-8`}>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-2xl font-black">معاينة وترتيب الشعارات</p>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    هذا الترتيب هو نفسه المستخدم في الشريط المتحرك داخل الصفحة الرئيسية.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-[#fcfcfd] px-4 py-2.5 text-sm font-semibold text-[#636b77]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)]/8 text-[var(--color-primary)]">
                    {content.clientLogos.length}
                  </span>
                  شعارات فعّالة
                </div>
              </div>

              <div className="mt-8">
                {content.clientLogos.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {content.clientLogos.map((logoPath, index) => (
                      <article
                        className="overflow-hidden rounded-[1.6rem] border border-black/5 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.04)]"
                        key={`${logoPath}-${index}`}
                      >
                        <div className="relative overflow-hidden bg-[linear-gradient(135deg,#17363d_0%,#1E464F_44%,#455D65_72%,#EACF9B_100%)] px-4 py-5">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.2),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)]" />
                          <div className="relative flex h-24 items-center justify-center rounded-[1.2rem] border border-white/10 bg-white/6 px-4 backdrop-blur-sm">
                            <Image
                              alt={`شعار عميل ${index + 1}`}
                              className="h-[52px] w-auto max-w-full object-contain [filter:brightness(0)_invert(1)]"
                              height={84}
                              quality={100}
                              src={getDisplayImageSrc(logoPath)}
                              unoptimized
                              width={180}
                            />
                          </div>
                        </div>

                        <div className="space-y-4 px-4 py-4">
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-black text-[#20242c]">
                              شعار {index + 1}
                            </p>
                            <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                              ترتيب {index + 1}
                            </span>
                          </div>

                          <p className="line-clamp-2 break-all text-xs leading-6 text-[#8a8f98]" dir="ltr">
                            {logoPath}
                          </p>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              className="inline-flex items-center gap-1.5 rounded-full border border-black/8 px-3 py-2 text-xs font-semibold text-[#3a4352] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                              disabled={index === 0}
                              onClick={() => moveClientLogo(index, "up")}
                              type="button"
                            >
                              <ArrowUp size={13} />
                              للأعلى
                            </button>
                            <button
                              className="inline-flex items-center gap-1.5 rounded-full border border-black/8 px-3 py-2 text-xs font-semibold text-[#3a4352] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-40"
                              disabled={index === content.clientLogos.length - 1}
                              onClick={() => moveClientLogo(index, "down")}
                              type="button"
                            >
                              <ArrowDown size={13} />
                              للأسفل
                            </button>
                            <button
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#C27068]/20 bg-[#C27068]/8 px-3 py-2 text-xs font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white"
                              onClick={() => removeClientLogo(index)}
                              type="button"
                            >
                              <Trash2 size={13} />
                              حذف
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    actionLabel="رفع أول شعار"
                    onAction={() => clientLogosInputRef.current?.click()}
                    title="لا توجد شعارات عملاء بعد"
                  />
                )}
              </div>
            </div>
          </div>
        ) : null}

        {activeTab === "blog" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className={`${panelClassName()} md:col-span-3`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-black">غرفة التدوينات</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    استعرض التدوينات بصورها البارزة وافتح كل تدوينة في صفحة تحرير مستقلة وأكثر احترافية.
                  </p>
                </div>
                <Link
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                  href="/admin/blog-posts/new"
                >
                  <Plus size={15} />
                  تدوينة جديدة
                </Link>
              </div>

              <div className="mt-5 grid gap-3">
                <div className="rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4">
                  <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                    إجمالي التدوينات
                  </p>
                  <p className="mt-2 text-2xl font-black text-[#20242c]">
                    {content.blogPosts.length}
                  </p>
                </div>
                <div className="rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4">
                  <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                    النتائج الحالية
                  </p>
                  <p className="mt-2 text-2xl font-black text-[#20242c]">
                    {filteredBlogPosts.length}
                  </p>
                </div>
                <div className="rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4">
                  <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                    المنشور الآن
                  </p>
                  <p className="mt-2 text-2xl font-black text-[#20242c]">
                    {content.blogPosts.filter((post) => post.status === "published").length}
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[#8a8f98]">
                    المسودات لا تظهر في الموقع حتى يتم نشرها من صفحة التحرير.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-9">
              {filteredBlogPosts.length > 0 ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  {filteredBlogPosts.map((post) => (
                    <article
                      className="rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)]"
                      key={post.slug}
                    >
                      <Link className="block" href={`/admin/blog-posts/${post.slug}`}>
                        <BlogPostCover
                          category={post.section.ar}
                          className="h-[14rem]"
                          image={post.coverImage}
                          title={post.title.ar}
                        />
                      </Link>

                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-black text-white">
                          {post.category.ar}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                            post.status === "published"
                              ? "bg-[#1E464F]/10 text-[var(--color-primary)]"
                              : "bg-[#EACF9B]/28 text-[#7b5a1b]"
                          }`}
                        >
                          {post.status === "published" ? (
                            <CircleCheckBig size={13} />
                          ) : (
                            <CircleDashed size={13} />
                          )}
                          {post.status === "published" ? "منشورة" : "مسودة"}
                        </span>
                        <span className="rounded-full border border-black/8 px-3 py-1 text-xs font-semibold text-[#4b5563]">
                          {post.author.ar}
                        </span>
                        <span className="rounded-full border border-black/8 px-3 py-1 text-xs font-semibold text-[#4b5563]">
                          {post.readTime.ar}
                        </span>
                      </div>

                      <div className="mt-4">
                        <Link
                          className="text-[1.35rem] font-black leading-[1.45] text-[#17181b] transition hover:text-[var(--color-primary)]"
                          href={`/admin/blog-posts/${post.slug}`}
                        >
                          {post.title.ar}
                        </Link>
                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#8a8f98]">
                          {post.excerpt.ar}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/5 pt-4">
                        <span className="text-sm font-semibold text-[#9ca3af]">
                          اضغط على البطاقة لفتح صفحة تحرير التدوينة
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-[1px] hover:brightness-105"
                            href={`/admin/blog-posts/${post.slug}`}
                          >
                            تحرير التدوينة
                          </Link>
                          {post.status === "published" ? (
                            <Link
                              className="inline-flex items-center gap-2 rounded-full border border-black/8 px-4 py-2.5 text-sm font-semibold text-[#3a4352] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                              href={`/blog/${post.slug}`}
                              target="_blank"
                            >
                              معاينة
                              <ExternalLink size={15} />
                            </Link>
                          ) : (
                            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-black/8 px-4 py-2.5 text-sm font-semibold text-[#9ca3af]">
                              غير ظاهرة في الموقع
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState
                  actionLabel="إنشاء تدوينة جديدة"
                  onAction={() => router.push("/admin/blog-posts/new")}
                  title="لا توجد تدوينات مطابقة لهذا البحث"
                />
              )}
            </div>
          </div>
        ) : null}

        {activeTab === "testimonials" ? (
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className={`${panelClassName()} md:col-span-3`}>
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

            <div className={`${panelClassName()} md:col-span-9`}>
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
                      <div className="space-y-3">
                        <TextInput
                          onChange={(value) =>
                            updateContent((draft) => {
                              draft.testimonials[selectedTestimonialIndex].portrait = value;
                            })
                          }
                          value={selectedTestimonial.portrait}
                        />

                        <div className="rounded-[1.35rem] border border-[var(--color-border)] bg-[#fcfcfd] p-4">
                          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-semibold">رفع صورة صاحب الشهادة</p>
                              <p className="text-xs leading-6 text-[var(--color-text-muted)]">
                                تُخزن الصورة على الخادم بشكل مستقل ويُحفظ رابطها داخل قاعدة البيانات.
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <input
                                accept={adminImageAccept}
                                className="hidden"
                                onChange={uploadTestimonialImage}
                                ref={testimonialImageInputRef}
                                type="file"
                              />
                              <button
                                className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                                disabled={isUploadingTestimonialImage}
                                onClick={() => testimonialImageInputRef.current?.click()}
                                type="button"
                              >
                                <Upload size={15} />
                                {isUploadingTestimonialImage ? "جارٍ الرفع..." : "رفع من الجهاز"}
                              </button>
                              {selectedTestimonial.portrait ? (
                                <button
                                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 text-sm font-semibold text-[var(--color-text-muted)] transition hover:border-[#C27068] hover:text-[#C27068]"
                                  onClick={() =>
                                    updateContent((draft) => {
                                      draft.testimonials[selectedTestimonialIndex].portrait = "";
                                    })
                                  }
                                  type="button"
                                >
                                  <X size={15} />
                                  إزالة الصورة
                                </button>
                              ) : null}
                            </div>
                          </div>

                          {testimonialImageStatus ? (
                            <div
                              className={`mt-3 rounded-[1rem] px-3 py-2 text-sm ${
                                testimonialImageStatusTone === "success"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-rose-50 text-rose-700"
                              }`}
                            >
                              {testimonialImageStatus}
                            </div>
                          ) : null}

                          {selectedTestimonial.portrait ? (
                            <div className="mt-4 overflow-hidden rounded-[1.25rem] border border-[var(--color-border)] bg-white">
                              <div className="relative aspect-[4/3] w-full">
                                <Image
                                  alt={getDisplayLabel(selectedTestimonial.author)}
                                  className="object-cover"
                                  fill
                                  sizes="(max-width: 768px) 100vw, 28rem"
                                  src={getDisplayImageSrc(selectedTestimonial.portrait)}
                                  unoptimized
                                />
                              </div>
                            </div>
                          ) : null}
                        </div>
                      </div>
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
