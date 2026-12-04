import type { Post } from "./post";
import { DEFAULT_PAGE_SIZE, type ListPublishedQuery, type PostPage } from "./post-repository";

/** Lowercases and strips diacritics so "Almacén" matches "almacen". */
export function normalizeSearchText(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function newestFirst(a: Post, b: Post): number {
  return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
}

function positiveInteger(value: number | undefined, fallback: number): number {
  return value !== undefined && Number.isInteger(value) && value >= 1 ? value : fallback;
}

/**
 * The `listPublished` page for `query` out of `posts` (already the published ones): filters by
 * locale, category and free text (case and accent insensitive, on title and excerpt), sorts newest
 * first and slices the page. Shared by every adapter so they all search the same way.
 */
export function pagePublishedPosts(posts: Post[], query: ListPublishedQuery): PostPage {
  const page = positiveInteger(query.page, 1);
  const pageSize = positiveInteger(query.pageSize, DEFAULT_PAGE_SIZE);
  const text = query.query ? normalizeSearchText(query.query.trim()) : "";

  const matches = posts
    .filter(
      (post) =>
        post.locale === query.locale &&
        (!query.category || post.category === query.category) &&
        (!text || normalizeSearchText(`${post.title} ${post.excerpt}`).includes(text)),
    )
    .sort(newestFirst);
  const start = (page - 1) * pageSize;

  return {
    items: matches.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems: matches.length,
    totalPages: Math.ceil(matches.length / pageSize),
  };
}
