import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  getDefaultSiteSettings,
  type ManagedPageKey,
  type ManagedSiteSettings,
} from "@/lib/site-settings-shared";

const siteSettingsFilePath = path.join(
  process.cwd(),
  "content",
  "site-settings.json",
);

export function normalizeManagedSiteSettings(
  value: unknown,
): ManagedSiteSettings {
  const defaults = getDefaultSiteSettings();

  if (!value || typeof value !== "object") {
    return defaults;
  }

  const settings = value as Partial<ManagedSiteSettings>;
  const pageVisibility =
    settings.pageVisibility && typeof settings.pageVisibility === "object"
      ? (settings.pageVisibility as Partial<Record<ManagedPageKey, boolean>>)
      : {};

  return {
    pageVisibility: {
      about:
        typeof pageVisibility.about === "boolean"
          ? pageVisibility.about
          : defaults.pageVisibility.about,
      blog:
        typeof pageVisibility.blog === "boolean"
          ? pageVisibility.blog
          : defaults.pageVisibility.blog,
      contact:
        typeof pageVisibility.contact === "boolean"
          ? pageVisibility.contact
          : defaults.pageVisibility.contact,
      services:
        typeof pageVisibility.services === "boolean"
          ? pageVisibility.services
          : defaults.pageVisibility.services,
      works:
        typeof pageVisibility.works === "boolean"
          ? pageVisibility.works
          : defaults.pageVisibility.works,
    },
    showLanguageSwitcher:
      typeof settings.showLanguageSwitcher === "boolean"
        ? settings.showLanguageSwitcher
        : defaults.showLanguageSwitcher,
  };
}

async function ensureSiteSettingsFile() {
  await mkdir(path.dirname(siteSettingsFilePath), { recursive: true });
}

export async function getManagedSiteSettings(): Promise<ManagedSiteSettings> {
  try {
    const raw = await readFile(siteSettingsFilePath, "utf8");
    return normalizeManagedSiteSettings(JSON.parse(raw));
  } catch {
    const defaults = getDefaultSiteSettings();
    await saveManagedSiteSettings(defaults);
    return defaults;
  }
}

export async function saveManagedSiteSettings(settings: ManagedSiteSettings) {
  await ensureSiteSettingsFile();
  await writeFile(
    siteSettingsFilePath,
    JSON.stringify(normalizeManagedSiteSettings(settings), null, 2),
    "utf8",
  );
}

export async function isManagedPageVisible(page: ManagedPageKey) {
  const settings = await getManagedSiteSettings();
  return settings.pageVisibility[page];
}
