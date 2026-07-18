import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  blogPosts,
  clientLogoImages,
  serviceCategories,
  siteContact,
  storeProducts as defaultStoreProducts,
  testimonials,
  works,
  type LocalizedValue,
} from "@/lib/site-data";
import {
  createDefaultAdminUsers,
  normalizeAdminUser,
} from "@/lib/admin-users";
import {
  readManagedContentFromPostgres,
  writeManagedContentToPostgres,
} from "@/lib/cms-postgres";
import { isPostgresEnabled } from "@/lib/postgres";
import { baseTeamGroups } from "@/lib/team-data";
import {
  type ManagedAdminUser,
  type ManagedBlogBlock,
  type ManagedBlogBlockAlign,
  type ManagedBlogBlockSize,
  type ManagedBlogStatus,
  type ManagedBlogBlockTone,
  type ManagedBlogBlockType,
  type ManagedBlogPost,
  type ManagedContent,
  type ManagedStoreCategory,
  type ManagedStoreOrder,
  type ManagedStoreOrderItem,
  type ManagedStoreOrderStatus,
  type ManagedStoreProduct,
  type ManagedStoreProductStatus,
  type ManagedStoreSettings,
  type ManagedTeamGroup,
  type ManagedTestimonial,
  type ManagedWork,
  type ManagedWorkCategory,
} from "@/lib/cms-types";

const contentFilePath = path.join(process.cwd(), "content", "admin-content.json");
const railsApiUrl = process.env.RAILS_API_URL;
const railsApiToken = process.env.RAILS_API_TOKEN;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isRailsBackendEnabled() {
  return Boolean(railsApiUrl);
}

const allowedBlogBlockTypes = new Set<ManagedBlogBlockType>([
  "paragraph",
  "heading",
  "quote",
  "image",
]);

const allowedBlogBlockTones = new Set<ManagedBlogBlockTone>([
  "default",
  "primary",
  "accent",
  "muted",
  "dark",
]);

const allowedBlogBlockSizes = new Set<ManagedBlogBlockSize>([
  "sm",
  "md",
  "lg",
  "xl",
]);

const allowedBlogBlockAligns = new Set<ManagedBlogBlockAlign>([
  "start",
  "center",
]);

function buildRailsContentUrl() {
  if (!railsApiUrl) {
    throw new Error("RAILS_API_URL is not configured.");
  }

  return new URL("/api/v1/content", railsApiUrl).toString();
}

function getDefaultContent(): ManagedContent {
  return {
    blogPosts: clone(blogPosts).map((post, index) => normalizeBlogPost(post, index)),
    clientLogos: clone(clientLogoImages),
    initialized: true,
    storeCategories: clone(serviceCategories).map((category) => ({
      accent: category.accent,
      description: category.description,
      slug: category.slug,
      title: category.title,
    })),
    storeOrders: [],
    storeProducts: clone(defaultStoreProducts).map((product, index) =>
      normalizeStoreProduct(product, index),
    ),
    storeSettings: getDefaultStoreSettings(),
    teamGroups: clone(baseTeamGroups) as ManagedTeamGroup[],
    testimonials: clone(testimonials) as ManagedTestimonial[],
    users: createDefaultAdminUsers(),
    workCategories: clone(serviceCategories) as ManagedWorkCategory[],
    works: clone(works) as ManagedWork[],
  };
}

function getDefaultStoreSettings(): ManagedStoreSettings {
  return {
    defaultDeliveryFee: 5,
    deliveryLabel: {
      ar: "التوصيل",
      en: "Delivery",
    },
    description: {
      ar: "منتجات وباقات قابلة للشراء موزعة على مسارات ضمة، مع تصنيفات واضحة وسلة جاهزة لإتمام الطلب.",
      en: "Explore a curated collection of products and service packages across Dhamma's three disciplines, organized into clear categories with a seamless purchasing experience.",
    },
    pickupLabel: {
      ar: "الاستلام",
      en: "Pickup",
    },
    supportEmail: siteContact.email,
    supportPhone: siteContact.phone,
    title: {
      ar: "منتجات جاهزة تخدم النص والصورة والحضور.",
      en: "Ready-made products designed to elevate your words, visuals, and brand presence.",
    },
  };
}

function normalizeLocalizedText(value: unknown, fallback = ""): LocalizedValue<string> {
  const localized =
    value && typeof value === "object" ? (value as Partial<LocalizedValue<string>>) : {};

  return {
    ar: typeof localized.ar === "string" ? localized.ar : fallback,
    en: typeof localized.en === "string" ? localized.en : fallback,
  };
}

function normalizeBlogStatus(value: unknown): ManagedBlogStatus {
  return value === "draft" ? "draft" : "published";
}

function normalizeStoreProductStatus(value: unknown): ManagedStoreProductStatus {
  return value === "draft" ? "draft" : "published";
}

function normalizeStoreOrderStatus(value: unknown): ManagedStoreOrderStatus {
  if (
    value === "pending" ||
    value === "processing" ||
    value === "fulfilled" ||
    value === "cancelled"
  ) {
    return value;
  }

  return "pending";
}

function normalizeStringList(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((entry): entry is string => typeof entry === "string" && Boolean(entry.trim()));
}

function normalizeWork(value: unknown, index: number): ManagedWork {
  const work =
    value && typeof value === "object" ? (value as Partial<ManagedWork>) : {};

  return {
    category:
      typeof work.category === "string" && work.category.trim()
        ? work.category.trim()
        : serviceCategories[0]?.slug ?? "creative-writing",
    client: normalizeLocalizedText(work.client, "اسم الجهة"),
    coverImage: typeof work.coverImage === "string" ? work.coverImage : "",
    gallery: normalizeStringList(work.gallery),
    deliverables: {
      ar: normalizeStringList(work.deliverables?.ar).length
        ? normalizeStringList(work.deliverables?.ar)
        : ["مخرج جديد"],
      en: normalizeStringList(work.deliverables?.en).length
        ? normalizeStringList(work.deliverables?.en)
        : ["New deliverable"],
    },
    excerpt: normalizeLocalizedText(work.excerpt, "وصف مختصر للعمل."),
    results: {
      ar: normalizeStringList(work.results?.ar).length
        ? normalizeStringList(work.results?.ar)
        : ["نتيجة جديدة"],
      en: normalizeStringList(work.results?.en).length
        ? normalizeStringList(work.results?.en)
        : ["New result"],
    },
    slug:
      typeof work.slug === "string" && work.slug.trim()
        ? work.slug.trim()
        : `work-${index + 1}`,
    summary: normalizeLocalizedText(work.summary, "نبذة مفصلة عن هذا المشروع."),
    title: normalizeLocalizedText(work.title, "عمل جديد"),
  };
}

function normalizeWorks(value: unknown): ManagedWork[] {
  if (!Array.isArray(value) || value.length === 0) {
    return getDefaultContent().works.map((work, index) => normalizeWork(work, index));
  }

  return value.map((work, index) => normalizeWork(work, index));
}

function normalizeAdminUsers(value: unknown): ManagedAdminUser[] {
  if (!Array.isArray(value) || value.length === 0) {
    return createDefaultAdminUsers();
  }

  return value.map((user, index) => normalizeAdminUser(user, index));
}

function normalizeStoreCategory(value: unknown, index: number): ManagedStoreCategory {
  const category =
    value && typeof value === "object"
      ? (value as Partial<ManagedStoreCategory>)
      : {};

  return {
    accent:
      typeof category.accent === "string" && category.accent.trim()
        ? category.accent
        : serviceCategories[index % serviceCategories.length]?.accent ??
          "from-[#1E464F] via-[#455D65] to-[#EACF9B]",
    description: normalizeLocalizedText(category.description, "وصف مختصر للتصنيف."),
    slug:
      typeof category.slug === "string" && category.slug.trim()
        ? category.slug.trim()
        : `store-category-${index + 1}`,
    title: normalizeLocalizedText(category.title, "تصنيف جديد"),
  };
}

function normalizeStoreCategories(value: unknown): ManagedStoreCategory[] {
  if (!Array.isArray(value) || value.length === 0) {
    return getDefaultContent().storeCategories;
  }

  return value.map((category, index) => normalizeStoreCategory(category, index));
}

function normalizeStoreProduct(value: unknown, index: number): ManagedStoreProduct {
  const product =
    value && typeof value === "object"
      ? (value as Partial<ManagedStoreProduct>)
      : {};
  const image = typeof product.image === "string" ? product.image : "";

  return {
    category:
      typeof product.category === "string" && product.category.trim()
        ? product.category.trim()
        : "creative-writing",
    description: normalizeLocalizedText(product.description, "وصف مختصر للمنتج."),
    details: {
      ar: normalizeStringList(product.details?.ar).length
        ? normalizeStringList(product.details?.ar)
        : ["ميزة أولى للمنتج"],
      en: normalizeStringList(product.details?.en).length
        ? normalizeStringList(product.details?.en)
        : ["First product feature"],
    },
    gallery: normalizeStringList(product.gallery).length
      ? normalizeStringList(product.gallery)
      : image
        ? [image]
        : [],
    id:
      typeof product.id === "string" && product.id.trim()
        ? product.id.trim()
        : `store-product-${index + 1}`,
    image,
    price:
      typeof product.price === "number" && Number.isFinite(product.price) && product.price >= 0
        ? product.price
        : 0,
    sku:
      typeof product.sku === "string" && product.sku.trim()
        ? product.sku.trim()
        : `SKU-${index + 1}`.toUpperCase(),
    status: normalizeStoreProductStatus(product.status),
    title: normalizeLocalizedText(product.title, "منتج جديد"),
  };
}

function normalizeStoreProducts(value: unknown): ManagedStoreProduct[] {
  if (!Array.isArray(value) || value.length === 0) {
    return getDefaultContent().storeProducts;
  }

  return value.map((product, index) => normalizeStoreProduct(product, index));
}

function normalizeStoreOrderItem(value: unknown): ManagedStoreOrderItem | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const item = value as Partial<ManagedStoreOrderItem>;

  if (
    typeof item.id !== "string" ||
    typeof item.name !== "string" ||
    typeof item.price !== "number" ||
    typeof item.quantity !== "number"
  ) {
    return null;
  }

  return {
    id: item.id,
    name: item.name,
    price: Math.max(0, item.price),
    quantity: Math.max(1, Math.round(item.quantity)),
  };
}

function normalizeStoreOrder(value: unknown, index: number): ManagedStoreOrder {
  const order =
    value && typeof value === "object"
      ? (value as Partial<ManagedStoreOrder>)
      : {};
  const items = Array.isArray(order.items)
    ? order.items
        .map((item) => normalizeStoreOrderItem(item))
        .filter((item): item is ManagedStoreOrderItem => Boolean(item))
    : [];
  const subtotal =
    typeof order.subtotal === "number" && Number.isFinite(order.subtotal)
      ? Math.max(0, order.subtotal)
      : items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee =
    typeof order.shipping?.fee === "number" && Number.isFinite(order.shipping.fee)
      ? Math.max(0, order.shipping.fee)
      : 0;

  return {
    createdAt:
      typeof order.createdAt === "string" && order.createdAt
        ? order.createdAt
        : new Date().toISOString(),
    customer: {
      email:
        typeof order.customer?.email === "string" ? order.customer.email : "",
      name:
        typeof order.customer?.name === "string" ? order.customer.name : "",
      phone:
        typeof order.customer?.phone === "string" ? order.customer.phone : "",
    },
    id:
      typeof order.id === "string" && order.id.trim()
        ? order.id.trim()
        : `order-${index + 1}`,
    items,
    notes: typeof order.notes === "string" ? order.notes : "",
    shipping: {
      address:
        order.shipping?.address &&
        typeof order.shipping.address === "object"
          ? {
              city:
                typeof order.shipping.address.city === "string"
                  ? order.shipping.address.city
                  : "",
              phone:
                typeof order.shipping.address.phone === "string"
                  ? order.shipping.address.phone
                  : "",
              region:
                typeof order.shipping.address.region === "string"
                  ? order.shipping.address.region
                  : "",
            }
          : undefined,
      fee: shippingFee,
      method: order.shipping?.method === "delivery" ? "delivery" : "pickup",
    },
    status: normalizeStoreOrderStatus(order.status),
    subtotal,
    total:
      typeof order.total === "number" && Number.isFinite(order.total)
        ? Math.max(0, order.total)
        : subtotal + shippingFee,
  };
}

function normalizeStoreOrders(value: unknown): ManagedStoreOrder[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((order, index) => normalizeStoreOrder(order, index));
}

function normalizeStoreSettings(value: unknown): ManagedStoreSettings {
  const settings =
    value && typeof value === "object"
      ? (value as Partial<ManagedStoreSettings>)
      : {};
  const defaults = getDefaultStoreSettings();

  return {
    defaultDeliveryFee:
      typeof settings.defaultDeliveryFee === "number" &&
      Number.isFinite(settings.defaultDeliveryFee) &&
      settings.defaultDeliveryFee >= 0
        ? settings.defaultDeliveryFee
        : defaults.defaultDeliveryFee,
    deliveryLabel: normalizeLocalizedText(
      settings.deliveryLabel,
      defaults.deliveryLabel.ar,
    ),
    description: normalizeLocalizedText(
      settings.description,
      defaults.description.ar,
    ),
    pickupLabel: normalizeLocalizedText(
      settings.pickupLabel,
      defaults.pickupLabel.ar,
    ),
    supportEmail:
      typeof settings.supportEmail === "string" && settings.supportEmail.trim()
        ? settings.supportEmail.trim()
        : defaults.supportEmail,
    supportPhone:
      typeof settings.supportPhone === "string" && settings.supportPhone.trim()
        ? settings.supportPhone.trim()
        : defaults.supportPhone,
    title: normalizeLocalizedText(settings.title, defaults.title.ar),
  };
}

function getDefaultBlockSize(type: ManagedBlogBlockType): ManagedBlogBlockSize {
  switch (type) {
    case "heading":
      return "xl";
    case "quote":
      return "lg";
    case "image":
      return "lg";
    default:
      return "md";
  }
}

function getDefaultBlockTone(type: ManagedBlogBlockType): ManagedBlogBlockTone {
  switch (type) {
    case "quote":
      return "primary";
    case "heading":
      return "dark";
    case "image":
      return "default";
    default:
      return "default";
  }
}

function normalizeBlogBlock(value: unknown, index: number): ManagedBlogBlock | null {
  if (typeof value === "string") {
    const text = value.trim();

    if (!text) {
      return null;
    }

    return {
      align: "start",
      id: `block-${index + 1}`,
      size: "md",
      text,
      tone: "default",
      type: "paragraph",
    };
  }

  if (!value || typeof value !== "object") {
    return null;
  }

  const block = value as Partial<ManagedBlogBlock>;
  const type = allowedBlogBlockTypes.has(block.type as ManagedBlogBlockType)
    ? (block.type as ManagedBlogBlockType)
    : typeof block.image === "string" && block.image
      ? "image"
      : "paragraph";

  const normalized: ManagedBlogBlock = {
    align: allowedBlogBlockAligns.has(block.align as ManagedBlogBlockAlign)
      ? (block.align as ManagedBlogBlockAlign)
      : "start",
    alt: typeof block.alt === "string" ? block.alt : "",
    caption: typeof block.caption === "string" ? block.caption : "",
    id: typeof block.id === "string" && block.id ? block.id : `block-${index + 1}`,
    image: typeof block.image === "string" ? block.image : "",
    size: allowedBlogBlockSizes.has(block.size as ManagedBlogBlockSize)
      ? (block.size as ManagedBlogBlockSize)
      : getDefaultBlockSize(type),
    text: typeof block.text === "string" ? block.text : "",
    tone: allowedBlogBlockTones.has(block.tone as ManagedBlogBlockTone)
      ? (block.tone as ManagedBlogBlockTone)
      : getDefaultBlockTone(type),
    type,
  };

  if (type === "image" && !normalized.image) {
    return null;
  }

  if (type !== "image" && !(normalized.text ?? "").trim()) {
    return null;
  }

  return normalized;
}

function normalizeBlogBlocks(value: unknown): ManagedBlogBlock[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((entry, index) => normalizeBlogBlock(entry, index))
    .filter((entry): entry is ManagedBlogBlock => Boolean(entry));
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value: string) {
  return escapeHtml(value);
}

function sanitizeRichTextHtml(value: string) {
  return value
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<(iframe|object|embed|link|meta)[^>]*?>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(iframe|object|embed|link|meta)[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "")
    .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, "")
    .replace(/(href|src)\s*=\s*("|\')\s*javascript:[^"\']*\2/gi, '$1="#"');
}

function getLegacyToneColor(tone?: ManagedBlogBlockTone) {
  switch (tone) {
    case "primary":
      return "#1E464F";
    case "accent":
      return "#C27068";
    case "muted":
      return "#6b7280";
    case "dark":
      return "#111827";
    default:
      return "#1f2937";
  }
}

function getLegacyBlockSize(type: ManagedBlogBlockType, size?: ManagedBlogBlockSize) {
  const resolvedSize = size ?? getDefaultBlockSize(type);

  if (type === "heading") {
    switch (resolvedSize) {
      case "sm":
        return "1.5rem";
      case "md":
        return "1.85rem";
      case "lg":
        return "2.2rem";
      default:
        return "2.6rem";
    }
  }

  if (type === "quote") {
    switch (resolvedSize) {
      case "sm":
        return "1.15rem";
      case "md":
        return "1.35rem";
      case "lg":
        return "1.6rem";
      default:
        return "1.85rem";
    }
  }

  switch (resolvedSize) {
    case "sm":
      return "0.95rem";
    case "lg":
      return "1.2rem";
    case "xl":
      return "1.35rem";
    default:
      return "1.05rem";
  }
}

function renderParagraphLinesToHtml(lines: string[]) {
  return lines
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join("");
}

function renderLegacyBlogBlocksToHtml(blocks: ManagedBlogBlock[]) {
  return blocks
    .map((block) => {
      const align = block.align === "center" ? "center" : "start";
      const fontSize = getLegacyBlockSize(block.type, block.size);
      const color = getLegacyToneColor(block.tone);

      if (block.type === "image" && block.image) {
        return `<figure style="margin:1.75rem 0;text-align:center;"><img src="${escapeAttribute(block.image)}" alt="${escapeAttribute(block.alt ?? block.caption ?? "")}" style="max-width:100%;height:auto;border-radius:1.5rem;" />${
          block.caption
            ? `<figcaption style="margin-top:.75rem;color:#6b7280;font-size:.875rem;">${escapeHtml(block.caption)}</figcaption>`
            : ""
        }</figure>`;
      }

      const text = escapeHtml(block.text ?? "");

      if (!text) {
        return "";
      }

      if (block.type === "heading") {
        return `<h2 style="margin:1.75rem 0 .9rem;font-size:${fontSize};font-weight:800;line-height:1.3;text-align:${align};color:${color};">${text}</h2>`;
      }

      if (block.type === "quote") {
        return `<blockquote style="margin:1.75rem 0;padding:1.35rem 1.5rem;border-radius:1.5rem;border:1px solid rgba(30,70,79,.14);background:rgba(30,70,79,.06);font-size:${fontSize};font-style:italic;line-height:1.9;text-align:${align};color:${color};">${text}</blockquote>`;
      }

      return `<p style="margin:1.25rem 0;font-size:${fontSize};line-height:1.95;text-align:${align};color:${color};">${text}</p>`;
    })
    .join("");
}

function normalizeBlogLocaleContent(value: unknown, locale: "ar" | "en") {
  if (typeof value === "string") {
    const trimmed = value.trim();

    if (!trimmed) {
      return "";
    }

    if (/<\/?[a-z][\s\S]*>/i.test(trimmed)) {
      return sanitizeRichTextHtml(trimmed);
    }

    return renderParagraphLinesToHtml(trimmed.split(/\n+/));
  }

  if (Array.isArray(value)) {
    if (value.every((entry) => typeof entry === "string")) {
      return renderParagraphLinesToHtml(value as string[]);
    }

    return renderLegacyBlogBlocksToHtml(normalizeBlogBlocks(value));
  }

  return locale === "ar" ? "" : "";
}

function normalizeBlogContent(value: unknown): LocalizedValue<string> {
  const localized =
    value && typeof value === "object"
      ? (value as Partial<LocalizedValue<unknown>>)
      : {};

  return {
    ar: normalizeBlogLocaleContent(localized.ar, "ar"),
    en: normalizeBlogLocaleContent(localized.en, "en"),
  };
}

function normalizeBlogPost(value: unknown, index: number): ManagedBlogPost {
  const post = value && typeof value === "object" ? (value as Partial<ManagedBlogPost>) : {};

  return {
    author: normalizeLocalizedText(post.author, "اسم الكاتب"),
    category: normalizeLocalizedText(post.category, "تصنيف التدوينة"),
    content: normalizeBlogContent(post.content),
    coverImage: typeof post.coverImage === "string" ? post.coverImage : "",
    excerpt: normalizeLocalizedText(post.excerpt, "وصف موجز للتدوينة."),
    readTime: normalizeLocalizedText(post.readTime, "4 دقائق"),
    section: normalizeLocalizedText(post.section, "القسم"),
    slug:
      typeof post.slug === "string" && post.slug.trim()
        ? post.slug
        : `new-blog-${index + 1}`,
    status: normalizeBlogStatus(post.status),
    title: normalizeLocalizedText(post.title, "تدوينة جديدة"),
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
      ? content.blogPosts.map((post, index) => normalizeBlogPost(post, index))
      : defaults.blogPosts,
    clientLogos: Array.isArray(content.clientLogos)
      ? normalizeStringList(content.clientLogos)
      : defaults.clientLogos,
    initialized: true,
    storeCategories: normalizeStoreCategories(content.storeCategories),
    storeOrders: normalizeStoreOrders(content.storeOrders),
    storeProducts: normalizeStoreProducts(content.storeProducts),
    storeSettings: normalizeStoreSettings(content.storeSettings),
    teamGroups: Array.isArray(content.teamGroups)
      ? (content.teamGroups as ManagedTeamGroup[])
      : defaults.teamGroups,
    testimonials: Array.isArray(content.testimonials)
      ? (content.testimonials as ManagedTestimonial[])
      : defaults.testimonials,
    users: normalizeAdminUsers(content.users),
    workCategories: Array.isArray(content.workCategories)
      ? (content.workCategories as ManagedWorkCategory[])
      : defaults.workCategories,
    works: normalizeWorks(content.works),
  };
}

export function prepareManagedContent(content: ManagedContent): ManagedContent {
  return {
    ...content,
    blogPosts: content.blogPosts.map((post, index) => normalizeBlogPost(post, index)),
    clientLogos: normalizeStringList(content.clientLogos),
    initialized: true,
    storeCategories: normalizeStoreCategories(content.storeCategories),
    storeOrders: normalizeStoreOrders(content.storeOrders),
    storeProducts: normalizeStoreProducts(content.storeProducts),
    storeSettings: normalizeStoreSettings(content.storeSettings),
    teamGroups: content.teamGroups.map((group) => ({
      ...group,
      count: group.members.length,
    })),
    users: normalizeAdminUsers(content.users),
    works: normalizeWorks(content.works),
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

async function readLocalManagedContent() {
  const raw = await readFile(contentFilePath, "utf8");
  const parsed = JSON.parse(raw);
  const normalized = normalizeContent(parsed);

  return {
    normalized,
    parsed,
  };
}

export async function getManagedContent(): Promise<ManagedContent> {
  if (isRailsBackendEnabled()) {
    return requestRailsContent("GET");
  }

  if (isPostgresEnabled()) {
    const postgresContent = await readManagedContentFromPostgres();

    if (postgresContent) {
      return postgresContent;
    }

    try {
      const { normalized, parsed } = await readLocalManagedContent();

      await writeManagedContentToPostgres(normalized);

      if (!parsed || typeof parsed !== "object" || parsed.initialized !== true) {
        await ensureContentFile();
        await writeFile(
          contentFilePath,
          JSON.stringify(prepareManagedContent(normalized), null, 2),
          "utf8",
        );
      }

      return normalized;
    } catch {
      const defaults = getDefaultContent();
      await writeManagedContentToPostgres(defaults);
      return defaults;
    }
  }

  try {
    const { normalized, parsed } = await readLocalManagedContent();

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

  if (isPostgresEnabled()) {
    await writeManagedContentToPostgres(prepareManagedContent(content));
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

export async function getManagedClientLogos() {
  const content = await getManagedContent();
  return content.clientLogos;
}

export async function getManagedStoreCategories() {
  const content = await getManagedContent();
  return content.storeCategories;
}

export async function getManagedStoreProducts() {
  const content = await getManagedContent();
  return content.storeProducts.filter((product) => product.status === "published");
}

export async function getManagedStoreProductById(id: string) {
  const content = await getManagedContent();
  return content.storeProducts.find(
    (product) => product.id === id && product.status === "published",
  );
}

export async function getManagedStoreOrders() {
  const content = await getManagedContent();
  return content.storeOrders;
}

export async function getManagedStoreSettings() {
  const content = await getManagedContent();
  return content.storeSettings;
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
  return content.blogPosts.filter((post) => post.status === "published");
}

export async function getManagedBlogPostBySlug(slug: string) {
  const content = await getManagedContent();
  return content.blogPosts.find(
    (post) => post.slug === slug && post.status === "published",
  );
}
