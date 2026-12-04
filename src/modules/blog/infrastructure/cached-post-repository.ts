import { cacheLife, cacheTag } from "next/cache";
import type { Post, PostLocale } from "../domain/post";
import type { ListPublishedQuery, PostPage, PostRepository } from "../domain/post-repository";
import { publicPostSource } from "./public-post-source";

/** Cache tag of every public post read; panel writes expire it with `updateTag`. */
export const POSTS_CACHE_TAG = "posts";

/*
 * Public reads run inside `'use cache'` so the blog, the home and the sitemap stay prerendered. Each
 * entry lives for hours at most and is expired at once by panel saves (`updateTag(POSTS_CACHE_TAG)`).
 */

async function listPublished(query: ListPublishedQuery): Promise<PostPage> {
  "use cache";
  cacheTag(POSTS_CACHE_TAG);
  cacheLife("hours");
  return publicPostSource().listPublished(query);
}

async function getBySlug(locale: PostLocale, slug: string): Promise<Post | null> {
  "use cache";
  cacheTag(POSTS_CACHE_TAG);
  cacheLife("hours");
  return publicPostSource().getBySlug(locale, slug);
}

async function listRecent(locale: PostLocale, limit: number): Promise<Post[]> {
  "use cache";
  cacheTag(POSTS_CACHE_TAG);
  cacheLife("hours");
  return publicPostSource().listRecent(locale, limit);
}

async function findTranslations(translationKey: string): Promise<Post[]> {
  "use cache";
  cacheTag(POSTS_CACHE_TAG);
  cacheLife("hours");
  return publicPostSource().findTranslations(translationKey);
}

async function getById(id: string): Promise<Post | null> {
  "use cache";
  cacheTag(POSTS_CACHE_TAG);
  cacheLife("hours");
  return publicPostSource().getById(id);
}

async function listAll(): Promise<Post[]> {
  "use cache";
  cacheTag(POSTS_CACHE_TAG);
  cacheLife("hours");
  return publicPostSource().listAll();
}

function readOnly(): never {
  throw new Error("The public post repository is read-only; the panel writes through its own client");
}

/**
 * Read-only, cached view of the public posts. With Supabase, `getById` and `listAll` only see
 * published posts (the anonymous client), like every other public read.
 */
export const cachedPostRepository: PostRepository = {
  listPublished,
  getBySlug,
  listRecent,
  findTranslations,
  getById,
  listAll,
  save: async () => readOnly(),
  delete: async () => readOnly(),
};
