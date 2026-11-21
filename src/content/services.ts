export type Service = {
  slug: string;
  /** Full name, used in headings and cards. */
  title: string;
  /** Short name, used in the footer. */
  shortTitle: string;
  /** One-line scope description. */
  summary?: string;
  /** What the client receives ("Obtienes: …"). */
  outcome?: string;
};

export const services: Service[] = [
  {
    slug: "proyectos-y-legalizaciones",
    title: "Proyectos y legalizaciones en suelo rústico",
    shortTitle: "Legalizaciones",
    summary:
      "Naves, almacenes, cuartos de aperos, invernaderos, estanques, balsas, riego y caminos rurales.",
    outcome: "proyecto firmado y licencia tramitada hasta la resolución.",
  },
  {
    slug: "ayudas-y-subvenciones",
    title: "Ayudas y subvenciones",
    shortTitle: "Ayudas",
    summary: "Planes de mejora, jóvenes agricultores y modernización de explotaciones.",
    outcome: "expediente presentado, seguido y justificado.",
  },
  {
    slug: "peritaciones-y-tasaciones",
    title: "Peritaciones y tasaciones",
    shortTitle: "Peritaciones",
    summary:
      "Fincas, construcciones y cultivos para herencias, compraventas, seguros y juzgados.",
    outcome: "informe pericial firmado.",
  },
  {
    slug: "topografia-catastro-y-registro",
    title: "Topografía, catastro y registro",
    shortTitle: "Topografía y catastro",
    summary: "Levantamientos, segregaciones, agrupaciones, georreferenciación e IVGA.",
    outcome: "documentación lista para notaría y Registro.",
  },
  {
    slug: "industria-agroalimentaria",
    title: "Industria agroalimentaria",
    shortTitle: "Agroalimentaria",
  },
  {
    slug: "palmeras-y-arbolado",
    title: "Palmeras y arbolado",
    shortTitle: "Palmeras",
    summary: "Trasplante, poda o tala, inventarios e informes de estado y riesgo.",
    outcome: "autorización del Cabildo de Tenerife y del Ayuntamiento.",
  },
];

export function serviceHref(slug: string): string {
  return `/servicios/${slug}`;
}

export function getService(slug: string): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Unknown service slug: ${slug}`);
  }
  return service;
}

/** Services listed in the footer, in mockup order. */
export const footerServiceSlugs = [
  "proyectos-y-legalizaciones",
  "ayudas-y-subvenciones",
  "peritaciones-y-tasaciones",
  "topografia-catastro-y-registro",
] as const;
