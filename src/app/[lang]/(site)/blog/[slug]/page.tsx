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
import { blogHref, categoryLabel, postAlternates, postHref } from "@/content/blog";
import { primaryCta } from "@/content/navigation";
import { site } from "@/content/site";
import { format, resolveLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks, pageMetadata } from "@/i18n/metadata";
import { href } from "@/i18n/routes";
import { getPostRepository, type Post } from "@/modules/blog";

/**
 * Never a real slug (slugs have no underscores): stands in when a language has no published post yet,
 * because Cache Components needs at least one param to validate the route. It renders the not-found UI.
 */
const PLACEHOLDER_SLUG = "__sin-articulos__";

/** Each language prerenders its own published posts; posts published later render on first visit. */
export async function generateStaticParams({ params }: { params: { lang: string } }) {
  const locale = resolveLocale(params.lang);
  const posts = await getPostRepository().listAll();
  const slugs = posts
    .filter((post) => post.status === "published" && post.locale === locale)
    .map((post) => ({ slug: post.slug }));
  return slugs.length > 0 ? slugs : [{ slug: PLACEHOLDER_SLUG }];
}

/** The post in `locale` with this slug, plus the paths of every published translation (itself included). */
async function loadPost(locale: Locale, slug: string) {
  const repository = getPostRepository();
  const post = await repository.getBySlug(locale, slug);
  if (!post) {
    return null;
  }
  const paths = postAlternates(await repository.findTranslations(post.translationKey));
  return { post, paths };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const loaded = await loadPost(locale, slug);
  if (!loaded) {
    return {};
  }
  const { post, paths } = loaded;
  return pageMetadata({
    locale,
    // hreflang only for the languages this post exists in (x-default only when there is a Spanish one).
    paths,
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    imageAlt: post.coverImage.alt,
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage.src, alt: post.coverImage.alt }],
    },
  });
}

async function relatedPosts(post: Post): Promise<Post[]> {
  const { items } = await getPostRepository().listPublished({ locale: post.locale, category: post.category, pageSize: 4 });
  return items.filter((item) => item.id !== post.id).slice(0, 3);
}

function Avatar({ size, label }: { size: "sm" | "lg"; label: string }) {
  return (
    <span
      aria-hidden="true"
      className={`flex flex-none items-center justify-center rounded-full bg-surface-sand text-xs ${size === "sm" ? "size-12" : "size-22"}`}
    >
      {label}
    </span>
  );
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const locale = resolveLocale(lang);
  const loaded = await loadPost(locale, slug);
  if (!loaded) {
    notFound();
  }
  const { post, paths } = loaded;
  const [dict, related] = await Promise.all([getDictionary(locale), relatedPosts(post)]);
  const categoryHref = blogHref(locale, { category: post.category });
  const category = categoryLabel(locale, post.category);
  const cta = primaryCta(locale, dict);

  return (
    <>
      <SiteHeader
        locale={locale}
        // Untranslated posts switch to the other language's blog index.
        languageLinks={languageLinks(paths, (target) => href(target, "blog"))}
        variant="solid"
        activeKey="blog"
      />
      <main id="contenido" className="flex-1">
        <section className="bg-surface-sand">
          <div className="site-container flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pt-3 pb-7">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-1.5">
              <Link
                href={href(locale, "blog")}
                className="font-display text-[26px] font-extrabold tracking-[-0.02em] text-ink no-underline"
              >
                {dict.blog.title}
              </Link>
              <p className="text-ink-muted">{dict.blog.intro}</p>
            </div>
            <BlogSearchForm locale={locale} dict={dict} category={post.category} className="min-w-0 flex-[0_1_620px]" />
          </div>
        </section>

        <Breadcrumb
          className="site-container pt-7"
          label={dict.common.breadcrumbLabel}
          items={[
            { label: dict.common.home, href: href(locale, "home") },
            { label: dict.blog.title, href: href(locale, "blog") },
            { label: category, href: categoryHref },
          ]}
        />

        <article>
          <header className="site-container flex flex-col gap-[18px] pt-10">
            <div className="flex max-w-[760px] flex-col gap-[18px] lg:max-w-[880px]">
              <Link href={categoryHref} className="self-start text-meta font-bold text-accent no-underline">
                {category}
              </Link>
              <h1 className="text-[length:clamp(2.125rem,4vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
                {post.title}
              </h1>
              <p className="text-xl leading-[1.6] text-ink-muted">{post.excerpt}</p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Avatar size="sm" label={dict.post.avatarPlaceholder} />
                <span>
                  <strong>{format(dict.post.authorLine, { author: post.author, role: dict.common.engineerRole })}</strong>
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
              <PostBody blocks={post.body} summaryHeading={dict.post.summaryHeading} />

              <div id="autor" className="mt-6 flex flex-wrap items-center gap-5 border-t border-border py-6">
                <Avatar size="lg" label={dict.post.avatarPlaceholder} />
                <span className="flex min-w-0 flex-[1_1_360px] flex-col gap-1">
                  <strong className="font-display text-xl">{post.author}</strong>
                  <span>
                    {format(dict.post.authorLicensed, { role: dict.common.engineerRole, number: site.licenseNumber })}
                  </span>
                  <span className="text-ink-muted">{dict.post.bioPlaceholder}</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-5 rounded-card bg-surface-sand p-7">
                <span className="min-w-0 flex-[1_1_300px]">{dict.post.ctaText}</span>
                <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
              </div>

              <ShareLinks
                url={`${site.url}${postHref(post)}`}
                title={post.title}
                labels={{
                  share: dict.post.share,
                  whatsapp: dict.post.shareWhatsapp,
                  facebook: dict.post.shareFacebook,
                  copy: dict.post.copyLink,
                  copied: dict.post.linkCopied,
                }}
              />
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <div className="bg-surface-sand">
            <section aria-labelledby="relacionados-titulo" className="site-container flex flex-col gap-7 pt-20 pb-24">
              <h2 id="relacionados-titulo" className="text-[34px] font-extrabold tracking-[-0.02em]">
                {format(dict.post.relatedHeading, { category })}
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
