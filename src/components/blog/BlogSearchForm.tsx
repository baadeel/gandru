import Form from "next/form";
import { blogSearchParamNames, categoryCopy } from "@/content/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { href } from "@/i18n/routes";
import { POST_CATEGORIES, type PostCategory } from "@/modules/blog";
import { cn } from "@/lib/cn";

type BlogSearchFormProps = {
  locale: Locale;
  dict: Dictionary;
  category?: PostCategory;
  query?: string;
  className?: string;
};

const labelClass = "flex flex-col gap-1.5 text-meta font-bold";
const fieldClass =
  "min-h-11 w-full min-w-0 rounded-md border border-border-field bg-surface px-3 text-base font-normal text-ink";

/** GET search form for the blog of one language: free text plus topic, with that language's parameter names. */
export function BlogSearchForm({ locale, dict, category, query, className }: BlogSearchFormProps) {
  const names = blogSearchParamNames(locale);
  return (
    <Form action={href(locale, "blog")} role="search" className={cn("flex flex-wrap items-end gap-3 text-left", className)}>
      <label className={cn(labelClass, "min-w-0 flex-[1_1_240px]")}>
        {dict.blog.searchLabel}
        <input type="search" name={names.query} defaultValue={query} className={fieldClass} />
      </label>
      <label className={cn(labelClass, "min-w-0 flex-[0_1_220px]")}>
        {dict.blog.topicLabel}
        <select name={names.topic} defaultValue={category ? categoryCopy[locale][category].slug : ""} className={fieldClass}>
          <option value="">{dict.blog.allTopics}</option>
          {POST_CATEGORIES.map((item) => (
            <option key={item} value={categoryCopy[locale][item].slug}>
              {categoryCopy[locale][item].label}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border-2 border-accent px-[22px] font-semibold text-accent hover:bg-accent-soft active:border-accent-hover active:text-accent-hover"
      >
        {dict.blog.searchSubmit}
      </button>
    </Form>
  );
}
