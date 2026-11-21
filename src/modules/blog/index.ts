import { seedPosts } from "@/content/posts";
import type { PostRepository } from "./domain/post-repository";
import { InMemoryPostRepository } from "./infrastructure/in-memory-post-repository";

export * from "./application/post-form";
export * from "./application/save-post";
export * from "./domain/post";
export * from "./domain/post-body-text";
export * from "./domain/post-repository";
export * from "./domain/slug";

let repository: PostRepository | undefined;

/**
 * Composition point for blog storage: the only place that chooses the adapter.
 * Swap the in-memory adapter for the database one here.
 */
export function getPostRepository(): PostRepository {
  repository ??= new InMemoryPostRepository(seedPosts);
  return repository;
}
