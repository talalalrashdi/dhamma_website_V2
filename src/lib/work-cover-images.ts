const defaultWorkCoverImages: Record<string, string> = {
  "omanuna-voice-system": "/works/omanuna-voice-system.svg",
  "tenders-digital-campaigns": "/works/tenders-digital-campaigns.svg",
  "sra-visual-library": "/works/sra-visual-library.svg",
  "beah-knowledge-series": "/works/beah-knowledge-series.svg",
  "riyada-entrepreneur-stories": "/works/riyada-entrepreneur-stories.svg",
};

export function resolveWorkCoverImage(slug: string, coverImage?: string | null) {
  const value = coverImage?.trim();

  if (value) {
    return value;
  }

  return defaultWorkCoverImages[slug] ?? "";
}
