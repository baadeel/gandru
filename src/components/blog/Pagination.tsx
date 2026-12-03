import Link from "next/link";
import { blogHref, type BlogSearch } from "@/content/blog";
import { cn } from "@/lib/cn";

type PaginationProps = {
  page: number;
  totalPages: number;
  /** Current filters, kept on every page link. */
  search: Omit<BlogSearch, "page">;
};

const itemClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border px-3.5 font-semibold no-underline transition-colors duration-150 ease-out-strong motion-reduce:transition-none";
/** Links to other pages: quiet toba outline, soft toba fill on hover. */
const linkClass = "border-border bg-surface text-accent hover:border-accent hover:bg-accent-soft hover:text-accent";

export function Pagination({ page, totalPages, search }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const edge = (label: string, target: number, enabled: boolean) =>
    enabled ? (
      <Link href={blogHref({ ...search, page: target })} className={cn(itemClass, linkClass)}>
        {label}
      </Link>
    ) : (
      <span aria-disabled="true" className={cn(itemClass, "border-border text-disabled-ink")}>
        {label}
      </span>
    );

  return (
    <nav aria-label="Paginación" className="site-container flex flex-wrap justify-center gap-2 pb-22">
      {edge("Anterior", page - 1, page > 1)}
      {pages.map((number) => (
        <Link
          key={number}
          href={blogHref({ ...search, page: number })}
          aria-current={number === page ? "page" : undefined}
          className={cn(
            itemClass,
            number === page ? "border-brand bg-brand text-on-dark hover:bg-brand-hover hover:text-on-dark" : linkClass,
          )}
        >
          {number}
        </Link>
      ))}
      {edge("Siguiente", page + 1, page < totalPages)}
    </nav>
  );
}
