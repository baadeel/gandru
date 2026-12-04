import type { SupabaseClient } from "@supabase/supabase-js";
import type { PostRepository } from "./domain/post-repository";
import { cachedPostRepository } from "./infrastructure/cached-post-repository";
import { fallbackPostRepository } from "./infrastructure/public-post-source";
import { SupabasePostRepository } from "./infrastructure/supabase-post-repository";

export * from "./application/post-form";
export * from "./application/save-post";
export * from "./domain/post";
export * from "./domain/post-body-text";
export * from "./domain/post-repository";
export * from "./domain/slug";
export { POSTS_CACHE_TAG } from "./infrastructure/cached-post-repository";

/*
 * Composition point for blog storage: the only place that chooses adapters.
 * - Public pages read through a cached, read-only repository backed by Supabase (anonymous client)
 *   or, when Supabase is not configured, by the in-memory sample posts.
 * - The panel reads and writes through the signed-in admin's client, never cached.
 */

/** Public, cached, read-only posts (published only). */
export function getPostRepository(): PostRepository {
  return cachedPostRepository;
}

/**
 * Every post, drafts included, through the panel's signed-in client (Row Level Security applies).
 * Without a client (Supabase not configured) it is the in-memory sample posts.
 */
export function getPanelPostRepository(client?: SupabaseClient): PostRepository {
  return client ? new SupabasePostRepository(client) : fallbackPostRepository();
}
