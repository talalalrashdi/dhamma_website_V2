import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import { Link } from "@/i18n/navigation";
import { type AppLocale } from "@/lib/site-data";

import { ScrollReveal } from "../shared/ScrollReveal";

export function CTABanner({ locale }: { locale: AppLocale }) {
  const t = useTranslations("actions");
  const { pageVisibility } = useSiteSettings();

  return (
    <section className="section pb-8 pt-14">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#1E464F_0%,#455D65_52%,#EACF9B_100%)] px-6 py-10 text-white md:px-10 md:py-12">
          <div className="absolute -inset-y-12 -right-8 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow !text-white/70">
                {locale === "ar" ? "لنبدأ" : "Let’s build"}
              </p>
              <h2 className="display-title mt-4 text-4xl font-black md:text-5xl">
                {locale === "ar"
                  ? "إذا كانت لديك فكرة، فلدينا لها تتمة تليق بها."
                  : "If you have an idea, we can shape the completion it deserves."}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {pageVisibility.contact ? (
                <Link
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[var(--color-primary)]"
                  href="/contact"
                >
                  {t("contactUs")}
                  <ArrowUpRight size={16} />
                </Link>
              ) : null}
              <Link
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white"
                href="/store"
              >
                {t("visitStore")}
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
