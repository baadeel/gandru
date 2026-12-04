import { isPostCategory, isPostLocale, type Post, type PostBlock, type PostImage, type PostStatus } from "../domain/post";

/** A `public.posts` row as PostgREST returns it (`supabase/migrations/*_admin_panel_schema.sql`). */
export type PostRow = {
  id: string;
  slug: string;
  locale: string;
  translation_key: string;
  title: string;
  excerpt: string;
  /** jsonb: `PostBlock[]`. */
  body: unknown;
  category: string;
  /** jsonb: `PostImage`. */
  cover_image: unknown;
  author: string;
  /** timestamptz, e.g. `2026-10-01T09:00:00+00:00`. */
  published_at: string;
  reading_minutes: number;
  status: string;
  seo_title: string | null;
  seo_description: string | null;
};

/** Columns the adapter selects (every column but the bookkeeping timestamps). */
export const POST_COLUMNS =
  "id, slug, locale, translation_key, title, excerpt, body, category, cover_image, author, published_at, reading_minutes, status, seo_title, seo_description";

function isPostStatus(value: string): value is PostStatus {
  return value === "draft" || value === "published";
}

function isPostImage(value: unknown): value is PostImage {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as PostImage).src === "string" &&
    typeof (value as PostImage).alt === "string"
  );
}

function isoTimestamp(value: string): string {
  const time = Date.parse(value);
  if (Number.isNaN(time)) {
    throw new Error(`Invalid post timestamp: ${value}`);
  }
  return new Date(time).toISOString();
}

/** Stored row → domain post. Throws on data the domain cannot represent (the panel never writes it). */
export function postFromRow(row: PostRow): Post {
  if (!isPostLocale(row.locale) || !isPostCategory(row.category) || !isPostStatus(row.status)) {
    throw new Error(`Post ${row.id} has an unknown locale, category or status`);
  }
  if (!Array.isArray(row.body) || !isPostImage(row.cover_image)) {
    throw new Error(`Post ${row.id} has a malformed body or cover image`);
  }
  return {
    id: row.id,
    slug: row.slug,
    locale: row.locale,
    translationKey: row.translation_key,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body as PostBlock[],
    category: row.category,
    coverImage: { src: row.cover_image.src, alt: row.cover_image.alt },
    author: row.author,
    publishedAt: isoTimestamp(row.published_at),
    readingMinutes: row.reading_minutes,
    status: row.status,
    ...(row.seo_title !== null && { seoTitle: row.seo_title }),
    ...(row.seo_description !== null && { seoDescription: row.seo_description }),
  };
}

/** Domain post → row to insert or update. */
export function postToRow(post: Post): PostRow {
  return {
    id: post.id,
    slug: post.slug,
    locale: post.locale,
    translation_key: post.translationKey,
    title: post.title,
    excerpt: post.excerpt,
    body: post.body,
    category: post.category,
    cover_image: post.coverImage,
    author: post.author,
    published_at: post.publishedAt,
    reading_minutes: post.readingMinutes,
    status: post.status,
    seo_title: post.seoTitle ?? null,
    seo_description: post.seoDescription ?? null,
  };
}

/** Whether a PostgREST error is a unique violation (`23505`) of the named constraint. */
export function isUniqueViolation(error: unknown, constraint: string): boolean {
  if (typeof error !== "object" || error === null) {
    return false;
  }
  const { code, message, details } = error as { code?: unknown; message?: unknown; details?: unknown };
  return code === "23505" && `${String(message ?? "")} ${String(details ?? "")}`.includes(constraint);
}
