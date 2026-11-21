import { featuredPostSlug, parseBlogSearch, startHereSlugs } from "@/content/blog";
import { getPostRepository, type Post } from "@/modules/blog";
import { BlogHero } from "./BlogHero";
import { FeaturedPostCard, GuideCard, PostCard } from "./PostCard";
import { Pagination } from "./Pagination";

type SearchParams = Record<string, string | string[] | undefined>;

async function editorialPicks(): Promise<{ guides: Post[]; featured: Post | null }> {
  const repository = getPostRepository();
  const [guides, featured] = await Promise.all([
    Promise.all(startHereSlugs.map((slug) => repository.getBySlug(slug))),
    repository.getBySlug(featuredPostSlug),
  ]);
  return { guides: guides.filter((post): post is Post => post !== null), featured };
}

/** Search-param dependent part of /blog; render inside <Suspense>. */
export async function BlogListing({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const { category, query, page } = parseBlogSearch(await searchParams);
  const isLanding = !category && !query && page === 1;
  const [result, picks] = await Promise.all([
    getPostRepository().listPublished({ category, query, page }),
    isLanding ? editorialPicks() : Promise.resolve({ guides: [], featured: null }),
  ]);

  return (
    <>
      <BlogHero category={category} query={query} />

      {picks.guides.length > 0 && (
        <section aria-labelledby="empieza-titulo">
          <div className="site-container flex flex-col gap-7 pt-16 pb-8">
            <div className="flex max-w-[680px] flex-col gap-2">
              <h2 id="empieza-titulo" className="text-[34px] font-extrabold tracking-[-0.02em]">
                Empieza aquí
              </h2>
              <p className="text-lg leading-[1.6]">Tres guías para entender tu finca antes de dar el primer paso.</p>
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
        <section aria-label="Artículo destacado" className="site-container pt-18 pb-6">
          <FeaturedPostCard post={picks.featured} />
        </section>
      )}

      <section aria-labelledby="ultimos-titulo" className="site-container flex flex-col gap-7 py-16">
        <h2 id="ultimos-titulo" className="text-[34px] font-extrabold tracking-[-0.02em]">
          Últimos artículos
        </h2>
        {result.items.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-x-7 gap-y-12">
            {result.items.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-lg text-ink-muted">No hay artículos que coincidan con tu búsqueda.</p>
        )}
      </section>

      <Pagination page={page} totalPages={result.totalPages} search={{ category, query }} />
    </>
  );
}
