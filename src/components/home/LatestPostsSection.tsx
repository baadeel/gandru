import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { categoryLabel, formatPostDate, postHref } from "@/content/blog";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { getPostRepository } from "@/modules/blog";

export async function LatestPostsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  if (!site.features.homeLatestPosts) {
    return null;
  }
  const posts = await getPostRepository().listRecent(locale, 3);
  if (posts.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="blog-titulo">
      <div className="site-container flex flex-col gap-9 py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="blog-titulo">{dict.home.latestPostsHeading}</SectionHeading>
          <TextLink href={href(locale, "blog")}>{dict.home.latestPostsLink}</TextLink>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-7">
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={postHref(post)} className="flex flex-col gap-2.5 text-ink no-underline">
                <span className="relative block h-[210px] overflow-hidden rounded-card">
                  <Image
                    src={post.coverImage.src}
                    alt={post.coverImage.alt}
                    fill
                    sizes="(min-width: 1240px) 375px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </span>
                <span className="font-bold text-accent">{categoryLabel(locale, post.category)}</span>
                <strong className="font-display text-[22px] leading-tight">{post.title}</strong>
                <time dateTime={post.publishedAt} className="text-ink-muted">
                  {formatPostDate(locale, post.publishedAt)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
