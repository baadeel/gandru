import Image from "next/image";
import Link from "next/link";
import { categoryLabel, postHref } from "@/content/blog";
import { format } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Post } from "@/modules/blog";
import { PostMeta } from "./PostMeta";

type PostCardProps = {
  post: Post;
  showExcerpt?: boolean;
};

/** Article card with photo (".tarjeta" in the mockup). */
export function PostCard({ post, showExcerpt = true }: PostCardProps) {
  return (
    <Link href={postHref(post)} className="group flex flex-col gap-2.5 text-ink no-underline hover:text-ink">
      <span className="relative block h-[200px] overflow-hidden rounded-card">
        <Image
          src={post.coverImage.src}
          alt={post.coverImage.alt}
          fill
          sizes="(min-width: 1240px) 380px, (min-width: 700px) 50vw, 100vw"
          className="object-cover"
        />
      </span>
      <span className="text-meta font-bold text-accent">{categoryLabel(post.locale, post.category)}</span>
      <strong className="font-display text-[22px] leading-[1.25] group-hover:text-accent">{post.title}</strong>
      {showExcerpt && <span className="leading-[1.55] text-ink-muted">{post.excerpt}</span>}
      <PostMeta post={post} />
    </Link>
  );
}

/** Text-only guide card on a sand background (".tarjeta-guia" in the mockup). */
export function GuideCard({ post }: { post: Post }) {
  return (
    <Link
      href={postHref(post)}
      className="group flex flex-col gap-2.5 rounded-card bg-surface-sand p-[26px] text-ink no-underline hover:text-ink"
    >
      <span className="text-meta font-bold text-accent">{categoryLabel(post.locale, post.category)}</span>
      <strong className="font-display text-[23px] leading-[1.25] group-hover:text-accent">{post.title}</strong>
      <span className="leading-[1.55]">{post.excerpt}</span>
      <PostMeta post={post} showDate={false} />
    </Link>
  );
}

/** Wide card with a large photo for the highlighted article. */
export async function FeaturedPostCard({ post }: { post: Post }) {
  const dict = await getDictionary(post.locale);
  return (
    <Link
      href={postHref(post)}
      className="group flex flex-wrap items-center gap-10 text-ink no-underline hover:text-ink"
    >
      <span className="relative block h-[260px] min-w-0 flex-[1_1_520px] overflow-hidden rounded-card md:h-[400px]">
        <Image
          src={post.coverImage.src}
          alt={post.coverImage.alt}
          fill
          sizes="(min-width: 1240px) 680px, 100vw"
          className="object-cover"
        />
      </span>
      <span className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
        <span className="text-meta font-bold text-accent">
          {format(dict.blog.featuredIn, { category: categoryLabel(post.locale, post.category) })}
        </span>
        <strong className="font-display text-[length:clamp(1.75rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.02em] group-hover:text-accent">
          {post.title}
        </strong>
        <span className="text-lg leading-[1.6]">{post.excerpt}</span>
        <PostMeta post={post} />
      </span>
    </Link>
  );
}
