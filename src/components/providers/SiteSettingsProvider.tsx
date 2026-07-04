"use client";

import {
  createContext,
  type ReactNode,
  useContext,
} from "react";

import {
  getDefaultSiteSettings,
  type ManagedSiteSettings,
} from "@/lib/site-settings-shared";

const SiteSettingsContext = createContext<ManagedSiteSettings>(
  getDefaultSiteSettings(),
);

export function SiteSettingsProvider({
  children,
  settings,
}: {
  children: ReactNode;
  settings: ManagedSiteSettings;
}) {
  return (
    <SiteSettingsContext.Provider value={settings}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
