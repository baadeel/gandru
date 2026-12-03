import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogListing } from "@/components/blog/BlogListing";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { primaryCta } from "@/content/navigation";
import { resolveLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { languageLinks, pageMetadata } from "@/i18n/metadata";
import { alternates } from "@/i18n/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  return pageMetadata({
    locale,
    paths: alternates("blog"),
    title: dict.blog.metaTitle,
    description: dict.blog.intro,
    imageAlt: dict.meta.ogImageAlt,
  });
}

/** Blog index of one language: only posts written in it. */
export default async function BlogPage({ params, searchParams }: PageProps<"/[lang]/blog">) {
  const locale = resolveLocale((await params).lang);
  const dict = await getDictionary(locale);
  const cta = primaryCta(locale, dict);
  return (
    <>
      <SiteHeader locale={locale} languageLinks={languageLinks(alternates("blog"))} variant="solid" activeKey="blog" />
      <main id="contenido" className="flex-1">
        {/* Filters and pagination come from the URL, so the listing streams at request time. */}
        <Suspense fallback={<BlogHero locale={locale} dict={dict} />}>
          <BlogListing locale={locale} dict={dict} searchParams={searchParams} />
        </Suspense>

        <section aria-labelledby="caso-titulo" className="bg-surface-sand">
          <div className="site-container flex flex-wrap items-center justify-between gap-6 py-16">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
              <h2 id="caso-titulo" className="text-[28px] font-bold">
                {dict.blog.caseHeading}
              </h2>
              <p>{dict.blog.caseText}</p>
            </div>
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          </div>
        </section>
      </main>
    </>
  );
}
