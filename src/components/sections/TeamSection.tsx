"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Megaphone,
  Palette,
  PenTool,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { type ManagedTeamGroup } from "@/lib/cms-types";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { type AppLocale } from "@/lib/site-data";
import { baseTeamGroups } from "@/lib/team-data";

import { ScrollReveal } from "../shared/ScrollReveal";

function GroupToggleIcon({
  groupKey,
}: {
  groupKey: ManagedTeamGroup["key"];
}) {
  const className = "h-[0.95rem] w-[0.95rem]";

  switch (groupKey) {
    case "leadership":
      return <BriefcaseBusiness className={className} strokeWidth={2.1} />;
    case "writing":
      return <PenTool className={className} strokeWidth={2.1} />;
    case "digital":
      return <Megaphone className={className} strokeWidth={2.1} />;
    case "visual":
      return <Palette className={className} strokeWidth={2.1} />;
    default:
      return null;
  }
}

export function TeamSection({
  groups = baseTeamGroups,
  locale,
}: {
  groups?: ManagedTeamGroup[];
  locale: AppLocale;
}) {
  const [activeGroup, setActiveGroup] = useState<ManagedTeamGroup["key"]>(
    groups[0]?.key ?? "leadership",
  );
  const selectedGroup = groups.find((group) => group.key === activeGroup) ?? groups[0];

  if (groups.length === 0 || !selectedGroup) {
    return null;
  }

  return (
    <section className="w-full pb-16 pt-20 md:pb-20 md:pt-24">
      <div className="w-full px-6 md:px-8 lg:px-10">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2.8rem] bg-[linear-gradient(180deg,rgba(247,241,229,0.96),rgba(255,255,255,0.88))] p-6 shadow-[0_32px_100px_rgba(30,70,79,0.1)] dark:bg-[linear-gradient(180deg,rgba(17,24,28,0.88),rgba(17,24,28,0.78))] md:p-8 lg:p-10">
            <div className="absolute -left-10 top-8 h-48 w-48 rounded-full bg-[var(--color-accent)]/18 blur-3xl" />
            <div className="absolute -right-12 bottom-10 h-56 w-56 rounded-full bg-[var(--color-primary)]/12 blur-3xl" />

            <div className="relative">
              <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
                <div className="max-w-3xl">
                  <p className="eyebrow">
                    {locale === "ar" ? "فريق العمل" : "Team"}
                  </p>
                  <h2 className="display-title mt-4 text-4xl font-black leading-[1.18] md:text-5xl">
                    {locale === "ar"
                      ? "تخصصية عالية وخِبرات متكاملة"
                      : "High specialization and integrated expertise."}
                  </h2>
                </div>
              </div>

              <div className="mt-8 overflow-x-auto pb-2">
                <div className="inline-flex min-w-max items-center gap-2 rounded-full border border-white/30 bg-white/72 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-white/8">
                  {groups.map((group) => (
                    <button
                      aria-pressed={activeGroup === group.key}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${
                        activeGroup === group.key
                          ? "bg-[var(--color-primary)] text-white shadow-[0_14px_28px_rgba(30,70,79,0.18)]"
                          : "text-[var(--color-text)] hover:text-[var(--color-primary)] dark:text-[var(--color-text-dark)]"
                      }`}
                      key={group.key}
                      onClick={() => setActiveGroup(group.key)}
                      type="button"
                    >
                      <span>{group.title[locale]}</span>
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                          activeGroup === group.key
                            ? "bg-white/16 text-white"
                            : "bg-[var(--color-primary)]/8 text-[var(--color-primary)] dark:bg-white/8 dark:text-white"
                        }`}
                      >
                        <GroupToggleIcon groupKey={group.key} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8"
                  exit={{ opacity: 0, y: -18 }}
                  initial={{ opacity: 0, y: 18 }}
                  key={selectedGroup.key}
                  transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <div className="grid justify-center gap-5 [grid-template-columns:repeat(auto-fit,minmax(18.75rem,19.75rem))]">
                    {selectedGroup?.members.map((member) => (
                      <article
                        className="group relative h-[33rem] w-full max-w-[19.75rem] overflow-hidden rounded-[2.1rem] bg-[#e9efec] shadow-[0_22px_60px_rgba(30,70,79,0.08)] ring-1 ring-white/80 transition hover:-translate-y-1 dark:bg-[#20292d] dark:ring-white/8"
                        key={member.email}
                      >
                        <Image
                          alt={member.name[locale]}
                          className="object-cover transition duration-700 group-hover:scale-[1.03]"
                          fill
                          sizes="(max-width: 768px) 100vw, 19.75rem"
                          src={getDisplayImageSrc(member.image)}
                          unoptimized
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02)_0%,rgba(255,255,255,0.01)_26%,rgba(11,18,21,0.18)_54%,rgba(11,18,21,0.62)_100%)]" />
                        <div className="absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.05)_18%,rgba(19,28,31,0.2)_42%,rgba(11,18,21,0.84)_100%)]" />

                        <div className="absolute inset-x-4 bottom-4">
                          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/18 bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.16)_24%,rgba(255,255,255,0.06)_100%)] p-4 shadow-[0_24px_48px_rgba(9,15,18,0.18)] backdrop-blur-[24px] dark:bg-[linear-gradient(180deg,rgba(255,255,255,0.14)_0%,rgba(31,43,48,0.34)_34%,rgba(11,18,21,0.52)_100%)]">
                            <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,rgba(234,207,155,0)_0%,rgba(234,207,155,0.16)_100%)]" />
                            <div>
                              <p className="text-[1.45rem] font-black leading-tight text-white">
                                {member.name[locale]}
                              </p>
                              <p className="mt-2 text-sm font-medium text-white/72">
                                {member.title[locale]}
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    )) ?? null}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
