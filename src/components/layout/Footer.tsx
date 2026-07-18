"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, PhoneCall } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRef } from "react";

import { type AppLocale, siteContact } from "@/lib/site-data";
import { LanguageSwitcher } from "../shared/LanguageSwitcher";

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

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M6.94 8.5H3.56V20h3.38zM5.25 3a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94M20.44 12.54c0-3.41-1.82-5-4.24-5-1.95 0-2.82 1.08-3.31 1.83V8.5H9.5c.05.57 0 11.5 0 11.5h3.38v-6.42c0-.34.03-.68.13-.92.27-.68.88-1.39 1.9-1.39 1.34 0 1.88 1.02 1.88 2.51V20h3.38z" />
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
          <div className="relative flex flex-col gap-7 md:flex-row md:items-start md:justify-between">
            <div className="order-1 mx-auto flex max-w-[21rem] flex-col items-center text-center md:order-1 md:mx-0 md:max-w-[30rem] md:items-start md:text-right">
              <Image
                alt={locale === "ar" ? "شعار ضمة" : "Dhamma logo"}
                className="h-16 w-auto max-w-[10.5rem] sm:h-[4.4rem] sm:max-w-[11rem] md:h-20 md:max-w-none"
                height={80}
                src={footerLogoSrc}
                unoptimized
                width={220}
              />
              <p
                className="mt-4 max-w-[20rem] text-center text-[0.98rem] leading-8 text-white/76 sm:max-w-[22rem] sm:text-[1rem] md:max-w-[28rem] md:text-right md:text-[0.94rem] md:leading-7"
                dir="rtl"
              >
                {t("site.description")}
              </p>
            </div>

            <div
              className="order-2 mx-auto px-2 py-1 text-center md:order-2 md:min-w-[18rem] md:px-0 md:py-0 md:text-left"
              dir="rtl"
            >
              <h3
                className={`text-sm font-black text-[var(--color-accent)] md:text-right ${
                  locale === "ar" ? "tracking-normal" : "uppercase tracking-[0.2em]"
                }`}
              >
                {locale === "ar" ? "تواصل معنا" : "Contact Us"}
              </h3>
              <div className="mt-4 space-y-3 md:mt-3">
                <a
                  className="flex items-center justify-center gap-2 text-sm text-white/82 transition hover:text-white md:justify-start"
                  href={`tel:${siteContact.phone.replace(/\s+/g, "")}`}
                >
                  <PhoneCall className="shrink-0 text-[var(--color-accent)]" size={16} />
                  <span
                    className="font-medium tracking-[0.04em]"
                    dir="ltr"
                    style={{ unicodeBidi: "isolate" }}
                  >
                    {siteContact.phone}
                  </span>
                </a>
                <a
                  className="flex items-center justify-center gap-2 text-sm text-white/82 transition hover:text-white md:justify-start"
                  href={`mailto:${siteContact.email}`}
                >
                  <Mail className="shrink-0 text-[var(--color-accent)]" size={16} />
                  <span
                    className="text-left"
                    dir="ltr"
                    style={{ unicodeBidi: "isolate" }}
                  >
                    {siteContact.email}
                  </span>
                </a>
              </div>

              <div className="mt-5 flex items-center justify-center gap-3 text-white/82 md:justify-start">
                <a
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center transition hover:text-[var(--color-accent)]"
                  href={siteContact.instagram}
                  rel="noreferrer"
                  target="_blank"
                >
                  <InstagramIcon className="h-[1rem] w-[1rem]" />
                </a>
                <a
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center transition hover:text-[var(--color-accent)]"
                  href={siteContact.linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  <LinkedInIcon className="h-[0.95rem] w-[0.95rem]" />
                </a>
                <a
                  aria-label="X"
                  className="inline-flex h-10 w-10 items-center justify-center transition hover:text-[var(--color-accent)]"
                  href={siteContact.x}
                  rel="noreferrer"
                  target="_blank"
                >
                  <TwitterIcon className="h-[0.92rem] w-[0.92rem]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-7 flex flex-col gap-4 border-t border-white/10 px-1 pt-5 text-sm text-white/58 md:flex-row-reverse md:items-center md:justify-between md:px-0">
          <p className="leading-7 text-center md:text-right">
            © {year} {locale === "ar" ? "ضمة" : "Dhamma"}. {t("footer.rights")}
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between md:gap-4">
            <LanguageSwitcher tone="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
