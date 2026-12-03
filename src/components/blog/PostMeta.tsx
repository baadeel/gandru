import { formatPostDate } from "@/content/blog";
import { format } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Post } from "@/modules/blog";

/** Date and reading time (".meta" in the mockup), in the post's language. */
export async function PostMeta({ post, showDate = true }: { post: Post; showDate?: boolean }) {
  const dict = await getDictionary(post.locale);
  return (
    <span className="inline-flex flex-wrap gap-4 text-meta text-ink-muted">
      {showDate && <time dateTime={post.publishedAt}>{formatPostDate(post.locale, post.publishedAt)}</time>}
      <span>{format(dict.blog.readingTime, { minutes: post.readingMinutes })}</span>
    </span>
  );
}
