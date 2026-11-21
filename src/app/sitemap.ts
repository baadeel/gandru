import type { MetadataRoute } from "next";
import { legalLinks } from "@/content/navigation";
import { postHref } from "@/content/posts";
import { serviceHref, services } from "@/content/services";
import { site } from "@/content/site";
import { getPostRepository } from "@/modules/blog";

/** Public pages plus every published post. Panel saves revalidate `/sitemap.xml`. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPostRepository().listAll()).filter((post) => post.status === "published");
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    ...services.map((service) => ({ url: url(serviceHref(service.slug)), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: url("/blog"), changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((post) => ({ url: url(postHref(post.slug)), lastModified: post.publishedAt, priority: 0.6 })),
    { url: url("/quien-soy"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/contacto"), changeFrequency: "yearly", priority: 0.7 },
    ...legalLinks.map((link) => ({ url: url(link.href), changeFrequency: "yearly" as const, priority: 0.1 })),
  ];
}
