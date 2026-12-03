import { POST_LOCALES, type Post, type PostLocale } from "../domain/post";
import {
  DEFAULT_PAGE_SIZE,
  type ListPublishedQuery,
  type PostPage,
  type PostRepository,
} from "../domain/post-repository";

/** Lowercases and strips diacritics so "Almacén" matches "almacen". */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function newestFirst(a: Post, b: Post): number {
  return Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
}

function positiveInteger(value: number | undefined, fallback: number): number {
  return value !== undefined && Number.isInteger(value) && value >= 1 ? value : fallback;
}

/**
 * Process-local adapter used until the database adapter exists.
 * Stores and returns copies so callers cannot mutate its state.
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
    const page = positiveInteger(query.page, 1);
    const pageSize = positiveInteger(query.pageSize, DEFAULT_PAGE_SIZE);
    const text = query.query ? normalize(query.query.trim()) : "";

    const matches = this.published(query.locale).filter(
      (post) =>
        (!query.category || post.category === query.category) &&
        (!text || normalize(`${post.title} ${post.excerpt}`).includes(text)),
    );
    const start = (page - 1) * pageSize;

    return {
      items: structuredClone(matches.slice(start, start + pageSize)),
      page,
      pageSize,
      totalItems: matches.length,
      totalPages: Math.ceil(matches.length / pageSize),
    };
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
      throw new Error(`Slug already in use: ${post.slug}`);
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
