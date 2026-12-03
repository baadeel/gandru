/** Blog topics, in the order the mockup lists them. */
export const POST_CATEGORIES = [
  "Legalizaciones",
  "Ayudas",
  "Peritaciones",
  "Catastro",
  "Agroalimentaria",
  "Palmeras",
] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];

export function isPostCategory(value: unknown): value is PostCategory {
  return typeof value === "string" && (POST_CATEGORIES as readonly string[]).includes(value);
}

export type PostStatus = "draft" | "published";

/** Languages a post can be written in, in the order translations are listed. */
export const POST_LOCALES = ["es", "en"] as const;

export type PostLocale = (typeof POST_LOCALES)[number];

export function isPostLocale(value: unknown): value is PostLocale {
  return typeof value === "string" && (POST_LOCALES as readonly string[]).includes(value);
}

export type PostImage = { src: string; alt: string };

/**
 * Article body as structured blocks (plain text only). Rendering maps each
 * block to an element, so stored content is never injected as raw HTML.
 */
export type PostBlock =
  | { type: "summary"; items: string[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; image: PostImage; caption?: string }
  | { type: "note"; title: string; text: string };

export type Post = {
  id: string;
  /** Unique per locale: the same slug may exist in another language. */
  slug: string;
  /** Language the post is written in; it is listed only on that language's blog. */
  locale: PostLocale;
  /** Shared by posts that are translations of each other (at most one per locale). */
  translationKey: string;
  title: string;
  excerpt: string;
  body: PostBlock[];
  category: PostCategory;
  coverImage: PostImage;
  author: string;
  /** ISO 8601 date-time. */
  publishedAt: string;
  readingMinutes: number;
  status: PostStatus;
  /** Search result title ("Título en Google"); defaults to `title`. */
  seoTitle?: string;
  /** Search result description; defaults to `excerpt`. */
  seoDescription?: string;
};

const WORDS_PER_MINUTE = 200;

function blockText(block: PostBlock): string {
  switch (block.type) {
    case "summary":
    case "list":
      return block.items.join(" ");
    case "heading":
    case "paragraph":
      return block.text;
    case "image":
      return block.caption ?? "";
    case "note":
      return `${block.title} ${block.text}`;
  }
}

/** Reading time in whole minutes (at least 1) at 200 words per minute. */
export function estimateReadingMinutes(body: PostBlock[]): number {
  const words = body
    .map(blockText)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
