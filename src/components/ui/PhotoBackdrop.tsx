import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoBackdropProps = {
  src: string;
  alt: string;
  /** Tailwind background class for the dark overlay, e.g. `bg-surface-dark/50`. */
  overlayClassName: string;
  sizes?: string;
  /** Load eagerly with high priority (above-the-fold photos). */
  eager?: boolean;
};

/**
 * Full-bleed photo with a picón overlay so white text stays readable.
 * The parent must be `relative` and `overflow-hidden` when rounded.
 */
export function PhotoBackdrop({ src, alt, overlayClassName, sizes = "100vw", eager }: PhotoBackdropProps) {
  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
      <div aria-hidden="true" className={cn("absolute inset-0", overlayClassName)} />
    </>
  );
}
