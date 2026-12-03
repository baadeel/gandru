import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { formatPostDate } from "@/content/blog";
import { postHref } from "@/content/posts";
import { site } from "@/content/site";
import { getPostRepository } from "@/modules/blog";

export async function LatestPostsSection() {
  if (!site.features.homeLatestPosts) {
    return null;
  }
  const posts = await getPostRepository().listRecent(3);
  if (posts.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="blog-titulo">
      <div className="site-container flex flex-col gap-9 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="blog-titulo">Del blog</SectionHeading>
          <TextLink href="/blog">Ver todos los artículos</TextLink>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-7">
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={postHref(post.slug)} className="flex flex-col gap-2.5 text-ink no-underline">
                <span className="relative block h-[210px] overflow-hidden rounded-card">
                  <Image
                    src={post.coverImage.src}
                    alt={post.coverImage.alt}
                    fill
                    sizes="(min-width: 1240px) 375px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </span>
                <span className="font-bold text-accent">{post.category}</span>
                <strong className="font-display text-[22px] leading-tight">{post.title}</strong>
                <time dateTime={post.publishedAt} className="text-ink-muted">
                  {formatPostDate(post.publishedAt)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
