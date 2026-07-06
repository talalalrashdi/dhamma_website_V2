"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

import {
  localize,
  testimonials,
  type AppLocale,
} from "@/lib/site-data";
import {
  getDisplayImageSrc,
  shouldBypassImageOptimization,
} from "@/lib/image-utils";

const portraitCloud = [
  {
    testimonialIndex: 0,
    size: "clamp(4.75rem, 9vw, 7rem)",
    top: "7%",
    start: "6%",
    blur: false,
    delay: 0.1,
    duration: 8.6,
    driftX: 12,
    driftY: -10,
  },
  {
    testimonialIndex: 1,
    size: "clamp(3.75rem, 7vw, 5.4rem)",
    top: "14%",
    start: "28%",
    blur: true,
    delay: 0.8,
    duration: 10.4,
    driftX: -8,
    driftY: 11,
  },
  {
    testimonialIndex: 2,
    size: "clamp(5rem, 10vw, 7.5rem)",
    top: "11%",
    end: "10%",
    blur: false,
    delay: 0.35,
    duration: 9.2,
    driftX: 10,
    driftY: 12,
  },
  {
    testimonialIndex: 3,
    size: "clamp(4rem, 7vw, 5.6rem)",
    top: "33%",
    start: "16%",
    blur: true,
    delay: 1.2,
    duration: 11.2,
    driftX: 9,
    driftY: -10,
  },
  {
    testimonialIndex: 1,
    size: "clamp(5.25rem, 10vw, 8.2rem)",
    top: "32%",
    end: "6%",
    blur: false,
    delay: 0.5,
    duration: 8.9,
    driftX: -12,
    driftY: 10,
  },
  {
    testimonialIndex: 2,
    size: "clamp(3.5rem, 6vw, 4.8rem)",
    bottom: "28%",
    start: "32%",
    blur: true,
    delay: 0.9,
    duration: 9.8,
    driftX: -10,
    driftY: 8,
  },
  {
    testimonialIndex: 0,
    size: "clamp(5.2rem, 11vw, 8rem)",
    bottom: "12%",
    end: "24%",
    blur: false,
    delay: 0.25,
    duration: 8.8,
    driftX: 9,
    driftY: -12,
  },
  {
    testimonialIndex: 3,
    size: "clamp(4.5rem, 8vw, 6.25rem)",
    bottom: "6%",
    start: "8%",
    blur: false,
    delay: 1.05,
    duration: 10.6,
    driftX: 11,
    driftY: 9,
  },
  {
    testimonialIndex: 1,
    size: "clamp(3.5rem, 6vw, 4.6rem)",
    top: "18%",
    end: "30%",
    blur: true,
    delay: 1.4,
    duration: 12,
    driftX: -7,
    driftY: -8,
  },
];

type TestimonialItem = (typeof testimonials)[number];

export function Testimonials({
  items = testimonials,
  locale,
}: {
  items?: TestimonialItem[];
  locale: AppLocale;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const sectionMargin = useTransform(scrollYProgress, [0.1, 0.55], [0, 30]);
  const sectionRadius = useTransform(scrollYProgress, [0.1, 0.55], [0, 20]);
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.55], [0.22, 0.48]);

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    setActiveIndex((current) => current % items.length);
  }, [items.length]);

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    if (paused) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  if (items.length === 0) {
    return null;
  }

  const activeTestimonial = items[activeIndex];

  return (
    <section
      className="relative w-full overflow-hidden pb-16 pt-20 md:pb-20 md:pt-24"
      ref={sectionRef}
    >
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden"
        style={{
          margin: sectionMargin,
          borderRadius: sectionRadius,
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(234,207,155,0.22),transparent_22%),radial-gradient(circle_at_top_right,rgba(194,112,104,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(69,93,101,0.16),transparent_26%),linear-gradient(180deg,rgba(247,241,229,0.68),rgba(247,241,229,0.28))]" />
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]"
          style={{ opacity: glowOpacity }}
        />
      </motion.div>

      <div className="relative min-h-[34rem] w-full px-6 md:min-h-[39rem] md:px-8 lg:min-h-[43rem] lg:px-10">
        <motion.div
          className="relative z-20 max-w-2xl"
          initial={{ opacity: 0, y: 36 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-120px" }}
          whileInView={{ opacity: 1, y: 0 }}
        />

        <div className="pointer-events-none absolute inset-0">
          {portraitCloud.map((bubble, index) => {
            const normalizedIndex = bubble.testimonialIndex % items.length;
            const testimonial = items[normalizedIndex];
            const isActive = normalizedIndex === activeIndex && !bubble.blur;

            return (
              <motion.button
                animate={{
                  x: [0, bubble.driftX, 0],
                  y: [0, bubble.driftY, 0],
                  scale: isActive ? [1, 1.05, 1] : [1, 1.03, 1],
                }}
                aria-label={
                  bubble.blur ? undefined : localize(testimonial.author, locale)
                }
                className={`absolute overflow-hidden rounded-full ${
                  bubble.blur
                    ? "pointer-events-none opacity-45"
                    : "pointer-events-auto opacity-92"
                }`}
                key={`${testimonial.author.ar}-${index}`}
                onClick={
                  bubble.blur
                    ? undefined
                    : () => {
                        setActiveIndex(normalizedIndex);
                      }
                }
                style={{
                  width: bubble.size,
                  height: bubble.size,
                  top: bubble.top,
                  bottom: bubble.bottom,
                  insetInlineStart: bubble.start,
                  insetInlineEnd: bubble.end,
                  filter: bubble.blur ? "blur(10px)" : "none",
                  boxShadow: bubble.blur
                    ? "none"
                    : isActive
                      ? "0 0 0 8px rgba(255,255,255,0.18), 0 24px 50px rgba(30,70,79,0.24)"
                      : "0 18px 36px rgba(30,70,79,0.18)",
                }}
                transition={{
                  duration: bubble.duration,
                  delay: bubble.delay,
                  ease: "easeInOut",
                  repeat: Number.POSITIVE_INFINITY,
                }}
                type="button"
              >
                <div className="relative h-full w-full">
                  <Image
                    alt={localize(testimonial.author, locale)}
                    className="h-full w-full object-contain p-3"
                    fill
                    sizes="(max-width: 768px) 96px, 160px"
                    src={getDisplayImageSrc(testimonial.portrait)}
                    unoptimized={shouldBypassImageOptimization(testimonial.portrait)}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,15,18,0.04),rgba(9,15,18,0.12),rgba(9,15,18,0.34))]" />
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          className="relative z-20 mx-auto mt-28 max-w-3xl md:mt-32 lg:mt-36"
          initial={{ opacity: 0, y: 36 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-120px" }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div
            className="glass-card rounded-[2.2rem] border border-white/25 bg-white/58 p-6 backdrop-blur-2xl md:p-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className={`text-sm text-[var(--color-accent-2)] ${
                    locale === "ar"
                      ? "font-bold tracking-normal"
                      : "font-semibold uppercase tracking-[0.16em]"
                  }`}
                >
                  {locale === "ar" ? "شهادة" : "Testimonial"}
                </p>
                <Quote className="mt-4 text-[var(--color-primary)]/75" size={34} />
              </div>
              <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-full ring-4 ring-white/25 md:h-22 md:w-22">
                <Image
                  alt={localize(activeTestimonial.author, locale)}
                  className="h-full w-full object-contain p-2.5"
                  fill
                  sizes="88px"
                  src={getDisplayImageSrc(activeTestimonial.portrait)}
                  unoptimized={shouldBypassImageOptimization(activeTestimonial.portrait)}
                />
              </div>
            </div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-6"
              initial={{ opacity: 0, y: 18 }}
              key={activeTestimonial.author.ar}
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <p className="text-xl leading-9 text-[var(--color-text)] dark:text-[var(--color-text-dark)] md:text-2xl md:leading-10">
                {localize(activeTestimonial.quote, locale)}
              </p>
              <div className="mt-7">
                <p className="text-lg font-black text-[var(--color-primary)] dark:text-[var(--color-surface)]">
                  {localize(activeTestimonial.author, locale)}
                </p>
                <p className="mt-2 text-sm text-[var(--color-text-muted)] dark:text-white/76">
                  {localize(activeTestimonial.role, locale)}
                </p>
              </div>
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {items.map((testimonial, index) => (
                <button
                  className={`inline-flex items-center gap-3 rounded-full px-3 py-2 text-start transition ${
                    activeIndex === index
                      ? "bg-[var(--color-primary)] text-white shadow-[0_18px_30px_rgba(30,70,79,0.18)]"
                      : "bg-white/55 text-[var(--color-text)] hover:bg-white/80 dark:bg-white/10 dark:text-[var(--color-text-dark)] dark:hover:bg-white/16"
                  }`}
                  key={testimonial.author.ar}
                  onClick={() => setActiveIndex(index)}
                  type="button"
                >
                  <span className="relative h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      alt={localize(testimonial.author, locale)}
                      className="h-full w-full object-contain p-1.5"
                      fill
                      sizes="40px"
                      src={getDisplayImageSrc(testimonial.portrait)}
                      unoptimized={shouldBypassImageOptimization(testimonial.portrait)}
                    />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-black">
                      {localize(testimonial.author, locale)}
                    </span>
                    <span
                      className={`text-xs ${
                        activeIndex === index
                          ? "text-white/72"
                          : "text-[var(--color-text-muted)] dark:text-white/68"
                      }`}
                    >
                      {localize(testimonial.role, locale)}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
