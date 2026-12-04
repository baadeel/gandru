import type { MetadataRoute } from "next";
import { postAlternates } from "@/content/blog";
import { serviceAlternates, serviceIds } from "@/content/services";
import { site } from "@/content/site";
import { locales } from "@/i18n/config";
import { languageAlternates } from "@/i18n/metadata";
import { alternates, type AlternatePaths } from "@/i18n/routes";
import { getPostRepository } from "@/modules/blog";

type Entry = MetadataRoute.Sitemap[number];
type Options = Pick<Entry, "changeFrequency" | "priority" | "lastModified">;

const absolute = (path: string) => `${site.url}${path}`;

/** One entry per language version of a page, each listing every version as `hreflang` alternates. */
function localizedEntries(paths: AlternatePaths, options: Options): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(paths)).map(([language, path]) => [language, absolute(path)]),
  );
  return locales.flatMap((locale) => {
    const path = paths[locale];
    return path ? [{ url: absolute(path), alternates: { languages }, ...options }] : [];
  });
}

/** Public pages in both languages plus every published post. Panel saves revalidate `/sitemap.xml`. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repository = getPostRepository();
  const posts = (await repository.listAll()).filter((post) => post.status === "published");
  const translationKeys = [...new Set(posts.map((post) => post.translationKey))];
  const postEntries = await Promise.all(
    translationKeys.map(async (key) => {
      const translations = await repository.findTranslations(key);
      const lastModified = translations[0]?.publishedAt;
      return localizedEntries(postAlternates(translations), { lastModified, priority: 0.6 });
    }),
  );

  return [
    ...localizedEntries(alternates("home"), { changeFrequency: "monthly", priority: 1 }),
    ...localizedEntries(alternates("services"), { changeFrequency: "monthly", priority: 0.8 }),
    ...serviceIds.flatMap((id) => localizedEntries(serviceAlternates(id), { changeFrequency: "monthly", priority: 0.8 })),
    ...localizedEntries(alternates("blog"), { changeFrequency: "weekly", priority: 0.7 }),
    ...postEntries.flat(),
    ...localizedEntries(alternates("about"), { changeFrequency: "yearly", priority: 0.5 }),
    ...localizedEntries(alternates("contact"), { changeFrequency: "yearly", priority: 0.7 }),
    ...(["legalNotice", "privacy", "cookies"] as const).flatMap((key) =>
      localizedEntries(alternates(key), { changeFrequency: "yearly", priority: 0.1 }),
    ),
  ];
}
