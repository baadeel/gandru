import { ButtonLink } from "@/components/ui/ButtonLink";
import { primaryCta } from "@/content/navigation";

/** Dark closing band with a heading and the primary call to action. */
export function CtaBand({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="on-dark bg-surface-dark text-on-dark">
      <div className="site-container flex flex-wrap items-center justify-between gap-8 py-20 md:py-24">
        <h2
          id={id}
          className="min-w-0 flex-[1_1_520px] text-[length:clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-[-0.02em]"
        >
          {children}
        </h2>
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </div>
    </section>
  );
}
