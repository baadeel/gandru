import { isPostCategory, type PostCategory } from "@/modules/blog/domain/post";

/** Blog page copy from the Maqueta B mockup. */
export const blogIntro = "Guías prácticas sobre suelo rústico, ayudas y trámites en Tenerife.";

export const categoryDescriptions: Record<PostCategory, string> = {
  Legalizaciones: "Qué se puede construir o regularizar en suelo rústico y cómo se tramita.",
  Ayudas: "Subvenciones al sector primario: requisitos, plazos y justificación.",
  Peritaciones: "Valoraciones de fincas, construcciones y cultivos, y para qué sirven.",
  Catastro: "Segregaciones, agrupaciones, georreferenciación y coordinación con el Registro.",
  Agroalimentaria: "Licencias, registro sanitario y APPCC para bodegas, queserías y obradores.",
  Palmeras: "Autorizaciones para trasplantar, podar o talar palmeras y arbolado.",
};

/** Editorial picks shown on the first, unfiltered blog page. */
export const startHereSlugs = ["guia-legalizaciones", "guia-ayudas", "guia-catastro"] as const;
export const featuredPostSlug = "articulo-destacado-legalizaciones";

export type BlogSearch = { category?: PostCategory; query?: string; page?: number };

/** URL of a blog listing; search params use the Spanish names shown to visitors. */
export function blogHref({ category, query, page }: BlogSearch = {}): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("tema", category);
  if (page && page > 1) params.set("pagina", String(page));
  const search = params.toString();
  return search ? `/blog?${search}` : "/blog";
}

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Reads `?q=&tema=&pagina=` leniently: unknown topics and invalid pages are ignored. */
export function parseBlogSearch(params: SearchParams): BlogSearch & { page: number } {
  const tema = first(params.tema);
  const page = Number(first(params.pagina));
  return {
    category: isPostCategory(tema) ? tema : undefined,
    query: first(params.q)?.trim() || undefined,
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Atlantic/Canary",
});

export function formatPostDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate));
}
