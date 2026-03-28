import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  blogPosts,
  serviceCategories,
  testimonials,
  works,
} from "@/lib/site-data";
import { baseTeamGroups } from "@/lib/team-data";
import { type ManagedBlogPost, type ManagedContent, type ManagedTeamGroup, type ManagedTestimonial, type ManagedWork, type ManagedWorkCategory } from "@/lib/cms-types";

const contentFilePath = path.join(process.cwd(), "content", "admin-content.json");
const railsApiUrl = process.env.RAILS_API_URL;
const railsApiToken = process.env.RAILS_API_TOKEN;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isRailsBackendEnabled() {
  return Boolean(railsApiUrl);
}

function buildRailsContentUrl() {
  if (!railsApiUrl) {
    throw new Error("RAILS_API_URL is not configured.");
  }

  return new URL("/api/v1/content", railsApiUrl).toString();
}

function getDefaultContent(): ManagedContent {
  return {
    blogPosts: clone(blogPosts) as ManagedBlogPost[],
    initialized: true,
    teamGroups: clone(baseTeamGroups) as ManagedTeamGroup[],
    testimonials: clone(testimonials) as ManagedTestimonial[],
    workCategories: clone(serviceCategories) as ManagedWorkCategory[],
    works: clone(works) as ManagedWork[],
  };
}

function normalizeContent(value: unknown): ManagedContent {
  const defaults = getDefaultContent();

  if (!value || typeof value !== "object") {
    return defaults;
  }

  const content = value as Partial<ManagedContent>;
  const isInitialized = content.initialized === true;

  if (!isInitialized) {
    return defaults;
  }

  return {
    blogPosts: Array.isArray(content.blogPosts)
      ? (content.blogPosts as ManagedBlogPost[])
      : defaults.blogPosts,
    initialized: true,
    teamGroups: Array.isArray(content.teamGroups)
      ? (content.teamGroups as ManagedTeamGroup[])
      : defaults.teamGroups,
    testimonials: Array.isArray(content.testimonials)
      ? (content.testimonials as ManagedTestimonial[])
      : defaults.testimonials,
    workCategories: Array.isArray(content.workCategories)
      ? (content.workCategories as ManagedWorkCategory[])
      : defaults.workCategories,
    works: Array.isArray(content.works)
      ? (content.works as ManagedWork[])
      : defaults.works,
  };
}

export function prepareManagedContent(content: ManagedContent): ManagedContent {
  return {
    ...content,
    initialized: true,
    teamGroups: content.teamGroups.map((group) => ({
      ...group,
      count: group.members.length,
    })),
  };
}

async function requestRailsContent(method: "GET" | "PUT", content?: ManagedContent) {
  const response = await fetch(buildRailsContentUrl(), {
    body: content ? JSON.stringify(prepareManagedContent(content)) : undefined,
    cache: "no-store",
    headers: {
      ...(content ? { "Content-Type": "application/json" } : {}),
      ...(railsApiToken ? { Authorization: `Bearer ${railsApiToken}` } : {}),
    },
    method,
  });

  const payload = await response.json().catch(() => null);
  const rawContent =
    payload && typeof payload === "object" && "content" in payload
      ? payload.content
      : payload;

  if (!response.ok || !rawContent || typeof rawContent !== "object") {
    throw new Error(
      `Rails content request failed with status ${response.status}.`,
    );
  }

  return normalizeContent(rawContent);
}

async function ensureContentFile() {
  await mkdir(path.dirname(contentFilePath), { recursive: true });
}

export async function getManagedContent(): Promise<ManagedContent> {
  if (isRailsBackendEnabled()) {
    return requestRailsContent("GET");
  }

  try {
    const raw = await readFile(contentFilePath, "utf8");
    const parsed = JSON.parse(raw);
    const normalized = normalizeContent(parsed);

    if (!parsed || typeof parsed !== "object" || parsed.initialized !== true) {
      await saveManagedContent(normalized);
    }

    return normalized;
  } catch {
    const defaults = getDefaultContent();
    await saveManagedContent(defaults);
    return defaults;
  }
}

export async function saveManagedContent(content: ManagedContent) {
  if (isRailsBackendEnabled()) {
    await requestRailsContent("PUT", content);
    return;
  }

  await ensureContentFile();
  await writeFile(
    contentFilePath,
    JSON.stringify(prepareManagedContent(content), null, 2),
    "utf8",
  );
}

export async function getManagedWorks() {
  const content = await getManagedContent();
  return content.works;
}

export async function getManagedWorkCategories() {
  const content = await getManagedContent();
  return content.workCategories;
}

export async function getManagedWorkBySlug(slug: string) {
  const content = await getManagedContent();
  return content.works.find((work) => work.slug === slug);
}

export async function getManagedTestimonials() {
  const content = await getManagedContent();
  return content.testimonials;
}

export async function getManagedTeamGroups() {
  const content = await getManagedContent();
  return content.teamGroups.map((group) => ({
    ...group,
    count: group.members.length,
  }));
}

export async function getManagedBlogPosts() {
  const content = await getManagedContent();
  return content.blogPosts;
}

export async function getManagedBlogPostBySlug(slug: string) {
  const content = await getManagedContent();
  return content.blogPosts.find((post) => post.slug === slug);
}
