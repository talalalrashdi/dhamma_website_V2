"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Check,
  Megaphone,
  Palette,
  PenTool,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import {
  type ManagedTeamGroup,
  type ManagedTeamMember,
} from "@/lib/cms-types";
import { getDisplayImageSrc } from "@/lib/image-utils";
import { type AppLocale } from "@/lib/site-data";
import { baseTeamGroups } from "@/lib/team-data";

import { ScrollReveal } from "../shared/ScrollReveal";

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

function getMemberSummary(
  group: ManagedTeamGroup,
  member: ManagedTeamMember,
  locale: AppLocale,
) {
  if (locale === "ar") {
    return `${member.title.ar} ضمن ${group.title.ar} وتسهم في تطوير مخرجات القسم وصناعة حضور أكثر وضوحًا للمشاريع.`;
  }

  return `${member.title.en} in the ${group.title.en} team, helping shape stronger project output and clearer presence.`;
}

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
                      ? "كل قسم في ضمة له إيقاعه، لكن الجميع يعمل على الفكرة نفسها."
                      : "Each department at Dhamma has its own rhythm, but everyone works around the same idea."}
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
                            <div className="flex items-center gap-2">
                              <p className="text-[1.45rem] font-black leading-tight text-white">
                                {member.name[locale]}
                              </p>
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2f7d32] text-white shadow-[0_8px_18px_rgba(47,125,50,0.24)]">
                                <Check size={14} strokeWidth={3} />
                              </span>
                            </div>

                            <p className="mt-2 text-sm font-medium text-white/72">
                              {member.title[locale]}
                            </p>

                            <p className="mt-3 max-w-[18rem] text-base leading-8 text-white/84">
                              {getMemberSummary(selectedGroup, member, locale)}
                            </p>

                            <div className="mt-5 flex items-center gap-4 border-t border-white/14 pt-4 text-white/82">
                              <a
                                aria-label={`${member.name[locale]} Instagram`}
                                className="inline-flex h-8 w-8 items-center justify-center transition hover:-translate-y-[1px] hover:text-white"
                                href={member.instagram}
                                rel="noreferrer"
                                target="_blank"
                              >
                                <InstagramIcon className="h-[1.05rem] w-[1.05rem]" />
                              </a>
                              <a
                                aria-label={`${member.name[locale]} Twitter`}
                                className="inline-flex h-8 w-8 items-center justify-center transition hover:-translate-y-[1px] hover:text-white"
                                href={member.twitter}
                                rel="noreferrer"
                                target="_blank"
                              >
                                <TwitterIcon className="h-[0.95rem] w-[0.95rem]" />
                              </a>
                              <a
                                aria-label={`${member.name[locale]} LinkedIn`}
                                className="inline-flex h-8 w-8 items-center justify-center transition hover:-translate-y-[1px] hover:text-white"
                                href={member.linkedin}
                                rel="noreferrer"
                                target="_blank"
                              >
                                <LinkedInIcon className="h-[1rem] w-[1rem]" />
                              </a>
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
