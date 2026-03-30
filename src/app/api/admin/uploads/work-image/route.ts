import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { isAdminAuthenticated } from "@/lib/admin-auth";

export const runtime = "nodejs";

const uploadDirectory = path.join(process.cwd(), "public", "uploads", "works");
const maxFileSize = 8 * 1024 * 1024;

const allowedMimeTypes = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/avif", ".avif"],
]);

function sanitizeSegment(value: string) {
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "");

  return normalized || "work";
}

export async function POST(request: Request) {
  const isAuthenticated = await isAdminAuthenticated();

  if (!isAuthenticated) {
    return NextResponse.json({ message: "غير مصرح." }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  const uploadedFile = formData?.get("file");
  const rawSlug = formData?.get("slug");

  if (!(uploadedFile instanceof File)) {
    return NextResponse.json(
      { message: "لم يتم العثور على ملف صورة صالح." },
      { status: 400 },
    );
  }

  if (!allowedMimeTypes.has(uploadedFile.type)) {
    return NextResponse.json(
      {
        message:
          "صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP أو AVIF.",
      },
      { status: 400 },
    );
  }

  if (uploadedFile.size > maxFileSize) {
    return NextResponse.json(
      { message: "حجم الصورة كبير جدًا. الحد الأقصى هو 8MB." },
      { status: 400 },
    );
  }

  const extension = allowedMimeTypes.get(uploadedFile.type) ?? ".jpg";
  const fileSlug =
    typeof rawSlug === "string" && rawSlug.trim()
      ? sanitizeSegment(rawSlug)
      : "work";
  const fileName = `${fileSlug}-${Date.now()}-${randomUUID().slice(0, 8)}${extension}`;
  const destinationPath = path.join(uploadDirectory, fileName);

  await mkdir(uploadDirectory, { recursive: true });
  await writeFile(destinationPath, Buffer.from(await uploadedFile.arrayBuffer()));

  return NextResponse.json({
    path: `/uploads/works/${fileName}`,
    success: true,
  });
}
