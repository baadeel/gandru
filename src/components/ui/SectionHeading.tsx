import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/** Section title (h2) used across page bands: 34px → 48px, extra bold. */
export function SectionHeading({ id, className, children }: SectionHeadingProps) {
  return (
    <h2 id={id} className={cn("text-section font-extrabold tracking-[-0.02em]", className)}>
      {children}
    </h2>
  );
}
