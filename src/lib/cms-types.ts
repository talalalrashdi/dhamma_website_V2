import { type LocalizedValue } from "@/lib/site-data";

export type TeamGroupKey = "leadership" | "writing" | "digital" | "visual";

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
  content: LocalizedValue<string[]>;
  excerpt: LocalizedValue<string>;
  readTime: LocalizedValue<string>;
  section: LocalizedValue<string>;
  slug: string;
  title: LocalizedValue<string>;
};

export type ManagedContent = {
  blogPosts: ManagedBlogPost[];
  initialized: boolean;
  teamGroups: ManagedTeamGroup[];
  testimonials: ManagedTestimonial[];
  workCategories: ManagedWorkCategory[];
  works: ManagedWork[];
};
