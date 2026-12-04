import { POST_LOCALES, type Post, type PostLocale } from "../domain/post";
import { newestFirst, pagePublishedPosts } from "../domain/post-query";
import { SlugInUseError, type ListPublishedQuery, type PostPage, type PostRepository } from "../domain/post-repository";

/**
 * Process-local adapter: the fallback when Supabase is not configured (tests, local builds), seeded
 * with the sample posts. Stores and returns copies so callers cannot mutate its state.
 */
export class InMemoryPostRepository implements PostRepository {
  private posts: Post[];

  constructor(seed: Post[] = []) {
    this.posts = structuredClone(seed);
  }

  private published(locale?: PostLocale): Post[] {
    return this.posts
      .filter((post) => post.status === "published" && (!locale || post.locale === locale))
      .sort(newestFirst);
  }

  async listPublished(query: ListPublishedQuery): Promise<PostPage> {
    return structuredClone(pagePublishedPosts(this.published(query.locale), query));
  }

  async getBySlug(locale: PostLocale, slug: string): Promise<Post | null> {
    const post = this.published(locale).find((item) => item.slug === slug);
    return post ? structuredClone(post) : null;
  }

  async listRecent(locale: PostLocale, limit: number): Promise<Post[]> {
    return structuredClone(this.published(locale).slice(0, Math.max(0, limit)));
  }

  async findTranslations(translationKey: string): Promise<Post[]> {
    const order = (post: Post) => POST_LOCALES.indexOf(post.locale);
    const matches = this.published().filter((post) => post.translationKey === translationKey);
    return structuredClone(matches.sort((a, b) => order(a) - order(b)));
  }

  async getById(id: string): Promise<Post | null> {
    const post = this.posts.find((item) => item.id === id);
    return post ? structuredClone(post) : null;
  }

  async listAll(): Promise<Post[]> {
    return structuredClone([...this.posts].sort(newestFirst));
  }

  async save(post: Post): Promise<void> {
    if (this.posts.some((item) => item.locale === post.locale && item.slug === post.slug && item.id !== post.id)) {
      throw new SlugInUseError(post.slug);
    }
    const copy = structuredClone(post);
    const index = this.posts.findIndex((item) => item.id === post.id);
    if (index === -1) {
      this.posts.push(copy);
    } else {
      this.posts[index] = copy;
    }
  }

  async delete(id: string): Promise<void> {
    this.posts = this.posts.filter((post) => post.id !== id);
  }
}
