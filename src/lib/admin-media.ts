export const adminUploadFolders = [
  "blog",
  "clients",
  "products",
  "team",
  "testimonials",
  "works",
] as const;

export type AdminUploadFolder = (typeof adminUploadFolders)[number];

export const adminImageAccept =
  "image/jpeg,image/png,image/webp,image/avif,image/svg+xml,.svg";

export const adminSupportedImageFormatsLabel =
  "JPG وPNG وWEBP وAVIF وSVG";

export function isAdminUploadFolder(value: string): value is AdminUploadFolder {
  return adminUploadFolders.includes(value as AdminUploadFolder);
}
