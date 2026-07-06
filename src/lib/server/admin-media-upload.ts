import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import sharp from "sharp";

import { type AdminUploadFolder } from "@/lib/admin-media";

const maxFileSize = 20 * 1024 * 1024;

const allowedMimeTypes = new Map<string, string>([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/avif", ".avif"],
  ["image/svg+xml", ".svg"],
]);

const allowedExtensions = new Set(allowedMimeTypes.values());

export function getUploadRootDirectory() {
  const customRoot = process.env.UPLOAD_ROOT_PATH?.trim();

  if (customRoot) {
    return customRoot;
  }

  return path.join(process.cwd(), "public", "uploads");
}

function sanitizeSegment(value: string) {
  const normalized = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "");

  return normalized || "media";
}

function resolveUploadExtension(file: File) {
  const byMimeType = allowedMimeTypes.get(file.type);

  if (byMimeType) {
    return byMimeType;
  }

  const byFileName = path.extname(file.name).toLowerCase();
  return allowedExtensions.has(byFileName) ? byFileName : null;
}

function sanitizeSvgMarkup(markup: string) {
  return markup
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!doctype[\s\S]*?>/gi, "")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?>[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/\s+on[a-z-]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\s+on[a-z-]+\s*=\s*'[^']*'/gi, "")
    .replace(/\s+on[a-z-]+\s*=\s*[^\s>]+/gi, "")
    .replace(
      /\s+(href|xlink:href)\s*=\s*(['"])\s*javascript:[\s\S]*?\2/gi,
      "",
    )
    .replace(/expression\s*\(/gi, "")
    .replace(/url\s*\(\s*['"]?\s*javascript:[^)]+/gi, "")
    .trim();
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
  const extension = resolveUploadExtension(file);

  if (!extension) {
    throw new Error("صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP أو AVIF أو SVG.");
  }

  if (file.size > maxFileSize) {
    throw new Error("حجم الصورة كبير جدًا. الحد الأقصى هو 20MB.");
  }

  const fileSlug = sanitizeSegment(slug || folder);
  const uploadRootDirectory = getUploadRootDirectory();
  const destinationDirectory = path.join(uploadRootDirectory, folder);

  await mkdir(destinationDirectory, { recursive: true });

  if (extension === ".svg") {
    const fileName = `${fileSlug}-${Date.now()}-${randomUUID().slice(0, 8)}${extension}`;
    const destinationPath = path.join(destinationDirectory, fileName);
    const sanitizedMarkup = sanitizeSvgMarkup(await file.text());

    if (!/<svg\b[^>]*>/i.test(sanitizedMarkup)) {
      throw new Error("ملف SVG غير صالح.");
    }

    await writeFile(destinationPath, sanitizedMarkup, "utf8");
    return `/uploads/${folder}/${fileName}`;
  }

  const fileName = `${fileSlug}-${Date.now()}-${randomUUID().slice(0, 8)}.webp`;
  const destinationPath = path.join(destinationDirectory, fileName);
  const inputBuffer = Buffer.from(await file.arrayBuffer());
  const outputBuffer = await sharp(inputBuffer)
    .rotate()
    .webp({ effort: 4, quality: 84 })
    .toBuffer();

  await writeFile(destinationPath, outputBuffer);

  return `/uploads/${folder}/${fileName}`;
}
