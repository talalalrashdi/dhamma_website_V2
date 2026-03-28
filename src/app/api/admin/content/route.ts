import { NextResponse } from "next/server";

import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getManagedContent,
  prepareManagedContent,
  saveManagedContent,
} from "@/lib/cms-server";
import { type ManagedContent } from "@/lib/cms-types";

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

  const content = await getManagedContent();
  return NextResponse.json({ content });
}

export async function PUT(request: Request) {
  const authResponse = await ensureAuth();

  if (authResponse) {
    return authResponse;
  }

  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { message: "صيغة المحتوى غير صحيحة." },
      { status: 400 },
    );
  }

  const nextContent = prepareManagedContent(body as ManagedContent);
  await saveManagedContent(nextContent);

  return NextResponse.json({ content: nextContent, success: true });
}
