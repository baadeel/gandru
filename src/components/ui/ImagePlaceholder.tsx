import { cn } from "@/lib/cn";

type ImagePlaceholderProps = {
  /** Description of the photo that must replace this box. */
  children: React.ReactNode;
  /** `dashed`: white box with a dashed border, for photos still to be taken. */
  variant?: "sand" | "dashed";
  className?: string;
};

/** Box standing in for a photo or map that does not exist yet (".img" in the mockup). */
export function ImagePlaceholder({ children, variant = "sand", className }: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-card p-4 text-center text-meta",
        variant === "dashed"
          ? "border-2 border-dashed border-border-field bg-surface text-ink-muted"
          : "bg-surface-sand text-ink",
        className,
      )}
    >
      {children}
    </div>
  );
}
