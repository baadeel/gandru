/**
 * Static blog post previews used until posts are read from the database.
 * Titles and dates are placeholders from the Maqueta B mockup.
 */
export type PostPreview = {
  slug: string;
  category: string;
  title: string;
  /** Display date; a placeholder until real posts exist. */
  dateLabel: string;
  image: { src: string; alt: string };
};

export const latestPosts: PostPreview[] = [
  {
    slug: "articulo-legalizaciones",
    category: "Legalizaciones",
    title: "[Título del artículo]",
    dateLabel: "[Fecha]",
    image: { src: "/images/plataneras-tierra-roja.jpg", alt: "Fila de plataneras sobre tierra roja" },
  },
  {
    slug: "articulo-ayudas",
    category: "Ayudas",
    title: "[Título del artículo]",
    dateLabel: "[Fecha]",
    image: { src: "/images/racimo-platanos.jpg", alt: "Racimo de plátanos verdes" },
  },
  {
    slug: "articulo-catastro",
    category: "Catastro",
    title: "[Título del artículo]",
    dateLabel: "[Fecha]",
    image: { src: "/images/bancales-anaga.jpg", alt: "Bancales de Anaga sobre el océano" },
  },
];

export function postHref(slug: string): string {
  return `/blog/${slug}`;
}
