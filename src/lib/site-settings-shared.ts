export const managedPageKeys = [
  "about",
  "services",
  "works",
  "blog",
  "contact",
] as const;

export type ManagedPageKey = (typeof managedPageKeys)[number];

export type ManagedSiteSettings = {
  pageVisibility: Record<ManagedPageKey, boolean>;
  showLanguageSwitcher: boolean;
};

export function getDefaultSiteSettings(): ManagedSiteSettings {
  return {
    pageVisibility: {
      about: true,
      blog: true,
      contact: true,
      services: true,
      works: true,
    },
    showLanguageSwitcher: true,
  };
}
