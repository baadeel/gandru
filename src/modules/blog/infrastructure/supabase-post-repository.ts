import type { SupabaseClient } from "@supabase/supabase-js";
import { POST_LOCALES, type Post, type PostLocale } from "../domain/post";
import { pagePublishedPosts } from "../domain/post-query";
import { SlugInUseError, type ListPublishedQuery, type PostPage, type PostRepository } from "../domain/post-repository";
import { isUniqueViolation, POST_COLUMNS, postFromRow, postToRow, type PostRow } from "./post-row";

const SLUG_CONSTRAINT = "posts_locale_slug_key";

type QueryResult = { data: unknown; error: { message: string } | null };

function rowsOrThrow({ data, error }: QueryResult, operation: string): PostRow[] {
  if (error) {
    throw new Error(`Posts ${operation} failed: ${error.message}`);
  }
  return (data ?? []) as PostRow[];
}

/**
 * `public.posts` adapter. What it sees depends on the client: the anonymous client only gets published
 * posts (Row Level Security), the panel's signed-in admin client gets every post and may write.
 */
export class SupabasePostRepository implements PostRepository {
  constructor(private readonly client: SupabaseClient) {}

  private posts() {
    return this.client.from("posts");
  }

  /**
   * Every published post of the locale (and category), then the shared in-process search and paging:
   * keeps the accent-insensitive search identical to the fallback adapter. The blog is small, so
   * fetching one locale's published posts per (cached) listing is cheap.
   */
  async listPublished(query: ListPublishedQuery): Promise<PostPage> {
    let request = this.posts().select(POST_COLUMNS).eq("status", "published").eq("locale", query.locale);
    if (query.category) {
      request = request.eq("category", query.category);
    }
    const rows = rowsOrThrow(await request.order("published_at", { ascending: false }), "listing");
    return pagePublishedPosts(rows.map(postFromRow), query);
  }

  async getBySlug(locale: PostLocale, slug: string): Promise<Post | null> {
    const rows = rowsOrThrow(
      await this.posts().select(POST_COLUMNS).eq("status", "published").eq("locale", locale).eq("slug", slug).limit(1),
      "lookup by slug",
    );
    return rows[0] ? postFromRow(rows[0]) : null;
  }

  async listRecent(locale: PostLocale, limit: number): Promise<Post[]> {
    if (limit < 1) {
      return [];
    }
    const rows = rowsOrThrow(
      await this.posts()
        .select(POST_COLUMNS)
        .eq("status", "published")
        .eq("locale", locale)
        .order("published_at", { ascending: false })
        .limit(limit),
      "recent listing",
    );
    return rows.map(postFromRow);
  }

  async findTranslations(translationKey: string): Promise<Post[]> {
    const rows = rowsOrThrow(
      await this.posts().select(POST_COLUMNS).eq("status", "published").eq("translation_key", translationKey),
      "translations lookup",
    );
    const order = (post: Post) => POST_LOCALES.indexOf(post.locale);
    return rows.map(postFromRow).sort((a, b) => order(a) - order(b));
  }

  async getById(id: string): Promise<Post | null> {
    const rows = rowsOrThrow(await this.posts().select(POST_COLUMNS).eq("id", id).limit(1), "lookup by id");
    return rows[0] ? postFromRow(rows[0]) : null;
  }

  async listAll(): Promise<Post[]> {
    const rows = rowsOrThrow(
      await this.posts().select(POST_COLUMNS).order("published_at", { ascending: false }),
      "full listing",
    );
    return rows.map(postFromRow);
  }

  async save(post: Post): Promise<void> {
    const { error } = await this.posts().upsert(
      { ...postToRow(post), updated_at: new Date().toISOString() },
      { onConflict: "id" },
    );
    if (isUniqueViolation(error, SLUG_CONSTRAINT)) {
      throw new SlugInUseError(post.slug);
    }
    if (error) {
      throw new Error(`Post save failed: ${error.message}`);
    }
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.posts().delete().eq("id", id);
    if (error) {
      throw new Error(`Post delete failed: ${error.message}`);
    }
  }
}
