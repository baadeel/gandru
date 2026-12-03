import { featuredPostKey, parseBlogSearch, startHereKeys } from "@/content/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getPostRepository, type Post } from "@/modules/blog";
import { BlogHero } from "./BlogHero";
import { FeaturedPostCard, GuideCard, PostCard } from "./PostCard";
import { Pagination } from "./Pagination";

type SearchParams = Record<string, string | string[] | undefined>;

/** The version in `locale` of the post with this translation key, if it is published. */
async function inLocale(locale: Locale, translationKey: string): Promise<Post | null> {
  const translations = await getPostRepository().findTranslations(translationKey);
  return translations.find((post) => post.locale === locale) ?? null;
}

/** Editorial picks (by translation key), each in the page's language when it exists there. */
async function editorialPicks(locale: Locale): Promise<{ guides: Post[]; featured: Post | null }> {
  const [guides, featured] = await Promise.all([
    Promise.all(startHereKeys.map((key) => inLocale(locale, key))),
    inLocale(locale, featuredPostKey),
  ]);
  return { guides: guides.filter((post): post is Post => post !== null), featured };
}

type BlogListingProps = { locale: Locale; dict: Dictionary; searchParams: Promise<SearchParams> };

/** Search-param dependent part of the blog index; render inside <Suspense>. Lists only posts in `locale`. */
export async function BlogListing({ locale, dict, searchParams }: BlogListingProps) {
  const { category, query, page } = parseBlogSearch(locale, await searchParams);
  const isLanding = !category && !query && page === 1;
  const [result, picks] = await Promise.all([
    getPostRepository().listPublished({ locale, category, query, page }),
    isLanding ? editorialPicks(locale) : Promise.resolve({ guides: [], featured: null }),
  ]);

  return (
    <>
      <BlogHero locale={locale} dict={dict} category={category} query={query} />

      {picks.guides.length > 0 && (
        <section aria-labelledby="empieza-titulo">
          <div className="site-container flex flex-col gap-7 pt-16 pb-8">
            <div className="flex max-w-[680px] flex-col gap-2">
              <h2 id="empieza-titulo" className="text-[34px] font-extrabold tracking-[-0.02em]">
                {dict.blog.startHereHeading}
              </h2>
              <p className="text-lg leading-[1.6]">{dict.blog.startHereIntro}</p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
              {picks.guides.map((post) => (
                <GuideCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {picks.featured && (
        <section aria-label={dict.blog.featuredLabel} className="site-container pt-18 pb-6">
          <FeaturedPostCard post={picks.featured} />
        </section>
      )}

      <section aria-labelledby="ultimos-titulo" className="site-container flex flex-col gap-7 py-16">
        <h2 id="ultimos-titulo" className="text-[34px] font-extrabold tracking-[-0.02em]">
          {dict.blog.latestHeading}
        </h2>
        {result.items.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-x-7 gap-y-12">
            {result.items.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-lg text-ink-muted">{dict.blog.empty}</p>
        )}
      </section>

      <Pagination
        locale={locale}
        page={page}
        totalPages={result.totalPages}
        search={{ category, query }}
        labels={{ navigation: dict.blog.paginationLabel, previous: dict.blog.previous, next: dict.blog.next }}
      />
    </>
  );
}
