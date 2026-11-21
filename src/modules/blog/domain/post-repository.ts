import type { Post, PostCategory } from "./post";

export type ListPublishedQuery = {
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
 * `listRecent`) only ever return published posts, newest first.
 * `getById`, `listAll`, `save` and `delete` serve the blog panel.
 */
export interface PostRepository {
  listPublished(query?: ListPublishedQuery): Promise<PostPage>;
  /** The published post with this slug, or `null`. */
  getBySlug(slug: string): Promise<Post | null>;
  listRecent(limit: number): Promise<Post[]>;
  /** The post with this id whatever its status, or `null`. */
  getById(id: string): Promise<Post | null>;
  /** Every post, drafts included, newest first. */
  listAll(): Promise<Post[]>;
  /** Inserts or replaces the post with the same id. Rejects a slug used by another post. */
  save(post: Post): Promise<void>;
  delete(id: string): Promise<void>;
}
