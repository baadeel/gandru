import {
  estimateReadingMinutes,
  type Post,
  type PostBlock,
  type PostCategory,
  type PostLocale,
} from "@/modules/blog/domain/post";
import { photos } from "./images";
import { site } from "./site";

/**
 * Seed for the in-memory post repository. Titles, excerpts and body are the
 * bracketed placeholders of the Maqueta B mockup ("Blog" and "Post"); dates
 * only order the examples and must be replaced together with the content.
 * Spanish posts use their slug as translation key; some have an English
 * translation (same key, own English slug) and the rest stay Spanish-only.
 */
type BodyCopy = {
  paragraph: string;
  closing: string;
  keyIdea: (n: number) => string;
  section: (n: number) => string;
  subsection: (n: string) => string;
  listItem: string;
  caption: string;
  imageAlt: string;
  noteTitle: string;
  noteText: string;
};

const bodyCopy: Record<PostLocale, BodyCopy> = {
  es: {
    paragraph: "[Párrafo corto: 2 o 3 frases.]",
    closing: "[Párrafo corto de cierre.]",
    keyIdea: (n) => `[Idea clave ${n}]`,
    section: (n) => `[Apartado ${n}]`,
    subsection: (n) => `[Subapartado ${n}]`,
    listItem: "[Punto de la lista]",
    caption: "[Pie de foto]",
    imageAlt: "Fila de plataneras sobre tierra roja",
    noteTitle: "A tener en cuenta",
    noteText: "[Advertencia o matiz importante en una o dos frases.]",
  },
  en: {
    paragraph: "[Short paragraph: 2 or 3 sentences.]",
    closing: "[Short closing paragraph.]",
    keyIdea: (n) => `[Key idea ${n}]`,
    section: (n) => `[Section ${n}]`,
    subsection: (n) => `[Subsection ${n}]`,
    listItem: "[List item]",
    caption: "[Photo caption]",
    imageAlt: "Row of banana plants on red soil",
    noteTitle: "Keep in mind",
    noteText: "[Warning or important nuance in one or two sentences.]",
  },
};

/** Article structure from the "Post" mockup. */
function placeholderBody(copy: BodyCopy): PostBlock[] {
  const paragraph = (text = copy.paragraph): PostBlock => ({ type: "paragraph", text });
  const h2 = (n: number): PostBlock => ({ type: "heading", level: 2, text: copy.section(n) });
  const h3 = (n: string): PostBlock => ({ type: "heading", level: 3, text: copy.subsection(n) });
  return [
    { type: "summary", items: [1, 2, 3].map(copy.keyIdea) },
    h2(1),
    paragraph(),
    h3("1.1"),
    paragraph(),
    h3("1.2"),
    paragraph(),
    paragraph(),
    h2(2),
    paragraph(),
    h3("2.1"),
    paragraph(),
    h3("2.2"),
    paragraph(),
    { type: "list", items: [copy.listItem, copy.listItem, copy.listItem] },
    {
      type: "image",
      image: { src: "/images/plataneras-tierra-roja.jpg", alt: copy.imageAlt },
      caption: copy.caption,
    },
    h2(3),
    paragraph(),
    h3("3.1"),
    paragraph(),
    h3("3.2"),
    paragraph(),
    { type: "note", title: copy.noteTitle, text: copy.noteText },
    paragraph(copy.closing),
  ];
}

const bodies: Record<PostLocale, PostBlock[]> = {
  es: placeholderBody(bodyCopy.es),
  en: placeholderBody(bodyCopy.en),
};

const images = photos;

type SeedInput = Pick<Post, "slug" | "category" | "coverImage" | "publishedAt"> &
  Partial<Pick<Post, "title" | "excerpt" | "status" | "locale" | "translationKey">>;

const defaults: Record<PostLocale, Pick<Post, "title" | "excerpt">> = {
  es: { title: "[Título del artículo]", excerpt: "[Entradilla]" },
  en: { title: "[Article title]", excerpt: "[Standfirst]" },
};

function seedPost(index: number, input: SeedInput): Post {
  const locale = input.locale ?? "es";
  return {
    id: `seed-${index + 1}`,
    ...defaults[locale],
    locale,
    translationKey: input.translationKey ?? input.slug,
    status: "published",
    body: bodies[locale],
    author: site.engineerName,
    readingMinutes: estimateReadingMinutes(bodies[locale]),
    ...input,
  };
}

const guide = (category: PostCategory): Pick<SeedInput, "category" | "title" | "excerpt"> => ({
  category,
  title: "[Título de guía esencial]",
  excerpt: "[Una línea: qué resuelve esta guía]",
});

const englishGuide = (category: PostCategory): Pick<SeedInput, "category" | "title" | "excerpt" | "locale"> => ({
  category,
  locale: "en",
  title: "[Essential guide title]",
  excerpt: "[One line: what this guide solves]",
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
  // English translations of some Spanish posts (same translation key, English slug).
  {
    slug: "grants-article",
    locale: "en",
    translationKey: "articulo-ayudas",
    category: "Ayudas",
    coverImage: { ...images.racimo, alt: "Bunch of green bananas" },
    publishedAt: "2026-11-12T09:00:00Z",
  },
  {
    slug: "permits-article",
    locale: "en",
    translationKey: "articulo-legalizaciones",
    category: "Legalizaciones",
    coverImage: { ...images.bancales, alt: "Terraced fields in Anaga above the ocean" },
    publishedAt: "2026-10-29T09:00:00Z",
    title: "[Article title, phrased as the reader's question]",
    excerpt: "[Standfirst: answer the question quickly in 1 or 2 sentences]",
  },
  {
    slug: "featured-permits-article",
    locale: "en",
    translationKey: "articulo-destacado-legalizaciones",
    category: "Legalizaciones",
    coverImage: { ...images.vina, alt: "Young vineyard on volcanic gravel with Canary palms and a country house" },
    publishedAt: "2026-10-01T09:00:00Z",
    title: "[Featured article title]",
    excerpt: "[Standfirst of 2 or 3 lines]",
  },
  {
    slug: "permits-guide",
    ...englishGuide("Legalizaciones"),
    translationKey: "guia-legalizaciones",
    coverImage: { ...images.bancales, alt: "Terraced fields in Anaga above the ocean" },
    publishedAt: "2026-09-24T09:00:00Z",
  },
  {
    slug: "grants-guide",
    ...englishGuide("Ayudas"),
    translationKey: "guia-ayudas",
    coverImage: { ...images.racimo, alt: "Bunch of green bananas" },
    publishedAt: "2026-09-17T09:00:00Z",
  },
];

export const seedPosts: Post[] = seedInputs.map((input, index) => seedPost(index, input));
