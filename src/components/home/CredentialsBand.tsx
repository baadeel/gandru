import { homeContent } from "@/content/home";
import type { Locale } from "@/i18n/config";

/**
 * Trust band under the home hero. A newly qualified engineer competes on fast replies and on the
 * feasibility study before any investment, not on years of experience.
 */
export function CredentialsBand({ locale, label }: { locale: Locale; label: string }) {
  return (
    <section aria-label={label} className="bg-surface-sand">
      <dl className="site-container grid grid-cols-1 gap-y-5 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
        {homeContent[locale].credentials.map((item) => (
          <div key={item.term} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <dt className="text-meta font-semibold text-accent">{item.term}</dt>
            <dd className="mt-1 text-lg leading-snug font-bold">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
