export const cloudinaryConfig = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "",
};

export function isCloudinaryConfigured() {
  return Boolean(cloudinaryConfig.cloudName);
}
