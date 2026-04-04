import { type LocalizedValue } from "@/lib/site-data";

export type TeamGroupKey = string;

export type ManagedWorkCategory = {
  accent: string;
  description: LocalizedValue<string>;
  offerings: LocalizedValue<string[]>;
  slug: string;
  slogan: LocalizedValue<string>;
  title: LocalizedValue<string>;
};

export type ManagedWork = {
  category: string;
  client: LocalizedValue<string>;
  coverImage?: string;
  gallery: string[];
  deliverables: LocalizedValue<string[]>;
  excerpt: LocalizedValue<string>;
  results: LocalizedValue<string[]>;
  slug: string;
  summary: LocalizedValue<string>;
  title: LocalizedValue<string>;
};

export type ManagedTestimonial = {
  author: LocalizedValue<string>;
  portrait: string;
  quote: LocalizedValue<string>;
  role: LocalizedValue<string>;
};

export type ManagedTeamMember = {
  email: string;
  image: string;
  instagram: string;
  linkedin: string;
  name: LocalizedValue<string>;
  title: LocalizedValue<string>;
  twitter: string;
};

export type ManagedTeamGroup = {
  accent: string;
  count: number;
  description: LocalizedValue<string>;
  key: TeamGroupKey;
  members: ManagedTeamMember[];
  title: LocalizedValue<string>;
};

export type ManagedBlogPost = {
  author: LocalizedValue<string>;
  category: LocalizedValue<string>;
  content: LocalizedValue<string>;
  coverImage?: string;
  excerpt: LocalizedValue<string>;
  readTime: LocalizedValue<string>;
  section: LocalizedValue<string>;
  slug: string;
  status: ManagedBlogStatus;
  title: LocalizedValue<string>;
};

export type ManagedBlogStatus = "draft" | "published";

export type ManagedAdminUserRole = "writer" | "store_manager" | "site_admin";

export type ManagedAdminUser = {
  email: string;
  id: string;
  name: string;
  notes: string;
  password: string;
  phone: string;
  role: ManagedAdminUserRole;
  title: string;
};

export type ManagedStoreCategory = {
  accent: string;
  description: LocalizedValue<string>;
  slug: string;
  title: LocalizedValue<string>;
};

export type ManagedStoreProductStatus = "draft" | "published";

export type ManagedStoreProduct = {
  category: string;
  description: LocalizedValue<string>;
  details: LocalizedValue<string[]>;
  gallery: string[];
  id: string;
  image: string;
  price: number;
  sku: string;
  status: ManagedStoreProductStatus;
  title: LocalizedValue<string>;
};

export type ManagedStoreOrderStatus =
  | "pending"
  | "processing"
  | "fulfilled"
  | "cancelled";

export type ManagedStoreOrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type ManagedStoreOrder = {
  createdAt: string;
  customer: {
    email: string;
    name: string;
    phone: string;
  };
  id: string;
  items: ManagedStoreOrderItem[];
  notes: string;
  shipping: {
    address?: {
      city: string;
      phone: string;
      region: string;
    };
    fee: number;
    method: "pickup" | "delivery";
  };
  status: ManagedStoreOrderStatus;
  subtotal: number;
  total: number;
};

export type ManagedStoreSettings = {
  defaultDeliveryFee: number;
  deliveryLabel: LocalizedValue<string>;
  description: LocalizedValue<string>;
  pickupLabel: LocalizedValue<string>;
  supportEmail: string;
  supportPhone: string;
  title: LocalizedValue<string>;
};

export type ManagedBlogBlockType = "paragraph" | "heading" | "quote" | "image";
export type ManagedBlogBlockTone =
  | "default"
  | "primary"
  | "accent"
  | "muted"
  | "dark";
export type ManagedBlogBlockSize = "sm" | "md" | "lg" | "xl";
export type ManagedBlogBlockAlign = "start" | "center";

export type ManagedBlogBlock = {
  align?: ManagedBlogBlockAlign;
  alt?: string;
  caption?: string;
  id: string;
  image?: string;
  size?: ManagedBlogBlockSize;
  text?: string;
  tone?: ManagedBlogBlockTone;
  type: ManagedBlogBlockType;
};

export type ManagedContent = {
  blogPosts: ManagedBlogPost[];
  clientLogos: string[];
  initialized: boolean;
  storeCategories: ManagedStoreCategory[];
  storeOrders: ManagedStoreOrder[];
  storeProducts: ManagedStoreProduct[];
  storeSettings: ManagedStoreSettings;
  teamGroups: ManagedTeamGroup[];
  testimonials: ManagedTestimonial[];
  users: ManagedAdminUser[];
  workCategories: ManagedWorkCategory[];
  works: ManagedWork[];
};
