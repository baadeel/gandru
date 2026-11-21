import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogSearchForm } from "@/components/blog/BlogSearchForm";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";
import { PostMeta } from "@/components/blog/PostMeta";
import { ShareLinks } from "@/components/blog/ShareLinks";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { blogHref, blogIntro } from "@/content/blog";
import { primaryCta } from "@/content/navigation";
import { postHref } from "@/content/posts";
import { site } from "@/content/site";
import { getPostRepository, type Post } from "@/modules/blog";

export async function generateStaticParams() {
  const posts = await getPostRepository().listAll();
  return posts.filter((post) => post.status === "published").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostRepository().getBySlug(slug);
  if (!post) {
    return {};
  }
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    openGraph: { type: "article", publishedTime: post.publishedAt, images: [post.coverImage.src] },
  };
}

async function relatedPosts(post: Post): Promise<Post[]> {
  const { items } = await getPostRepository().listPublished({ category: post.category, pageSize: 4 });
  return items.filter((item) => item.id !== post.id).slice(0, 3);
}

function Avatar({ size }: { size: "sm" | "lg" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex flex-none items-center justify-center rounded-full bg-surface-sand text-xs ${size === "sm" ? "size-12" : "size-22"}`}
    >
      foto
    </span>
  );
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPostRepository().getBySlug(slug);
  if (!post) {
    notFound();
  }
  const related = await relatedPosts(post);
  const categoryHref = blogHref({ category: post.category });

  return (
    <>
      <SiteHeader variant="solid" activeKey="blog" />
      <main id="contenido" className="flex-1">
        <section className="bg-surface-sand">
          <div className="site-container flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pt-3 pb-7">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-1.5">
              <Link href="/blog" className="font-display text-[26px] font-extrabold tracking-[-0.02em] text-ink no-underline">
                Blog
              </Link>
              <p className="text-ink-muted">{blogIntro}</p>
            </div>
            <BlogSearchForm category={post.category} className="min-w-0 flex-[0_1_620px]" />
          </div>
        </section>

        <Breadcrumb
          className="site-container pt-7"
          items={[
            { label: "Inicio", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.category, href: categoryHref },
          ]}
        />

        <article>
          <header className="site-container flex flex-col gap-[18px] pt-10">
            <div className="flex max-w-[760px] flex-col gap-[18px] lg:max-w-[880px]">
              <Link href={categoryHref} className="self-start text-meta font-bold text-accent no-underline">
                {post.category}
              </Link>
              <h1 className="text-[length:clamp(2.125rem,4vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
                {post.title}
              </h1>
              <p className="text-xl leading-[1.6] text-ink-muted">{post.excerpt}</p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Avatar size="sm" />
                <span>
                  <strong>
                    {post.author}, {site.engineerRole}
                  </strong>
                  <br />
                  <PostMeta post={post} />
                </span>
              </div>
            </div>
            <span className="relative mt-4 block h-[280px] overflow-hidden rounded-card md:h-[460px]">
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                fill
                sizes="(min-width: 1240px) 1176px, 100vw"
                className="object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </span>
          </header>

          <div className="site-container pt-14 pb-22">
            <div className="flex max-w-[680px] flex-col gap-[18px] text-lg leading-[1.65]">
              <PostBody blocks={post.body} />

              <div id="autor" className="mt-6 flex flex-wrap items-center gap-5 border-t border-border py-6">
                <Avatar size="lg" />
                <span className="flex min-w-0 flex-[1_1_360px] flex-col gap-1">
                  <strong className="font-display text-xl">{post.author}</strong>
                  <span>
                    {site.engineerRole} colegiado nº {site.licenseNumber}
                  </span>
                  <span className="text-ink-muted">[Bio corta, 1 o 2 líneas]</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-surface-sand p-7">
                <span className="min-w-0 flex-[1_1_300px]">
                  ¿Te encuentras en esta situación con tu finca? Te digo si es viable antes de que inviertas.
                </span>
                <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              </div>

              <ShareLinks url={`${site.url}${postHref(post.slug)}`} title={post.title} />
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <div className="bg-surface-sand">
            <section aria-labelledby="relacionados-titulo" className="site-container flex flex-col gap-7 pt-20 pb-24">
              <h2 id="relacionados-titulo" className="text-[34px] font-extrabold tracking-[-0.02em]">
                Más sobre {post.category}
              </h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-7">
                {related.map((item) => (
                  <PostCard key={item.id} post={item} showExcerpt={false} />
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </>
  );
}
