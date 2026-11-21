import { estimateReadingMinutes, type Post, type PostBlock, type PostCategory, type PostImage } from "@/modules/blog/domain/post";
import { site } from "./site";

/**
 * Seed for the in-memory post repository. Titles, excerpts and body are the
 * bracketed placeholders of the Maqueta B mockup ("Blog" and "Post"); dates
 * only order the examples and must be replaced together with the content.
 */
const paragraph = (text = "[Párrafo corto: 2 o 3 frases.]"): PostBlock => ({ type: "paragraph", text });
const h2 = (text: string): PostBlock => ({ type: "heading", level: 2, text });
const h3 = (text: string): PostBlock => ({ type: "heading", level: 3, text });

/** Article structure from the "Post" mockup. */
const placeholderBody: PostBlock[] = [
  { type: "summary", items: ["[Idea clave 1]", "[Idea clave 2]", "[Idea clave 3]"] },
  h2("[Apartado 1]"),
  paragraph(),
  h3("[Subapartado 1.1]"),
  paragraph(),
  h3("[Subapartado 1.2]"),
  paragraph(),
  paragraph(),
  h2("[Apartado 2]"),
  paragraph(),
  h3("[Subapartado 2.1]"),
  paragraph(),
  h3("[Subapartado 2.2]"),
  paragraph(),
  { type: "list", items: ["[Punto de la lista]", "[Punto de la lista]", "[Punto de la lista]"] },
  {
    type: "image",
    image: { src: "/images/plataneras-tierra-roja.jpg", alt: "Fila de plataneras sobre tierra roja" },
    caption: "[Pie de foto]",
  },
  h2("[Apartado 3]"),
  paragraph(),
  h3("[Subapartado 3.1]"),
  paragraph(),
  h3("[Subapartado 3.2]"),
  paragraph(),
  { type: "note", title: "A tener en cuenta", text: "[Advertencia o matiz importante en una o dos frases.]" },
  paragraph("[Párrafo corto de cierre.]"),
];

const images = {
  bancales: { src: "/images/bancales-anaga.jpg", alt: "Bancales de Anaga sobre el océano" },
  racimo: { src: "/images/racimo-platanos.jpg", alt: "Racimo de plátanos verdes" },
  costaNorte: {
    src: "/images/costa-norte-tenerife.jpg",
    alt: "Vista aérea de parcelas con bancales en la costa norte de Tenerife",
  },
  plataneras: { src: "/images/plataneras-tierra-roja.jpg", alt: "Fila de plataneras sobre tierra roja" },
  palmera: { src: "/images/palmera-valle-bancales.jpg", alt: "Palmera canaria en un valle con bancales" },
  pitas: { src: "/images/paisaje-seco-pitas.jpg", alt: "Paisaje seco con pitas en el sur de Tenerife" },
  vina: {
    src: "/images/vina-picon-palmeras.jpg",
    alt: "Viña joven sobre picón con palmeras canarias y una casa de campo",
  },
} satisfies Record<string, PostImage>;

type SeedInput = Pick<Post, "slug" | "category" | "coverImage" | "publishedAt"> &
  Partial<Pick<Post, "title" | "excerpt" | "status">>;

function seedPost(index: number, input: SeedInput): Post {
  return {
    id: `seed-${index + 1}`,
    title: "[Título del artículo]",
    excerpt: "[Entradilla]",
    status: "published",
    body: placeholderBody,
    author: site.engineerName,
    readingMinutes: estimateReadingMinutes(placeholderBody),
    ...input,
  };
}

const guide = (category: PostCategory): Pick<SeedInput, "category" | "title" | "excerpt"> => ({
  category,
  title: "[Título de guía esencial]",
  excerpt: "[Una línea: qué resuelve esta guía]",
});

const seedInputs: SeedInput[] = [
  { slug: "articulo-ayudas", category: "Ayudas", coverImage: images.racimo, publishedAt: "2026-11-12T09:00:00Z" },
  { slug: "articulo-catastro", category: "Catastro", coverImage: images.costaNorte, publishedAt: "2026-11-05T09:00:00Z" },
  {
    slug: "articulo-legalizaciones",
    category: "Legalizaciones",
    coverImage: images.bancales,
    publishedAt: "2026-10-29T09:00:00Z",
    title: "[Título del artículo, en forma de la duda que tiene el lector]",
    excerpt: "[Entradilla: responde rápido a la pregunta en 1 o 2 frases]",
  },
  { slug: "articulo-peritaciones", category: "Peritaciones", coverImage: images.plataneras, publishedAt: "2026-10-22T09:00:00Z" },
  { slug: "articulo-palmeras", category: "Palmeras", coverImage: images.palmera, publishedAt: "2026-10-15T09:00:00Z" },
  {
    slug: "articulo-agroalimentaria",
    category: "Agroalimentaria",
    coverImage: images.pitas,
    publishedAt: "2026-10-08T09:00:00Z",
  },
  {
    slug: "articulo-destacado-legalizaciones",
    category: "Legalizaciones",
    coverImage: images.vina,
    publishedAt: "2026-10-01T09:00:00Z",
    title: "[Título del artículo destacado]",
    excerpt: "[Entradilla de 2 o 3 líneas]",
  },
  { slug: "guia-legalizaciones", ...guide("Legalizaciones"), coverImage: images.bancales, publishedAt: "2026-09-24T09:00:00Z" },
  { slug: "guia-ayudas", ...guide("Ayudas"), coverImage: images.racimo, publishedAt: "2026-09-17T09:00:00Z" },
  { slug: "guia-catastro", ...guide("Catastro"), coverImage: images.costaNorte, publishedAt: "2026-09-10T09:00:00Z" },
  {
    slug: "borrador-ejemplo",
    category: "Legalizaciones",
    coverImage: images.bancales,
    publishedAt: "2026-11-20T09:00:00Z",
    title: "[Borrador sin publicar]",
    status: "draft",
  },
];

export const seedPosts: Post[] = seedInputs.map((input, index) => seedPost(index, input));

export function postHref(slug: string): string {
  return `/blog/${slug}`;
}
