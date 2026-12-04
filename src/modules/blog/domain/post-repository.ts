import type { Post, PostCategory, PostLocale } from "./post";

export type ListPublishedQuery = {
  /** Only posts written in this language. */
  locale: PostLocale;
  category?: PostCategory;
  /** Free text matched against title and excerpt (case and accent insensitive). */
  query?: string;
  /** 1-based page number. Defaults to 1. */
  page?: number;
  /** Defaults to {@link DEFAULT_PAGE_SIZE}. */
  pageSize?: number;
};

export const DEFAULT_PAGE_SIZE = 6;

export type PostPage = {
  items: Post[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};

/**
 * Port for blog post storage. Public reads (`listPublished`, `getBySlug`,
 * `listRecent`, `findTranslations`) only ever return published posts; the first
 * three are scoped to one locale and sorted newest first.
 * `getById`, `listAll`, `save` and `delete` serve the blog panel.
 */
export interface PostRepository {
  listPublished(query: ListPublishedQuery): Promise<PostPage>;
  /** The published post with this slug in this locale, or `null`. */
  getBySlug(locale: PostLocale, slug: string): Promise<Post | null>;
  listRecent(locale: PostLocale, limit: number): Promise<Post[]>;
  /** Published posts sharing this translation key (the post and its translations), in locale order. */
  findTranslations(translationKey: string): Promise<Post[]>;
  /** The post with this id whatever its status, or `null`. */
  getById(id: string): Promise<Post | null>;
  /** Every post, drafts included, newest first. */
  listAll(): Promise<Post[]>;
  /**
   * Inserts or replaces the post with the same id. Rejects with {@link SlugInUseError} a slug used by
   * another post of the same locale.
   */
  save(post: Post): Promise<void>;
  delete(id: string): Promise<void>;
}

/** A post of the same locale already uses this slug (slugs are unique per locale). */
export class SlugInUseError extends Error {
  constructor(slug: string) {
    super(`Slug already in use: ${slug}`);
    this.name = "SlugInUseError";
  }
}
