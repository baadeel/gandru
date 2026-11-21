import type { PostImage } from "@/modules/blog/domain/post";

/** Example photos in `public/images/` (Unsplash, from the mockup) with their default descriptions. */
export const photos = {
  bancales: { src: "/images/bancales-anaga.jpg", alt: "Bancales de Anaga sobre el océano" },
  racimo: { src: "/images/racimo-platanos.jpg", alt: "Racimo de plátanos verdes" },
  costaNorte: {
    src: "/images/costa-norte-tenerife.jpg",
    alt: "Vista aérea de parcelas con bancales en la costa norte de Tenerife",
  },
  costaAnaga: { src: "/images/costa-anaga.jpg", alt: "Costa de Anaga con el Atlántico y las montañas" },
  plataneras: { src: "/images/plataneras-tierra-roja.jpg", alt: "Fila de plataneras sobre tierra roja" },
  palmera: { src: "/images/palmera-valle-bancales.jpg", alt: "Palmera canaria en un valle con bancales" },
  pitas: { src: "/images/paisaje-seco-pitas.jpg", alt: "Paisaje seco con pitas en el sur de Tenerife" },
  vina: {
    src: "/images/vina-picon-palmeras.jpg",
    alt: "Viña joven sobre picón con palmeras canarias y una casa de campo",
  },
} satisfies Record<string, PostImage>;

/** Images the blog panel offers (cover and images inside the text) until uploads exist. */
export const imageLibrary: PostImage[] = Object.values(photos);

export const imageLibrarySources = imageLibrary.map((image) => image.src);
