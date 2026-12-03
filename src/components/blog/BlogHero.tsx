import { categoryCopy } from "@/content/blog";
import { format, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { PostCategory } from "@/modules/blog";
import { BlogSearchForm } from "./BlogSearchForm";

type BlogHeroProps = { locale: Locale; dict: Dictionary; category?: PostCategory; query?: string };

/** Sand band with the blog title, topic description and search form. */
export function BlogHero({ locale, dict, category, query }: BlogHeroProps) {
  const topic = category && categoryCopy[locale][category];
  return (
    <section className="bg-surface-sand">
      <div className="site-container flex flex-col items-center gap-7 pt-10 pb-11 text-center">
        <div className="flex max-w-[680px] flex-col items-center gap-3">
          <h1 className="text-[length:clamp(2.5rem,4.6vw,3.75rem)] leading-none font-extrabold tracking-[-0.03em]">
            {topic ? format(dict.blog.categoryTitle, { category: topic.label }) : dict.blog.title}
          </h1>
          <p className="text-lead leading-[1.55] text-ink-muted">{topic ? topic.description : dict.blog.intro}</p>
        </div>
        <BlogSearchForm locale={locale} dict={dict} category={category} query={query} className="w-full max-w-[760px]" />
      </div>
    </section>
  );
}
