import type { Locale } from "@/i18n/config";
import { alternates, type AlternatePaths } from "@/i18n/routes";

/**
 * Service catalogue. Copy comes from the Maqueta B mockup; the service page
 * template ("Servicio") only shows copy for "Proyectos y legalizaciones", so the
 * other services use bracketed placeholders until the client provides their text.
 * Each service has a slug per language; its Spanish slug doubles as the stable `id`
 * (stored as the contact form's work type).
 */
export type ServiceImage = { src: string; alt: string };

export type ServiceDetail = {
  /** Hero photo. */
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

/** A service in one language, as pages and components use it. */
export type Service = {
  /** Stable id: the Spanish slug. */
  id: ServiceId;
  /** Slug in this service's language. */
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

type ServiceText = Omit<Service, "id" | "slug" | "detail"> & { detail: Omit<ServiceDetail, "hero">; heroAlt: string };

type ServiceEntry = {
  /** Spanish slug, also the stable id. */
  slug: string;
  /** English slug. */
  slugEn: string;
  heroSrc: string;
  text: Record<Locale, ServiceText>;
};

const placeholderCopy: Record<Locale, Omit<ServiceDetail, "hero" | "includesNote">> = {
  es: {
    lead: "[Entradilla del servicio: para quién es y qué resuelve, en una o dos frases.]",
    includes: [1, 2, 3, 4].map((n) => ({ title: `[Elemento incluido ${n}]`, description: "[Qué recibe el cliente]" })),
    situations: [1, 2, 3].map((n) => ({ title: `[Situación ${n}]`, text: "[Caso en el que lo necesitas]" })),
    steps: [1, 2, 3, 4].map((n) => ({ title: `[Paso ${n}]`, duration: "[Plazo]" })),
    faqs: [1, 2, 3].map((n) => ({ question: `[Pregunta frecuente ${n}]`, answer: "[Respuesta]" })),
    requirements: ["[Documento o dato necesario]", "[Documento o dato necesario]", "[Documento o dato necesario]"],
  },
  en: {
    lead: "[Service introduction: who it is for and what it solves, in one or two sentences.]",
    includes: [1, 2, 3, 4].map((n) => ({ title: `[Included item ${n}]`, description: "[What the client receives]" })),
    situations: [1, 2, 3].map((n) => ({ title: `[Situation ${n}]`, text: "[Case in which you need it]" })),
    steps: [1, 2, 3, 4].map((n) => ({ title: `[Step ${n}]`, duration: "[Timeframe]" })),
    faqs: [1, 2, 3].map((n) => ({ question: `[Frequently asked question ${n}]`, answer: "[Answer]" })),
    requirements: ["[Document or information needed]", "[Document or information needed]", "[Document or information needed]"],
  },
};

/** Placeholder service page content for services without mockup copy. */
function placeholderDetail(locale: Locale, includesNote: string): Omit<ServiceDetail, "hero"> {
  return { ...placeholderCopy[locale], includesNote };
}

const entries = [
  {
    slug: "proyectos-y-legalizaciones",
    slugEn: "projects-and-permits",
    heroSrc: "/images/bancales-anaga.jpg",
    text: {
      es: {
        title: "Proyectos y legalizaciones en suelo rústico",
        name: "Proyectos y legalizaciones",
        shortTitle: "Legalizaciones",
        summary: "Naves, almacenes, cuartos de aperos, invernaderos, estanques, balsas, riego y caminos rurales.",
        outcome: "proyecto firmado y licencia tramitada hasta la resolución.",
        heroAlt: "Bancales de Anaga con construcciones agrícolas sobre el océano",
        detail: {
          lead: "Para construir o regularizar naves, almacenes, invernaderos, balsas o caminos en tu finca de Tenerife. Primero te digo si se puede; después lo tramito hasta la licencia.",
          includes: [
            { title: "Estudio previo", description: "Qué permite el planeamiento en tu parcela antes de que inviertas" },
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
      en: {
        title: "Building projects and permits on rural land",
        name: "Projects and permits",
        shortTitle: "Permits",
        summary: "Farm buildings, storehouses, tool sheds, greenhouses, ponds, reservoirs, irrigation and rural tracks.",
        outcome: "a signed project and the permit application handled through to a decision.",
        heroAlt: "Terraced fields in Anaga with farm buildings above the ocean",
        detail: {
          lead: "For building or regularising farm buildings, storehouses, greenhouses, reservoirs or tracks on your farm in Tenerife. First I tell you whether it can be done; then I handle the application all the way to the permit.",
          includes: [
            { title: "Preliminary study", description: "What planning rules allow on your plot before you invest" },
            { title: "Technical project", description: "Signed report, drawings and budget" },
            { title: "Permit application", description: "Licences and authorisations through to a decision" },
            { title: "Follow-up", description: "Replies to requests from the Town Council and the Cabildo" },
          ],
          includesNote:
            "Farm buildings, storehouses, tool sheds, greenhouses, ponds, reservoirs, irrigation systems and rural tracks.",
          situations: [
            { title: "You are going to build", text: "[Case: a new building on a rural property]" },
            { title: "It is already built", text: "[Case: legalising what already exists]" },
            { title: "You are going to buy", text: "[Case: checking the property before investing]" },
          ],
          steps: [
            { title: "Visit to the farm", duration: "[1 week]" },
            { title: "Planning study", duration: "[1–2 weeks]" },
            { title: "Drafting the project", duration: "[2–4 weeks]" },
            { title: "Permit application", duration: "[Depends on the Town Council]" },
          ],
          faqs: [
            { question: "Can an old building on rural land be legalised?", answer: "[Answer]" },
            { question: "How long does a permit for a farm building take?", answer: "[Answer]" },
            { question: "What happens if planning rules do not allow it?", answer: "[Answer]" },
          ],
          requirements: [
            "Cadastral reference",
            "Land Registry extract (nota simple)",
            "Photos of the farm",
            "What you want to do",
          ],
        },
      },
    },
  },
  {
    slug: "ayudas-y-subvenciones",
    slugEn: "grants-and-subsidies",
    heroSrc: "/images/racimo-platanos.jpg",
    text: {
      es: {
        title: "Ayudas y subvenciones",
        name: "Ayudas y subvenciones",
        shortTitle: "Ayudas",
        summary: "Planes de mejora, jóvenes agricultores y modernización de explotaciones.",
        outcome: "expediente presentado, seguido y justificado.",
        heroAlt: "Racimo de plátanos verdes",
        detail: placeholderDetail("es", "Planes de mejora, jóvenes agricultores y modernización de explotaciones."),
      },
      en: {
        title: "Grants and subsidies",
        name: "Grants and subsidies",
        shortTitle: "Grants",
        summary: "Farm improvement plans, young farmers and modernisation of agricultural holdings.",
        outcome: "an application submitted, followed up and accounted for.",
        heroAlt: "Bunch of green bananas",
        detail: placeholderDetail("en", "Farm improvement plans, young farmers and modernisation of agricultural holdings."),
      },
    },
  },
  {
    slug: "peritaciones-y-tasaciones",
    slugEn: "expert-reports-and-valuations",
    heroSrc: "/images/plataneras-tierra-roja.jpg",
    text: {
      es: {
        title: "Peritaciones y tasaciones",
        name: "Peritaciones y tasaciones",
        shortTitle: "Peritaciones",
        summary: "Fincas, construcciones y cultivos para herencias, compraventas, seguros y juzgados.",
        outcome: "informe pericial firmado.",
        heroAlt: "Fila de plataneras sobre tierra roja en una finca",
        detail: placeholderDetail(
          "es",
          "Fincas, construcciones y cultivos para herencias, compraventas, seguros y juzgados.",
        ),
      },
      en: {
        title: "Expert reports and valuations",
        name: "Expert reports and valuations",
        shortTitle: "Valuations",
        summary: "Farms, buildings and crops for inheritances, sales, insurance and the courts.",
        outcome: "a signed expert report.",
        heroAlt: "Row of banana plants on red soil on a farm",
        detail: placeholderDetail("en", "Farms, buildings and crops for inheritances, sales, insurance and the courts."),
      },
    },
  },
  {
    slug: "topografia-catastro-y-registro",
    slugEn: "surveying-cadastre-and-land-registry",
    heroSrc: "/images/costa-norte-tenerife.jpg",
    text: {
      es: {
        title: "Topografía, catastro y registro",
        name: "Topografía, catastro y registro",
        shortTitle: "Topografía y catastro",
        summary: "Levantamientos, segregaciones, agrupaciones, georreferenciación e IVGA.",
        outcome: "documentación lista para notaría y Registro.",
        heroAlt: "Vista aérea de la costa norte de Tenerife con bancales, plataneras y un pueblo",
        detail: placeholderDetail("es", "Levantamientos, segregaciones, agrupaciones, georreferenciación e IVGA."),
      },
      en: {
        title: "Surveying, cadastre and land registry",
        name: "Surveying, cadastre and land registry",
        shortTitle: "Surveying and cadastre",
        summary: "Land surveys, plot subdivisions and mergers, georeferencing and IVGA.",
        outcome: "documents ready for the notary and the Land Registry.",
        heroAlt: "Aerial view of the north coast of Tenerife with terraces, banana plantations and a village",
        detail: placeholderDetail("en", "Land surveys, plot subdivisions and mergers, georeferencing and IVGA."),
      },
    },
  },
  {
    slug: "industria-agroalimentaria",
    slugEn: "agri-food-industry",
    heroSrc: "/images/paisaje-seco-pitas.jpg",
    text: {
      es: {
        title: "Industria agroalimentaria",
        name: "Industria agroalimentaria",
        shortTitle: "Agroalimentaria",
        // Scope line taken from the mockup's blog category description; the outcome awaits client copy.
        summary: "Licencias, registro sanitario y APPCC para bodegas, queserías y obradores.",
        outcome: "[resultado que recibe el cliente].",
        heroAlt: "Paisaje seco con pitas en el sur de Tenerife",
        detail: placeholderDetail("es", "Licencias, registro sanitario y APPCC para bodegas, queserías y obradores."),
      },
      en: {
        title: "Agri-food industry",
        name: "Agri-food industry",
        shortTitle: "Agri-food",
        summary: "Licences, health registration and APPCC (HACCP) for wineries, cheese dairies and food workshops.",
        outcome: "[outcome the client receives].",
        heroAlt: "Dry landscape with agaves in the south of Tenerife",
        detail: placeholderDetail(
          "en",
          "Licences, health registration and APPCC (HACCP) for wineries, cheese dairies and food workshops.",
        ),
      },
    },
  },
  {
    slug: "palmeras-y-arbolado",
    slugEn: "palms-and-trees",
    heroSrc: "/images/palmera-valle-bancales.jpg",
    text: {
      es: {
        title: "Palmeras y arbolado",
        name: "Palmeras y arbolado",
        shortTitle: "Palmeras",
        summary: "Trasplante, poda o tala, inventarios e informes de estado y riesgo.",
        outcome: "autorización del Cabildo de Tenerife y del Ayuntamiento.",
        heroAlt: "Palmera canaria en un valle con bancales",
        detail: placeholderDetail("es", "Trasplante, poda o tala, inventarios e informes de estado y riesgo."),
      },
      en: {
        title: "Palms and trees",
        name: "Palms and trees",
        shortTitle: "Palms",
        summary: "Transplanting, pruning or felling, tree inventories and condition and risk reports.",
        outcome: "authorisation from the Cabildo de Tenerife and the Town Council.",
        heroAlt: "Canary palm in a valley with terraces",
        detail: placeholderDetail("en", "Transplanting, pruning or felling, tree inventories and condition and risk reports."),
      },
    },
  },
] as const satisfies readonly ServiceEntry[];

export type ServiceId = (typeof entries)[number]["slug"];

/** Every service id (Spanish slug), in catalogue order. */
export const serviceIds: ServiceId[] = entries.map((entry) => entry.slug);

function slugIn(entry: ServiceEntry, locale: Locale): string {
  return locale === "es" ? entry.slug : entry.slugEn;
}

function localize(entry: (typeof entries)[number], locale: Locale): Service {
  const { heroAlt, detail, ...text } = entry.text[locale] as ServiceText;
  return {
    ...text,
    id: entry.slug,
    slug: slugIn(entry, locale),
    detail: { ...detail, hero: { image: { src: entry.heroSrc, alt: heroAlt } } },
  };
}

/** The catalogue in one language. */
export function getServices(locale: Locale): Service[] {
  return entries.map((entry) => localize(entry, locale));
}

/** The service whose slug in `locale` is `slug` (a slug of another language does not match). */
export function findServiceBySlug(locale: Locale, slug: string): Service | undefined {
  const entry = entries.find((item) => slugIn(item, locale) === slug);
  return entry && localize(entry, locale);
}

export function getService(locale: Locale, id: ServiceId): Service {
  const entry = entries.find((item) => item.slug === id);
  if (!entry) {
    throw new Error(`Unknown service id: ${id}`);
  }
  return localize(entry, locale);
}

/** Public paths of a service page in both languages. */
export function serviceAlternates(id: ServiceId): AlternatePaths {
  const entry = entries.find((item) => item.slug === id)!;
  return alternates("service", { es: { slug: entry.slug }, en: { slug: entry.slugEn } });
}

/** Services listed in the footer, in mockup order. */
export const footerServiceIds: ServiceId[] = [
  "proyectos-y-legalizaciones",
  "ayudas-y-subvenciones",
  "peritaciones-y-tasaciones",
  "topografia-catastro-y-registro",
];
