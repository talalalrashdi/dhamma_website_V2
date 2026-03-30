import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { cookies } from "next/headers";

import {
  createDefaultAdminUsers,
  normalizeAdminUser,
} from "@/lib/admin-users";
import { type ManagedAdminUser } from "@/lib/cms-types";

const ADMIN_COOKIE_NAME = "dhamma-admin-session";
const ADMIN_SESSION_DAYS = 7;
const contentFilePath = path.join(process.cwd(), "content", "admin-content.json");

function createSessionToken(userId: string) {
  return createHash("sha256")
    .update(`${userId}:dhamma-admin`)
    .digest("hex");
}

async function readAdminUsers() {
  try {
    const raw = await readFile(contentFilePath, "utf8");
    const parsed = JSON.parse(raw) as { users?: unknown };

    if (!Array.isArray(parsed.users) || parsed.users.length === 0) {
      return createDefaultAdminUsers();
    }

    return parsed.users.map((user, index) => normalizeAdminUser(user, index));
  } catch {
    return createDefaultAdminUsers();
  }
}

export function getAdminCookieName() {
  return ADMIN_COOKIE_NAME;
}

export async function getAdminCredentials() {
  const [user] = await readAdminUsers();

  return {
    email: user.email,
    password: user.password,
  };
}

export async function validateAdminCredentials(email: string, password: string) {
  const users = await readAdminUsers();

  return (
    users.find(
      (user) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password,
    ) ?? null
  );
}

export function getAdminSessionConfig(user: ManagedAdminUser) {
  return {
    httpOnly: true,
    maxAge: ADMIN_SESSION_DAYS * 24 * 60 * 60,
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    value: createSessionToken(user.id),
  };
}

export async function getAuthenticatedAdminUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const users = await readAdminUsers();
  return users.find((user) => createSessionToken(user.id) === token) ?? null;
}

export async function isAdminAuthenticated() {
  const user = await getAuthenticatedAdminUser();
  return Boolean(user);
}
