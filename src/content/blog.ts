import { intlLocales, type Locale } from "@/i18n/config";
import { alternates, href, type AlternatePaths } from "@/i18n/routes";
import { POST_CATEGORIES, type Post, type PostCategory } from "@/modules/blog/domain/post";

/** Topic label, description (from the Maqueta B mockup) and URL slug, per language. */
type CategoryCopy = { label: string; description: string; slug: string };

export const categoryCopy: Record<Locale, Record<PostCategory, CategoryCopy>> = {
  es: {
    Legalizaciones: {
      label: "Legalizaciones",
      slug: "legalizaciones",
      description: "Qué se puede construir o regularizar en suelo rústico y cómo se tramita.",
    },
    Ayudas: {
      label: "Ayudas",
      slug: "ayudas",
      description: "Subvenciones al sector primario: requisitos, plazos y justificación.",
    },
    Peritaciones: {
      label: "Peritaciones",
      slug: "peritaciones",
      description: "Valoraciones de fincas, construcciones y cultivos, y para qué sirven.",
    },
    Catastro: {
      label: "Catastro",
      slug: "catastro",
      description: "Segregaciones, agrupaciones, georreferenciación y coordinación con el Registro.",
    },
    Agroalimentaria: {
      label: "Agroalimentaria",
      slug: "agroalimentaria",
      description: "Licencias, registro sanitario y APPCC para bodegas, queserías y obradores.",
    },
    Palmeras: {
      label: "Palmeras",
      slug: "palmeras",
      description: "Autorizaciones para trasplantar, podar o talar palmeras y arbolado.",
    },
  },
  en: {
    Legalizaciones: {
      label: "Permits",
      slug: "permits",
      description: "What can be built or regularised on rural land, and how to apply.",
    },
    Ayudas: {
      label: "Grants",
      slug: "grants",
      description: "Grants for the primary sector: requirements, deadlines and reporting.",
    },
    Peritaciones: {
      label: "Valuations",
      slug: "valuations",
      description: "Valuations of farms, buildings and crops, and what they are for.",
    },
    Catastro: {
      label: "Cadastre",
      slug: "cadastre",
      description: "Plot subdivisions and mergers, georeferencing and coordination with the Land Registry.",
    },
    Agroalimentaria: {
      label: "Agri-food",
      slug: "agri-food",
      description: "Licences, health registration and APPCC (HACCP) for wineries, cheese dairies and food workshops.",
    },
    Palmeras: {
      label: "Palms",
      slug: "palms",
      description: "Authorisations to transplant, prune or fell palms and other trees.",
    },
  },
};

export function categoryLabel(locale: Locale, category: PostCategory): string {
  return categoryCopy[locale][category].label;
}

/** Editorial picks shown on the first, unfiltered blog page, as translation keys (each language shows its own version). */
export const startHereKeys = ["guia-legalizaciones", "guia-ayudas", "guia-catastro"] as const;
export const featuredPostKey = "articulo-destacado-legalizaciones";

export type BlogSearch = { category?: PostCategory; query?: string; page?: number };

/** Search parameter names, in the visitor's language. */
const searchParamNames: Record<Locale, { query: string; topic: string; page: string }> = {
  es: { query: "q", topic: "tema", page: "pagina" },
  en: { query: "q", topic: "topic", page: "page" },
};

export function blogSearchParamNames(locale: Locale) {
  return searchParamNames[locale];
}

/** URL of a blog listing in a language, with that language's parameter names and topic slugs. */
export function blogHref(locale: Locale, { category, query, page }: BlogSearch = {}): string {
  const names = searchParamNames[locale];
  const params = new URLSearchParams();
  if (query) params.set(names.query, query);
  if (category) params.set(names.topic, categoryCopy[locale][category].slug);
  if (page && page > 1) params.set(names.page, String(page));
  const search = params.toString();
  const path = href(locale, "blog");
  return search ? `${path}?${search}` : path;
}

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Topic for a slug of this language (case-insensitive, so old `?tema=Ayudas` links still work). */
function categoryFromSlug(locale: Locale, slug: string | undefined): PostCategory | undefined {
  const wanted = slug?.toLowerCase();
  return POST_CATEGORIES.find((category) => categoryCopy[locale][category].slug === wanted);
}

/** Reads the blog search parameters leniently: unknown topics and invalid pages are ignored. */
export function parseBlogSearch(locale: Locale, params: SearchParams): BlogSearch & { page: number } {
  const names = searchParamNames[locale];
  const page = Number(first(params[names.page]));
  return {
    category: categoryFromSlug(locale, first(params[names.topic])),
    query: first(params[names.query])?.trim() || undefined,
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

const dateFormatters: Record<Locale, Intl.DateTimeFormat> = {
  es: new Intl.DateTimeFormat(intlLocales.es, { day: "numeric", month: "long", year: "numeric", timeZone: "Atlantic/Canary" }),
  en: new Intl.DateTimeFormat(intlLocales.en, { day: "numeric", month: "long", year: "numeric", timeZone: "Atlantic/Canary" }),
};

export function formatPostDate(locale: Locale, isoDate: string): string {
  return dateFormatters[locale].format(new Date(isoDate));
}

/** Public path of a post, in its own language. */
export function postHref(post: Pick<Post, "locale" | "slug">): string {
  return href(post.locale, "post", { slug: post.slug });
}

/** Public paths of a post and its translations (only the languages that have one). */
export function postAlternates(translations: Array<Pick<Post, "locale" | "slug">>): AlternatePaths {
  return alternates("post", Object.fromEntries(translations.map((post) => [post.locale, { slug: post.slug }])));
}
