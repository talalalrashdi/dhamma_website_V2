import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { type AdminUploadFolder } from "@/lib/admin-media";

const uploadRootDirectory = path.join(process.cwd(), "public", "uploads");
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

  return normalized || "media";
}

export async function saveAdminUpload({
  file,
  folder,
  slug,
}: {
  file: File;
  folder: AdminUploadFolder;
  slug: string;
}) {
  if (!allowedMimeTypes.has(file.type)) {
    throw new Error("صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP أو AVIF.");
  }

  if (file.size > maxFileSize) {
    throw new Error("حجم الصورة كبير جدًا. الحد الأقصى هو 8MB.");
  }

  const extension = allowedMimeTypes.get(file.type) ?? ".jpg";
  const fileSlug = sanitizeSegment(slug || folder);
  const fileName = `${fileSlug}-${Date.now()}-${randomUUID().slice(0, 8)}${extension}`;
  const destinationDirectory = path.join(uploadRootDirectory, folder);
  const destinationPath = path.join(destinationDirectory, fileName);

  await mkdir(destinationDirectory, { recursive: true });
  await writeFile(destinationPath, Buffer.from(await file.arrayBuffer()));

  return `/uploads/${folder}/${fileName}`;
}
