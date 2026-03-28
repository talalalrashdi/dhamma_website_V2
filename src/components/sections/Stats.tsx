"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  type AppLocale,
  localize,
  stats,
} from "@/lib/site-data";

gsap.registerPlugin(ScrollTrigger);

export function Stats({ locale }: { locale: AppLocale }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const countersRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      countersRef.current.forEach((element, index) => {
        if (!element) {
          return;
        }

        gsap.fromTo(
          element,
          { textContent: 0 },
          {
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
            },
            snap: { textContent: 1 },
            textContent: stats[index].value,
          },
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const formatter = new Intl.NumberFormat(locale === "ar" ? "ar-OM" : "en-US");

  return (
    <section className="section pb-10 pt-4" ref={containerRef}>
      <div className="glass-card rounded-[2rem] p-6 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {stats.map((item, index) => (
            <div
              className="rounded-[1.5rem] border border-[var(--color-border)] bg-white/70 p-5 dark:bg-white/5"
              key={item.label.ar}
            >
              <p className="text-3xl font-black text-[var(--color-primary)] dark:text-[var(--color-text-dark)]">
                {item.prefix}
                <span
                  ref={(node) => {
                    countersRef.current[index] = node;
                  }}
                >
                  0
                </span>
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--color-text-muted)] dark:text-white/70">
                {localize(item.label, locale)}
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[var(--color-accent-2)]">
                {formatter.format(item.value)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
