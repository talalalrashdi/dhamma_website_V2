import { NextResponse } from "next/server";

import {
  isAdminUploadFolder,
  type AdminUploadFolder,
} from "@/lib/admin-media";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { saveAdminUpload } from "@/lib/server/admin-media-upload";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const isAuthenticated = await isAdminAuthenticated();

  if (!isAuthenticated) {
    return NextResponse.json({ message: "غير مصرح." }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  const uploadedFile = formData?.get("file");
  const rawSlug = formData?.get("slug");
  const rawFolder = formData?.get("folder");

  if (!(uploadedFile instanceof File)) {
    return NextResponse.json(
      { message: "لم يتم العثور على ملف صورة صالح." },
      { status: 400 },
    );
  }

  if (typeof rawFolder !== "string" || !isAdminUploadFolder(rawFolder)) {
    return NextResponse.json(
      { message: "مجلد الرفع غير صالح." },
      { status: 400 },
    );
  }

  try {
    const imagePath = await saveAdminUpload({
      file: uploadedFile,
      folder: rawFolder as AdminUploadFolder,
      slug: typeof rawSlug === "string" ? rawSlug : rawFolder,
    });

    return NextResponse.json({
      path: imagePath,
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "تعذر رفع الصورة حاليًا.",
      },
      { status: 400 },
    );
  }
}
