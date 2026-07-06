"use client";

import {
  CreditCard,
  Package,
  ReceiptText,
  ShoppingBag,
  Store,
  Tag,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { type ReactNode, useRef } from "react";

import { Link } from "@/i18n/navigation";

import { ScrollReveal } from "./ScrollReveal";
import { Header } from "../layout/Header";

type BreadcrumbItem = {
  href?: string;
  label: string;
};

type PageHeroTheme = "default" | "store";

type PageHeroProps = {
  breadcrumb?: BreadcrumbItem[];
  children?: ReactNode;
  description?: string;
  eyebrow?: string;
  meta?: string;
  theme?: PageHeroTheme;
  title: string;
};

const storeHeroIcons: Array<{
  blur?: boolean;
  delay: number;
  duration: number;
  icon: LucideIcon;
  position: string;
  rotate: number;
  scale: number;
}> = [
  {
    icon: ShoppingBag,
    position: "start-[8%] top-[24%]",
    duration: 8.4,
    delay: 0,
    rotate: -5,
    scale: 1.06,
  },
  {
    icon: Tag,
    position: "start-[24%] top-[56%]",
    duration: 10.2,
    delay: 0.8,
    rotate: 4,
    scale: 1.03,
    blur: true,
  },
  {
    icon: CreditCard,
    position: "start-[42%] top-[20%]",
    duration: 9.8,
    delay: 0.25,
    rotate: 6,
    scale: 1.05,
    blur: true,
  },
  {
    icon: Package,
    position: "end-[14%] top-[18%]",
    duration: 8.9,
    delay: 0.45,
    rotate: -4,
    scale: 1.04,
  },
  {
    icon: Truck,
    position: "end-[28%] top-[58%]",
    duration: 11,
    delay: 1,
    rotate: 5,
    scale: 1.08,
    blur: true,
  },
  {
    icon: Store,
    position: "end-[8%] top-[46%]",
    duration: 9.5,
    delay: 0.6,
    rotate: -6,
    scale: 1.05,
  },
  {
    icon: ReceiptText,
    position: "start-[56%] top-[62%]",
    duration: 10.8,
    delay: 0.15,
    rotate: 4,
    scale: 1.04,
    blur: true,
  },
];

export function PageHero({
  breadcrumb = [],
  children,
  description,
  eyebrow,
  meta,
  theme = "default",
  title,
}: PageHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroMargin = useTransform(scrollYProgress, [0, 0.35], [0, 18]);
  const heroRadius = useTransform(scrollYProgress, [0, 0.35], [0, 18]);
  const isStoreTheme = theme === "store";

  return (
    <section
      className="relative flex min-h-[25rem] items-end overflow-hidden md:min-h-[28rem]"
      ref={sectionRef}
    >
      <Header />

      <motion.div
        className={`absolute inset-0 z-0 overflow-hidden ${
          isStoreTheme
            ? "bg-[linear-gradient(135deg,#2b1a21_0%,#6f3e49_22%,#C27068_54%,#CB897E_76%,#EACF9B_100%)]"
            : "bg-[linear-gradient(135deg,#17363d_0%,#1E464F_44%,#455D65_72%,#EACF9B_100%)]"
        }`}
        style={{
          margin: heroMargin,
          borderRadius: heroRadius,
        }}
      >
        {isStoreTheme ? (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.22),transparent_22%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(203,137,126,0.2),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(194,112,104,0.22),transparent_28%)]" />
            <div className="absolute inset-x-0 top-0 h-52 bg-[linear-gradient(180deg,rgba(20,10,13,0.42),transparent)]" />
            <div className="absolute inset-y-0 start-0 w-80 bg-[radial-gradient(circle_at_center,rgba(234,207,155,0.24),transparent_72%)] blur-3xl" />
            <div className="absolute inset-y-0 end-0 w-96 bg-[radial-gradient(circle_at_center,rgba(194,112,104,0.28),transparent_72%)] blur-3xl" />
            <div className="absolute inset-x-[16%] bottom-[-20%] h-56 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14),transparent_70%)] blur-3xl" />

            {storeHeroIcons.map((item, index) => (
              <motion.div
                animate={{
                  rotate: [0, item.rotate, 0],
                  scale: [1, item.scale, 1],
                  y: [0, -12, 0],
                }}
                className={`absolute hidden items-center justify-center rounded-[1.8rem] border border-white/10 bg-white/10 text-white/80 shadow-[0_18px_40px_rgba(33,17,21,0.18)] backdrop-blur-md md:flex ${
                  item.position
                } ${
                  item.blur
                    ? "opacity-35 blur-[2px]"
                    : "opacity-82"
                } h-14 w-14 lg:h-16 lg:w-16`}
                key={`${item.position}-${index}`}
                transition={{
                  delay: item.delay,
                  duration: item.duration,
                  ease: "easeInOut",
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                <item.icon size={22} strokeWidth={2} />
              </motion.div>
            ))}
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.24),transparent_22%),radial-gradient(circle_at_top_right,rgba(194,112,104,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_24%)]" />
            <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(17,43,49,0.34),transparent)]" />
            <div className="absolute inset-y-0 start-0 w-72 bg-[radial-gradient(circle_at_center,rgba(234,207,155,0.28),transparent_70%)] blur-2xl" />
            <div className="absolute inset-y-0 end-0 w-80 bg-[radial-gradient(circle_at_center,rgba(194,112,104,0.26),transparent_70%)] blur-2xl" />
          </>
        )}
      </motion.div>

      <div className="section relative z-10 w-full pb-10 pt-36 md:pb-12 md:pt-40">
        <ScrollReveal className="max-w-4xl">
          {breadcrumb.length > 0 ? (
            <nav className="flex flex-wrap items-center gap-2 text-sm text-white/72">
              {breadcrumb.map((item, index) => (
                <div className="inline-flex items-center gap-2" key={`${item.label}-${index}`}>
                  {item.href ? (
                    <Link className="transition hover:text-white" href={item.href}>
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-white">{item.label}</span>
                  )}
                  {index !== breadcrumb.length - 1 ? (
                    <span className="text-white/36">/</span>
                  ) : null}
                </div>
              ))}
            </nav>
          ) : null}

          {eyebrow ? (
            <p
              className={`${breadcrumb.length > 0 ? "mt-6" : ""} text-sm font-bold text-[var(--color-accent)] ${
                /[\u0600-\u06FF]/.test(eyebrow)
                  ? "tracking-normal"
                  : "uppercase tracking-[0.2em]"
              }`}
            >
              {eyebrow}
            </p>
          ) : null}

          <h1 className="display-title mt-4 max-w-4xl text-4xl font-black text-white md:text-6xl">
            {title}
          </h1>

          {meta ? (
            <p className="mt-4 text-sm font-semibold text-white/74">{meta}</p>
          ) : null}

          {description ? (
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[var(--color-surface)]/82">
              {description}
            </p>
          ) : null}

          {children ? <div className="mt-5">{children}</div> : null}
        </ScrollReveal>
      </div>
    </section>
  );
}
