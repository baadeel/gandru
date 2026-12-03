import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/** Section title (h2) used across page bands: 34px → 48px, extra bold, tight balanced lines when it wraps. */
export function SectionHeading({ id, className, children }: SectionHeadingProps) {
  return (
    <h2 id={id} className={cn("text-section font-extrabold tracking-[-0.02em] text-balance", className)}>
      {children}
    </h2>
  );
}
