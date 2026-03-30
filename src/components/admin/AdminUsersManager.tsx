"use client";

import {
  Bell,
  BookText,
  BriefcaseBusiness,
  ChevronDown,
  ExternalLink,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { type ReactNode, useMemo, useRef, useState, useTransition } from "react";

import { AdminProfileMenu } from "@/components/admin/AdminProfileMenu";
import { Link, useRouter } from "@/i18n/navigation";
import {
  getAdminRoleLabel,
  getAdminRoleOptions,
} from "@/lib/admin-users";
import { type AppLocale } from "@/lib/site-data";
import {
  type ManagedAdminUser,
  type ManagedAdminUserRole,
  type ManagedContent,
} from "@/lib/cms-types";

type AdminUsersManagerProps = {
  currentUser: ManagedAdminUser;
  initialContent: ManagedContent;
  initialSelectedEmail?: string;
  locale: AppLocale;
};

type StatusTone = "error" | "success";

function createUserDraft(index: number): ManagedAdminUser {
  return {
    email: `user${index + 1}@dhamma.om`,
    id: `user-${Date.now()}-${index + 1}`,
    name: `مستخدم جديد ${index + 1}`,
    notes: "",
    password: "12345678",
    phone: "",
    role: "writer",
    title: "كاتب محتوى",
  };
}

function panelClassName(extra = "") {
  return `rounded-[1.9rem] border border-black/5 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.04)] ${extra}`.trim();
}

function softPanelClassName(extra = "") {
  return `rounded-[1.55rem] border border-black/5 bg-[#fcfcfd] p-4 ${extra}`.trim();
}

function matchesQuery(user: ManagedAdminUser, query: string, locale: AppLocale) {
  const roleLabel = getAdminRoleLabel(user.role, locale).toLowerCase();

  return [
    user.name,
    user.email,
    user.title,
    user.phone,
    user.notes,
    roleLabel,
  ].some((value) => value.toLowerCase().includes(query));
}

export function AdminUsersManager({
  currentUser,
  initialContent,
  initialSelectedEmail,
  locale,
}: AdminUsersManagerProps) {
  const router = useRouter();
  const initialSnapshot = useRef(structuredClone(initialContent));
  const initialIndex = Math.max(
    0,
    initialContent.users.findIndex((user) => user.email === initialSelectedEmail),
  );

  const [content, setContent] = useState(() => structuredClone(initialContent));
  const [selectedUserIndex, setSelectedUserIndex] = useState(initialIndex);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [statusTone, setStatusTone] = useState<StatusTone>("success");
  const [isSaving, startSaving] = useTransition();
  const [isLoggingOut, startLoggingOut] = useTransition();

  const selectedUser = content.users[selectedUserIndex] ?? content.users[0] ?? null;
  const siteAdminsCount = content.users.filter((user) => user.role === "site_admin").length;
  const canDeleteSelectedUser =
    Boolean(selectedUser) &&
    content.users.length > 1 &&
    selectedUser.id !== currentUser.id &&
    !(selectedUser.role === "site_admin" && siteAdminsCount <= 1);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return content.users.map((user, index) => ({ index, user }));
    }

    return content.users
      .map((user, index) => ({ index, user }))
      .filter(({ user }) => matchesQuery(user, query, locale));
  }, [content.users, locale, searchQuery]);

  const hasChanges = useMemo(() => {
    return JSON.stringify(content) !== JSON.stringify(initialSnapshot.current);
  }, [content]);

  const showStatus = (message: string, tone: StatusTone) => {
    setStatusMessage(message);
    setStatusTone(tone);
  };

  const updateContent = (recipe: (draft: ManagedContent) => void) => {
    setContent((current) => {
      const next = structuredClone(current);
      recipe(next);
      return next;
    });
  };

  const saveContent = () => {
    startSaving(async () => {
      const duplicatedEmail = content.users.find((user, index) => {
        return (
          content.users.findIndex(
            (candidate) =>
              candidate.email.trim().toLowerCase() === user.email.trim().toLowerCase(),
          ) !== index
        );
      });

      if (duplicatedEmail) {
        showStatus("يوجد مستخدمان بنفس البريد الإلكتروني. عدّل البريد قبل الحفظ.", "error");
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
        showStatus(payload?.message ?? "تعذر حفظ المستخدمين.", "error");
        return;
      }

      const nextContent = payload.content;

      initialSnapshot.current = structuredClone(nextContent);
      setContent(nextContent);
      setSelectedUserIndex((current) =>
        Math.min(current, Math.max(nextContent.users.length - 1, 0)),
      );
      showStatus("تم حفظ المستخدمين بنجاح.", "success");
      router.refresh();
    });
  };

  const resetChanges = () => {
    const snapshot = structuredClone(initialSnapshot.current);
    setContent(snapshot);
    setSelectedUserIndex(
      Math.max(0, snapshot.users.findIndex((user) => user.email === initialSelectedEmail)),
    );
    showStatus("تمت استعادة النسخة المحفوظة.", "success");
  };

  const logout = () => {
    startLoggingOut(async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    });
  };

  const addUser = () => {
    const nextIndex = content.users.length;
    updateContent((draft) => {
      draft.users.unshift(createUserDraft(nextIndex));
    });
    setSelectedUserIndex(0);
  };

  const removeSelectedUser = () => {
    if (!selectedUser || !canDeleteSelectedUser) {
      return;
    }

    updateContent((draft) => {
      draft.users.splice(selectedUserIndex, 1);
    });
    setSelectedUserIndex((current) => Math.max(current - 1, 0));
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
                    placeholder="ابحث داخل المستخدمين"
                    value={searchQuery}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3" dir="rtl">
                  <button
                    className="inline-flex items-center gap-2 rounded-full bg-[#17181b] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.14)] transition hover:-translate-y-[1px] hover:brightness-105"
                    onClick={addUser}
                    type="button"
                  >
                    <Plus size={15} />
                    إضافة مستخدم جديد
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
                      <span className="font-semibold text-[#20242c]">المستخدمين</span>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/5 bg-[#fcfcfd] px-3 py-1.5 text-xs font-semibold text-[#7d8694]">
                      التحكم في صلاحيات وإعدادات الدخول
                    </div>
                    <h1 className="mt-3 text-2xl font-black text-[#17181b] md:text-[2.15rem]">
                      إدارة المستخدمين
                    </h1>
                    <p className="mt-2 text-sm leading-7 text-[#8a8f98] md:text-base">
                      أضف مستخدمين جدد، امنحهم الصلاحيات المناسبة، وعدّل البريد وكلمة المرور والتفاصيل الأخرى من مكان واحد.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[28rem]">
                    <div className={softPanelClassName("px-4 py-3")}>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                        إجمالي المستخدمين
                      </p>
                      <p className="mt-2 text-lg font-black text-[#20242c]">
                        {content.users.length}
                      </p>
                    </div>
                    <div className={softPanelClassName("px-4 py-3")}>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#a2a7b0] uppercase">
                        مديرو الموقع
                      </p>
                      <p className="mt-2 text-lg font-black text-[#20242c]">
                        {siteAdminsCount}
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

              <div className="mt-6 grid gap-6 md:grid-cols-12">
                <div className={`${panelClassName()} md:col-span-3`}>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-black">قائمة المستخدمين</p>
                      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                        اختر مستخدمًا للتحرير أو أضف مستخدمًا جديدًا.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {filteredUsers.map(({ index, user }) => {
                      const isActive = selectedUserIndex === index;

                      return (
                        <button
                          className={`w-full rounded-[1.5rem] border px-4 py-4 text-start transition ${
                            isActive
                              ? "border-[var(--color-primary)] bg-[var(--color-primary)]/6"
                              : "border-[var(--color-border)] bg-white/70 hover:border-[var(--color-primary)]/30"
                          }`}
                          key={user.id}
                          onClick={() => setSelectedUserIndex(index)}
                          type="button"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-base font-black">{user.name}</p>
                              <p className="mt-1 truncate text-sm text-[var(--color-text-muted)]">
                                {user.email}
                              </p>
                            </div>
                            <span className="rounded-full bg-[var(--color-primary)]/8 px-2.5 py-1 text-xs font-semibold text-[var(--color-primary)]">
                              {getAdminRoleLabel(user.role, locale)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={`${panelClassName()} md:col-span-9`}>
                  {selectedUser ? (
                    <>
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div>
                          <p className="text-2xl font-black">تحرير المستخدم</p>
                          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                            عدّل الاسم والبريد والصلاحية وكلمة المرور والتفاصيل الإضافية.
                          </p>
                        </div>
                        <button
                          className="inline-flex items-center gap-2 rounded-full border border-[#C27068]/25 bg-[#C27068]/10 px-4 py-2.5 text-sm font-semibold text-[#8f5752] transition hover:bg-[#C27068] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                          disabled={!canDeleteSelectedUser}
                          onClick={removeSelectedUser}
                          type="button"
                        >
                          <Trash2 size={15} />
                          حذف المستخدم
                        </button>
                      </div>

                      {!canDeleteSelectedUser ? (
                        <div className="mt-5 rounded-[1.35rem] border border-black/5 bg-[#fcfcfd] px-4 py-3 text-sm text-[#8a8f98]">
                          لا يمكن حذف المستخدم الحالي، أو آخر مدير موقع متبقٍ داخل النظام.
                        </div>
                      ) : null}

                      <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <Field label="الاسم">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.users[selectedUserIndex].name = value;
                              })
                            }
                            value={selectedUser.name}
                          />
                        </Field>
                        <Field label="البريد الإلكتروني">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.users[selectedUserIndex].email = value.trim().toLowerCase();
                              })
                            }
                            value={selectedUser.email}
                          />
                        </Field>
                        <Field label="الصلاحية">
                          <SelectInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.users[selectedUserIndex].role = value as ManagedAdminUserRole;
                              })
                            }
                            options={getAdminRoleOptions(locale)}
                            value={selectedUser.role}
                          />
                        </Field>
                        <Field label="المسمى / العنوان">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.users[selectedUserIndex].title = value;
                              })
                            }
                            value={selectedUser.title}
                          />
                        </Field>
                        <Field label="كلمة المرور الجديدة أو الحالية">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.users[selectedUserIndex].password = value;
                              })
                            }
                            type="password"
                            value={selectedUser.password}
                          />
                        </Field>
                        <Field label="رقم الهاتف">
                          <TextInput
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.users[selectedUserIndex].phone = value;
                              })
                            }
                            value={selectedUser.phone}
                          />
                        </Field>
                        <Field className="md:col-span-2" label="ملاحظات إضافية">
                          <TextArea
                            onChange={(value) =>
                              updateContent((draft) => {
                                draft.users[selectedUserIndex].notes = value;
                              })
                            }
                            rows={5}
                            value={selectedUser.notes}
                          />
                        </Field>
                      </div>
                    </>
                  ) : (
                    <EmptyState
                      actionLabel="إضافة أول مستخدم"
                      onAction={addUser}
                      title="لا يوجد مستخدمون بعد"
                    />
                  )}
                </div>
              </div>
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
                <Link
                  className="flex w-full items-center justify-between rounded-full px-4 py-3 text-sm font-semibold text-[#3a4352] transition hover:bg-black/4"
                  href="/admin"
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
                  className="flex w-full items-center justify-between rounded-full bg-[#17181b] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(17,24,39,0.16)]"
                  href="/admin/users"
                >
                  <span className="flex items-center gap-3">
                    <Users size={16} />
                    المستخدمين
                  </span>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-white/14 px-1.5 text-xs font-bold text-white">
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
        <Users size={26} />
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
  type = "text",
  value,
}: {
  onChange: (value: string) => void;
  type?: "email" | "password" | "text";
  value: string;
}) {
  return (
    <input
      className="w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/80 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] dark:bg-white/5"
      onChange={(event) => onChange(event.target.value)}
      type={type}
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
