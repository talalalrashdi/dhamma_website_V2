"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, PhoneCall } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";

import { Link } from "@/i18n/navigation";
import { type AppLocale, siteContact } from "@/lib/site-data";
import { LanguageSwitcher } from "../shared/LanguageSwitcher";

const links = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/works", key: "works" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

const footerLogoSrc = "/brand/main-logo.svg";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <rect
        height="14"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.8"
        width="14"
        x="5"
        y="5"
      />
      <circle
        cx="12"
        cy="12"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="16.6" cy="7.4" fill="currentColor" r="1.1" />
    </svg>
  );
}

function TwitterIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M18.9 3H22l-6.76 7.73L23 21h-6.1l-4.78-6.26L6.64 21H3.52l7.23-8.26L3 3h6.25l4.32 5.72zm-1.07 16.17h1.69L8.33 4.74H6.52z" />
    </svg>
  );
}

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end start"],
  });
  const footerMargin = useTransform(scrollYProgress, [0, 0.35], [0, 30]);
  const footerRadius = useTransform(scrollYProgress, [0, 0.35], [0, 20]);

  return (
    <footer className="relative mt-24 w-full overflow-hidden text-white" ref={footerRef}>
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden bg-[linear-gradient(180deg,#10262c_0%,#17363d_46%,#1E464F_100%)]"
        style={{
          margin: footerMargin,
          borderRadius: footerRadius,
          padding: 10,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.18),transparent_20%),radial-gradient(circle_at_top_right,rgba(194,112,104,0.14),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_24%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/12" />
      </motion.div>

      <div className="relative z-10 w-full px-5 py-10 sm:px-6 md:px-8 md:py-12 lg:px-10 lg:py-14">
        <section className="relative py-2">
          <div className="relative flex flex-col gap-9 sm:gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-sm space-y-4 px-2 sm:px-0 lg:flex-[1.05]">
              <div className="flex justify-start">
                <Image
                  alt={locale === "ar" ? "شعار ضمة" : "Dhamma logo"}
                  className="h-14 w-auto sm:h-16 md:h-20"
                  height={80}
                  src={footerLogoSrc}
                  unoptimized
                  width={220}
                />
              </div>
              <p className="max-w-[28rem] text-[0.98rem] leading-8 text-white/72 sm:text-base">
                {t("site.description")}
              </p>
            </div>

            <div className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] px-5 py-5 sm:px-6 lg:flex-[1.05] lg:bg-transparent lg:px-0 lg:py-0">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {t("labels.quickLinks")}
              </h3>
              <div className="mt-4 flex w-full flex-col sm:max-w-[18rem] lg:mt-5 lg:max-w-[14rem]">
                {links.map((link, index) => (
                  <Link
                    className={`group relative block w-full overflow-hidden py-3.5 text-sm text-white/78 transition-colors duration-300 hover:text-[var(--color-accent)] ${
                      index !== links.length - 1 ? "border-b border-white/10" : ""
                    }`}
                    href={link.href}
                    key={link.href}
                  >
                    <span className="absolute inset-y-2 start-0 w-px origin-center scale-y-0 bg-[var(--color-accent)] transition duration-300 group-hover:scale-y-100" />
                    <span className="inline-flex items-center gap-3 transition duration-300 group-hover:-translate-y-0.5">
                      <span className="h-px w-0 bg-[var(--color-accent)] transition-all duration-300 group-hover:w-4" />
                      <span>{t(`nav.${link.key}`)}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] px-5 py-5 sm:px-6 lg:min-w-[15rem] lg:bg-transparent lg:px-0 lg:py-0">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {locale === "ar" ? "تواصل" : "Contact"}
              </h3>
              <a
                className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 pt-4 text-sm text-white/78 transition hover:text-[var(--color-accent)]"
                href={`tel:${siteContact.phone.replace(/\s+/g, "")}`}
              >
                <PhoneCall className="shrink-0" size={16} />
                <span
                  className="font-medium tracking-[0.04em]"
                  dir="ltr"
                  style={{ unicodeBidi: "isolate" }}
                >
                  {siteContact.phone}
                </span>
              </a>
              <a
                className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 pt-4 text-sm text-white/78 transition hover:text-[var(--color-accent)]"
                href={`mailto:${siteContact.email}`}
              >
                <Mail className="shrink-0" size={16} />
                <span
                  className="text-left"
                  dir="ltr"
                  style={{ unicodeBidi: "isolate" }}
                >
                  {siteContact.email}
                </span>
              </a>

              <div className="flex items-center gap-4 pt-4 text-white/78">
                <a
                  aria-label="Instagram"
                  className="inline-flex h-8 w-8 items-center justify-center transition hover:text-[var(--color-accent)]"
                  href={siteContact.instagram}
                  rel="noreferrer"
                  target="_blank"
                >
                  <InstagramIcon className="h-[1.05rem] w-[1.05rem]" />
                </a>
                <a
                  aria-label="X"
                  className="inline-flex h-8 w-8 items-center justify-center transition hover:text-[var(--color-accent)]"
                  href={siteContact.x}
                  rel="noreferrer"
                  target="_blank"
                >
                  <TwitterIcon className="h-[0.95rem] w-[0.95rem]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 px-2 pt-5 text-sm text-white/58 md:flex-row md:items-center md:justify-between md:px-0">
          <p className="leading-7">
            © {year} {locale === "ar" ? "ضمة" : "Dhamma"}. {t("footer.rights")}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:gap-4">
            <Image
              alt={locale === "ar" ? "شعار ضمة" : "Dhamma logo"}
              className="h-8 w-auto opacity-80"
              height={32}
              src={footerLogoSrc}
              unoptimized
              width={88}
            />
            <LanguageSwitcher tone="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
