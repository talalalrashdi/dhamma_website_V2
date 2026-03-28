import { createHash } from "node:crypto";

import { cookies } from "next/headers";

const ADMIN_EMAIL = "dr.usb3@gmail.com";
const ADMIN_PASSWORD = "12345678";
const ADMIN_COOKIE_NAME = "dhamma-admin-session";
const ADMIN_SESSION_DAYS = 7;

function getSessionToken() {
  return createHash("sha256")
    .update(`${ADMIN_EMAIL}:${ADMIN_PASSWORD}:dhamma-admin`)
    .digest("hex");
}

export function getAdminCookieName() {
  return ADMIN_COOKIE_NAME;
}

export function getAdminCredentials() {
  return {
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
  };
}

export function validateAdminCredentials(email: string, password: string) {
  return email === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

export function getAdminSessionConfig() {
  return {
    httpOnly: true,
    maxAge: ADMIN_SESSION_DAYS * 24 * 60 * 60,
    path: "/",
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    value: getSessionToken(),
  };
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === getSessionToken();
}
