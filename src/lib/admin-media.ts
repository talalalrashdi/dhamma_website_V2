export const adminUploadFolders = [
  "blog",
  "products",
  "team",
  "testimonials",
  "works",
] as const;

export type AdminUploadFolder = (typeof adminUploadFolders)[number];

export function isAdminUploadFolder(value: string): value is AdminUploadFolder {
  return adminUploadFolders.includes(value as AdminUploadFolder);
}
