import { cn } from "@/lib/cn";

type FaqItemProps = {
  question: string;
  answer: string;
  /** Background of the item, e.g. `bg-surface` on sand sections. */
  className?: string;
  /** Type size of the question. */
  questionClassName?: string;
};

/** FAQ disclosure (`<details>`) with a custom chevron instead of the native marker. */
export function FaqItem({ question, answer, className, questionClassName }: FaqItemProps) {
  return (
    <details className={cn("group/faq rounded-lg px-6 py-5", className)}>
      <summary
        className={cn(
          "flex min-h-7 cursor-pointer list-none items-center justify-between gap-4 font-display font-bold [&::-webkit-details-marker]:hidden",
          questionClassName,
        )}
      >
        {question}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6 shrink-0 text-accent transition-transform duration-200 ease-out group-open/faq:rotate-180 motion-reduce:transition-none"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <p className="mt-3 leading-[1.6]">{answer}</p>
    </details>
  );
}
