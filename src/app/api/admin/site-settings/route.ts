import { NextResponse } from "next/server";

import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getManagedSiteSettings,
  normalizeManagedSiteSettings,
  saveManagedSiteSettings,
} from "@/lib/site-settings";

async function ensureAuth() {
  const isAuthenticated = await isAdminAuthenticated();

  if (!isAuthenticated) {
    return NextResponse.json({ message: "غير مصرح." }, { status: 401 });
  }

  return null;
}

export async function GET() {
  const authResponse = await ensureAuth();

  if (authResponse) {
    return authResponse;
  }

  const settings = await getManagedSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const authResponse = await ensureAuth();

  if (authResponse) {
    return authResponse;
  }

  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { message: "صيغة الإعدادات غير صحيحة." },
      { status: 400 },
    );
  }

  const settings = normalizeManagedSiteSettings(body);
  await saveManagedSiteSettings(settings);

  return NextResponse.json({ settings, success: true });
}
