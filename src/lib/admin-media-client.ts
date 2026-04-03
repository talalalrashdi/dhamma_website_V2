import { type AdminUploadFolder } from "@/lib/admin-media";

type AdminMediaUploadPayload = {
  message?: string;
  path?: string;
};

export async function uploadAdminMedia({
  file,
  folder,
  slug,
}: {
  file: File;
  folder: AdminUploadFolder;
  slug: string;
}) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);
  formData.append("slug", slug);

  const response = await fetch("/api/admin/uploads/media", {
    body: formData,
    method: "POST",
  });

  const payload = (await response.json().catch(() => null)) as
    | AdminMediaUploadPayload
    | null;

  if (!response.ok || !payload?.path) {
    throw new Error(payload?.message ?? "تعذر رفع الصورة حاليًا.");
  }

  return payload.path;
}
