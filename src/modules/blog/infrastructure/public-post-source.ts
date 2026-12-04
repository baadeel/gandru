import { seedPosts } from "@/content/posts";
import { getPublicSupabaseClient } from "@/lib/supabase/public-client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { PostRepository } from "../domain/post-repository";
import { InMemoryPostRepository } from "./in-memory-post-repository";
import { SupabasePostRepository } from "./supabase-post-repository";

let fallback: InMemoryPostRepository | undefined;

/** The process-wide in-memory sample posts, used whenever Supabase is not configured. */
export function fallbackPostRepository(): PostRepository {
  fallback ??= new InMemoryPostRepository(seedPosts);
  return fallback;
}

/**
 * Where public reads come from: Supabase through the anonymous client (published posts only), or,
 * when Supabase is not configured, the in-memory sample posts.
 */
export function publicPostSource(): PostRepository {
  if (isSupabaseConfigured()) {
    return new SupabasePostRepository(getPublicSupabaseClient());
  }
  return fallbackPostRepository();
}
