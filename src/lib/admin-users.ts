import { type AppLocale } from "@/lib/site-data";
import {
  type ManagedAdminUser,
  type ManagedAdminUserRole,
} from "@/lib/cms-types";

export const defaultAdminUser: ManagedAdminUser = {
  email: "dr.usb3@gmail.com",
  id: "user-site-admin",
  name: "مدير الموقع",
  notes: "الحساب الرئيسي لإدارة محتوى الموقع ولوحة التحكم.",
  password: "12345678",
  phone: "+96895177939",
  role: "site_admin",
  title: "مدير الموقع",
};

export function createDefaultAdminUsers() {
  return [structuredClone(defaultAdminUser)];
}

export function normalizeAdminUser(value: unknown, index: number): ManagedAdminUser {
  const user =
    value && typeof value === "object"
      ? (value as Partial<ManagedAdminUser>)
      : {};

  const email =
    typeof user.email === "string" && user.email.trim()
      ? user.email.trim().toLowerCase()
      : `user${index + 1}@dhamma.om`;

  return {
    email,
    id:
      typeof user.id === "string" && user.id.trim()
        ? user.id.trim()
        : `user-${index + 1}`,
    name:
      typeof user.name === "string" && user.name.trim()
        ? user.name.trim()
        : `مستخدم ${index + 1}`,
    notes: typeof user.notes === "string" ? user.notes : "",
    password:
      typeof user.password === "string" && user.password
        ? user.password
        : "12345678",
    phone: typeof user.phone === "string" ? user.phone : "",
    role: normalizeAdminUserRole(user.role),
    title:
      typeof user.title === "string" && user.title.trim()
        ? user.title.trim()
        : getAdminRoleLabel(normalizeAdminUserRole(user.role), "ar"),
  };
}

export function normalizeAdminUserRole(value: unknown): ManagedAdminUserRole {
  if (value === "writer" || value === "store_manager" || value === "site_admin") {
    return value;
  }

  return "writer";
}

export function getAdminRoleLabel(
  role: ManagedAdminUserRole,
  locale: AppLocale = "ar",
) {
  const labels = {
    site_admin: {
      ar: "مدير الموقع",
      en: "Site Admin",
    },
    store_manager: {
      ar: "مدير متجر",
      en: "Store Manager",
    },
    writer: {
      ar: "كاتب",
      en: "Writer",
    },
  } satisfies Record<ManagedAdminUserRole, { ar: string; en: string }>;

  return labels[role][locale];
}

export function getAdminRoleOptions(locale: AppLocale = "ar") {
  return (["writer", "store_manager", "site_admin"] as const).map((role) => ({
    label: getAdminRoleLabel(role, locale),
    value: role,
  }));
}
