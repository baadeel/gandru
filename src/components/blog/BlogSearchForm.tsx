import Form from "next/form";
import { POST_CATEGORIES, type PostCategory } from "@/modules/blog";
import { cn } from "@/lib/cn";

type BlogSearchFormProps = {
  category?: PostCategory;
  query?: string;
  className?: string;
};

const labelClass = "flex flex-col gap-1.5 text-meta font-bold";
const fieldClass =
  "min-h-11 w-full min-w-0 rounded-md border border-border-field bg-surface px-3 text-base font-normal text-ink";

/** GET search form for the blog: free text plus topic, submitted as `?q=&tema=`. */
export function BlogSearchForm({ category, query, className }: BlogSearchFormProps) {
  return (
    <Form action="/blog" role="search" className={cn("flex flex-wrap items-end gap-3 text-left", className)}>
      <label className={cn(labelClass, "min-w-0 flex-[1_1_240px]")}>
        Buscar en el blog
        <input type="search" name="q" defaultValue={query} className={fieldClass} />
      </label>
      <label className={cn(labelClass, "min-w-0 flex-[0_1_220px]")}>
        Tema
        <select name="tema" defaultValue={category ?? "Todos"} className={fieldClass}>
          <option value="Todos">Todos los temas</option>
          {POST_CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md border-2 border-accent px-[22px] font-semibold text-accent hover:bg-accent-soft active:border-accent-hover active:text-accent-hover"
      >
        Buscar
      </button>
    </Form>
  );
}
