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

export function getDisplayImageSrc(src?: string | null) {
  const value = src?.trim();

  if (!value) {
    return "";
  }

  if (!value.startsWith("/uploads/")) {
    return value;
  }

  const [pathname, existingQuery = ""] = value.split("?");
  const timestampMatch = pathname.match(/-(\d{10,})-[a-z0-9]+\.[a-z0-9]+$/i);

  if (!timestampMatch) {
    return value;
  }

  const searchParams = new URLSearchParams(existingQuery);

  if (!searchParams.has("v")) {
    searchParams.set("v", timestampMatch[1]);
  }

  const query = searchParams.toString();

  return query ? `${pathname}?${query}` : pathname;
}
