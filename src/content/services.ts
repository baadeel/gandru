/**
 * Service catalogue. Copy comes from the Maqueta B mockup; the service page
 * template ("Servicio") only shows copy for "Proyectos y legalizaciones", so the
 * other services use bracketed placeholders until the client provides their text.
 */
export type ServiceImage = { src: string; alt: string };

export type ServiceDetail = {
  /** Hero photo and the place name shown in its corner. */
  hero: { image: ServiceImage };
  /** Hero intro paragraph under the title. */
  lead: string;
  /** "Qué incluye" items. */
  includes: Array<{ title: string; description: string }>;
  /** Line under the "Qué incluye" list (typical works covered). */
  includesNote: string;
  /** "Cuándo lo necesitas" cards. */
  situations: Array<{ title: string; text: string }>;
  /** "Cómo lo hacemos" steps with their estimated duration. */
  steps: Array<{ title: string; duration: string }>;
  faqs: Array<{ question: string; answer: string }>;
  /** "Qué necesito de ti" checklist. */
  requirements: string[];
};

export type Service = {
  slug: string;
  /** Full name, used in headings and cards. */
  title: string;
  /** Medium name, used in breadcrumbs, link lists and the contact form. */
  name: string;
  /** Short name, used in the footer. */
  shortTitle: string;
  /** One-line scope description. */
  summary?: string;
  /** What the client receives ("Obtienes: …"). */
  outcome?: string;
  /** Content of the service page. */
  detail: ServiceDetail;
};

/** Placeholder service page content for services without mockup copy. */
function placeholderDetail(hero: ServiceDetail["hero"], includesNote: string): ServiceDetail {
  return {
    hero,
    lead: "[Entradilla del servicio: para quién es y qué resuelve, en una o dos frases.]",
    includes: [1, 2, 3, 4].map((n) => ({
      title: `[Elemento incluido ${n}]`,
      description: "[Qué recibe el cliente]",
    })),
    includesNote,
    situations: [1, 2, 3].map((n) => ({ title: `[Situación ${n}]`, text: "[Caso en el que lo necesitas]" })),
    steps: [1, 2, 3, 4].map((n) => ({ title: `[Paso ${n}]`, duration: "[Plazo]" })),
    faqs: [1, 2, 3].map((n) => ({ question: `[Pregunta frecuente ${n}]`, answer: "[Respuesta]" })),
    requirements: ["[Documento o dato necesario]", "[Documento o dato necesario]", "[Documento o dato necesario]"],
  };
}

export const services: Service[] = [
  {
    slug: "proyectos-y-legalizaciones",
    title: "Proyectos y legalizaciones en suelo rústico",
    name: "Proyectos y legalizaciones",
    shortTitle: "Legalizaciones",
    summary:
      "Naves, almacenes, cuartos de aperos, invernaderos, estanques, balsas, riego y caminos rurales.",
    outcome: "proyecto firmado y licencia tramitada hasta la resolución.",
    detail: {
      hero: {
        image: {
          src: "/images/bancales-anaga.jpg",
          alt: "Bancales de Anaga con construcciones agrícolas sobre el océano",
        },
      },
      lead: "Para construir o regularizar naves, almacenes, invernaderos, balsas o caminos en tu finca de Tenerife. Primero te digo si se puede; después lo tramito hasta la licencia.",
      includes: [
        {
          title: "Estudio previo",
          description: "Qué permite el planeamiento en tu parcela antes de que inviertas",
        },
        { title: "Proyecto técnico", description: "Memoria, planos y presupuesto firmados" },
        { title: "Tramitación", description: "Licencias y autorizaciones hasta la resolución" },
        { title: "Seguimiento", description: "Respuesta a requerimientos del Ayuntamiento y el Cabildo" },
      ],
      includesNote:
        "Naves, almacenes, cuartos de aperos, invernaderos, estanques, balsas, sistemas de riego y caminos rurales.",
      situations: [
        { title: "Vas a construir", text: "[Caso: obra nueva en una finca rústica]" },
        { title: "Ya está construido", text: "[Caso: legalizar lo existente]" },
        { title: "Vas a comprar", text: "[Caso: comprobar la finca antes de invertir]" },
      ],
      steps: [
        { title: "Visita a la finca", duration: "[1 semana]" },
        { title: "Estudio de planeamiento", duration: "[1–2 semanas]" },
        { title: "Redacción del proyecto", duration: "[2–4 semanas]" },
        { title: "Tramitación", duration: "[Según Ayuntamiento]" },
      ],
      faqs: [
        { question: "¿Se puede legalizar una construcción antigua en suelo rústico?", answer: "[Respuesta]" },
        { question: "¿Cuánto tarda la licencia de una nave agrícola?", answer: "[Respuesta]" },
        { question: "¿Qué pasa si el planeamiento no lo permite?", answer: "[Respuesta]" },
      ],
      requirements: ["Referencia catastral", "Nota simple del Registro", "Fotos de la finca", "Qué quieres hacer"],
    },
  },
  {
    slug: "ayudas-y-subvenciones",
    title: "Ayudas y subvenciones",
    name: "Ayudas y subvenciones",
    shortTitle: "Ayudas",
    summary: "Planes de mejora, jóvenes agricultores y modernización de explotaciones.",
    outcome: "expediente presentado, seguido y justificado.",
    detail: placeholderDetail(
      {
        image: { src: "/images/racimo-platanos.jpg", alt: "Racimo de plátanos verdes" },
      },
      "Planes de mejora, jóvenes agricultores y modernización de explotaciones.",
    ),
  },
  {
    slug: "peritaciones-y-tasaciones",
    title: "Peritaciones y tasaciones",
    name: "Peritaciones y tasaciones",
    shortTitle: "Peritaciones",
    summary:
      "Fincas, construcciones y cultivos para herencias, compraventas, seguros y juzgados.",
    outcome: "informe pericial firmado.",
    detail: placeholderDetail(
      {
        image: { src: "/images/plataneras-tierra-roja.jpg", alt: "Fila de plataneras sobre tierra roja en una finca" },
      },
      "Fincas, construcciones y cultivos para herencias, compraventas, seguros y juzgados.",
    ),
  },
  {
    slug: "topografia-catastro-y-registro",
    title: "Topografía, catastro y registro",
    name: "Topografía, catastro y registro",
    shortTitle: "Topografía y catastro",
    summary: "Levantamientos, segregaciones, agrupaciones, georreferenciación e IVGA.",
    outcome: "documentación lista para notaría y Registro.",
    detail: placeholderDetail(
      {
        image: {
          src: "/images/costa-norte-tenerife.jpg",
          alt: "Vista aérea de la costa norte de Tenerife con bancales, plataneras y un pueblo",
        },
      },
      "Levantamientos, segregaciones, agrupaciones, georreferenciación e IVGA.",
    ),
  },
  {
    slug: "industria-agroalimentaria",
    title: "Industria agroalimentaria",
    name: "Industria agroalimentaria",
    shortTitle: "Agroalimentaria",
    // Scope line taken from the mockup's blog category description; the outcome awaits client copy.
    summary: "Licencias, registro sanitario y APPCC para bodegas, queserías y obradores.",
    outcome: "[resultado que recibe el cliente].",
    detail: placeholderDetail(
      {
        image: { src: "/images/paisaje-seco-pitas.jpg", alt: "Paisaje seco con pitas en el sur de Tenerife" },
      },
      "Licencias, registro sanitario y APPCC para bodegas, queserías y obradores.",
    ),
  },
  {
    slug: "palmeras-y-arbolado",
    title: "Palmeras y arbolado",
    name: "Palmeras y arbolado",
    shortTitle: "Palmeras",
    summary: "Trasplante, poda o tala, inventarios e informes de estado y riesgo.",
    outcome: "autorización del Cabildo de Tenerife y del Ayuntamiento.",
    detail: placeholderDetail(
      {
        image: { src: "/images/palmera-valle-bancales.jpg", alt: "Palmera canaria en un valle con bancales" },
      },
      "Trasplante, poda o tala, inventarios e informes de estado y riesgo.",
    ),
  },
];

export function serviceHref(slug: string): string {
  return `/servicios/${slug}`;
}

export function findService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug);
}

export function getService(slug: string): Service {
  const service = findService(slug);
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
