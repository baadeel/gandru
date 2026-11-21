import { formatPostDate } from "@/content/blog";
import type { Post } from "@/modules/blog";

/** Date and reading time (".meta" in the mockup). */
export function PostMeta({ post, showDate = true }: { post: Post; showDate?: boolean }) {
  return (
    <span className="inline-flex flex-wrap gap-4 text-meta text-ink-muted">
      {showDate && <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>}
      <span>{post.readingMinutes} min de lectura</span>
    </span>
  );
}
