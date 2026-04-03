export function shouldBypassImageOptimization(src?: string | null) {
  const value = src?.trim();

  if (!value) {
    return false;
  }

  const normalized = value.toLowerCase();

  return (
    normalized.startsWith("/uploads/") ||
    normalized.startsWith("data:image/") ||
    normalized.endsWith(".svg") ||
    normalized.includes(".svg?")
  );
}
