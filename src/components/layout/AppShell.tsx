"use client";

import { type ReactNode } from "react";

import { usePathname } from "@/i18n/navigation";
import { Footer } from "@/components/layout/Footer";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = /(^|\/)admin(\/|$)/.test(pathname);

  return (
    <div className="page-shell">
      <main className={`relative ${isAdminRoute ? "" : "pb-8"}`.trim()}>
        {children}
      </main>
      {isAdminRoute ? null : <Footer />}
    </div>
  );
}
