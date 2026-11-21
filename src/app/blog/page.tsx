import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogListing } from "@/components/blog/BlogListing";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { blogIntro } from "@/content/blog";
import { primaryCta } from "@/content/navigation";

export const metadata: Metadata = {
  title: "Blog",
  description: blogIntro,
};

export default function BlogPage({ searchParams }: PageProps<"/blog">) {
  return (
    <>
      <SiteHeader variant="solid" activeKey="blog" />
      <main id="contenido" className="flex-1">
        {/* Filters and pagination come from the URL, so the listing streams at request time. */}
        <Suspense fallback={<BlogHero />}>
          <BlogListing searchParams={searchParams} />
        </Suspense>

        <section aria-labelledby="caso-titulo" className="bg-surface-sand">
          <div className="site-container flex flex-wrap items-center justify-between gap-6 py-16">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
              <h2 id="caso-titulo" className="text-[28px] font-bold">
                ¿Tienes un caso concreto?
              </h2>
              <p>Cuéntamelo y te digo si es viable.</p>
            </div>
            <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          </div>
        </section>
      </main>
    </>
  );
}
