import { ButtonLink } from "@/components/ui/ButtonLink";

/**
 * Closing band with a heading and the primary call to action. Sand ("jable")
 * with a toba top rule so it never merges with the dark footer below it.
 */
export function CtaBand({ id, cta, children }: { id: string; cta: { href: string; label: string }; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t-6 border-t-brand bg-surface-sand text-ink">
      <div className="site-container flex flex-wrap items-center justify-between gap-8 py-20 md:py-24">
        <h2
          id={id}
          className="min-w-0 flex-[1_1_520px] text-[length:clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-[-0.02em]"
        >
          {children}
        </h2>
        <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
      </div>
    </section>
  );
}
