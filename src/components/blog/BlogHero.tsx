import { blogIntro, categoryDescriptions } from "@/content/blog";
import type { PostCategory } from "@/modules/blog";
import { BlogSearchForm } from "./BlogSearchForm";

/** Sand band with the blog title, topic description and search form. */
export function BlogHero({ category, query }: { category?: PostCategory; query?: string }) {
  return (
    <section className="bg-surface-sand">
      <div className="site-container flex flex-col items-center gap-7 pt-10 pb-11 text-center">
        <div className="flex max-w-[680px] flex-col items-center gap-3">
          <h1 className="text-[length:clamp(2.5rem,4.6vw,3.75rem)] leading-none font-extrabold tracking-[-0.03em]">
            {category ? `Blog: ${category}` : "Blog"}
          </h1>
          <p className="text-lead leading-[1.55] text-ink-muted">
            {category ? categoryDescriptions[category] : blogIntro}
          </p>
        </div>
        <BlogSearchForm category={category} query={query} className="w-full max-w-[760px]" />
      </div>
    </section>
  );
}
