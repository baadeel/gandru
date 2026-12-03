import type { Locale } from "@/i18n/config";

/**
 * Legal pages per language. Only the usual section headings are provided: every
 * section body is a bracketed placeholder that a lawyer must replace before launch.
 */
export type LegalSection = { heading: string; placeholder: string };

/** Legal pages, named after their routes in `src/i18n/routes.ts`. */
export type LegalKey = "legalNotice" | "privacy" | "cookies";

export type LegalDocument = {
  title: string;
  description: string;
  sections: LegalSection[];
};

type LegalContent = {
  notice: string;
  updatedAt: string;
  documents: Record<LegalKey, LegalDocument>;
};

const pendingEs = (topic: string) => `[Contenido pendiente: ${topic}. Lo redacta el abogado.]`;
const pendingEn = (topic: string) => `[Content pending: ${topic}. To be written by the lawyer.]`;

export const legalContent: Record<Locale, LegalContent> = {
  es: {
    notice:
      "[Texto legal pendiente: esta página solo contiene los apartados habituales. Un abogado debe redactar o revisar su contenido antes de publicar la web.]",
    updatedAt: "[Fecha de la última actualización]",
    documents: {
      legalNotice: {
        title: "Aviso legal",
        description: "Aviso legal del sitio web de Proyectos Rústicos.",
        sections: [
          { heading: "Datos identificativos del titular", placeholder: pendingEs("titular, NIF, domicilio, contacto y colegiación") },
          { heading: "Objeto y condiciones de uso", placeholder: pendingEs("objeto del sitio y condiciones de uso") },
          { heading: "Propiedad intelectual e industrial", placeholder: pendingEs("derechos sobre textos, imágenes y marcas") },
          { heading: "Responsabilidad", placeholder: pendingEs("límites de responsabilidad sobre la información publicada") },
          { heading: "Enlaces a otros sitios", placeholder: pendingEs("enlaces externos") },
          { heading: "Legislación aplicable y jurisdicción", placeholder: pendingEs("ley aplicable y tribunales competentes") },
        ],
      },
      privacy: {
        title: "Política de privacidad",
        description: "Cómo trata Proyectos Rústicos los datos personales que recibe a través de la web.",
        sections: [
          { heading: "Responsable del tratamiento", placeholder: pendingEs("identidad y contacto del responsable") },
          { heading: "Datos que se tratan", placeholder: pendingEs("datos recogidos en el formulario de contacto y por otras vías") },
          { heading: "Finalidad del tratamiento", placeholder: pendingEs("para qué se usan los datos") },
          { heading: "Base jurídica", placeholder: pendingEs("base legal de cada tratamiento") },
          { heading: "Plazo de conservación", placeholder: pendingEs("cuánto tiempo se guardan los datos") },
          { heading: "Destinatarios y encargados del tratamiento", placeholder: pendingEs("proveedores con acceso a los datos") },
          { heading: "Derechos de las personas interesadas", placeholder: pendingEs("derechos y cómo ejercerlos") },
          { heading: "Reclamaciones ante la autoridad de control", placeholder: pendingEs("cómo reclamar ante la autoridad de control") },
        ],
      },
      cookies: {
        title: "Política de cookies",
        description: "Qué cookies utiliza la web de Proyectos Rústicos y cómo gestionarlas.",
        sections: [
          { heading: "Qué son las cookies", placeholder: pendingEs("explicación general") },
          { heading: "Cookies que utiliza esta web", placeholder: pendingEs("lista de cookies, finalidad y duración") },
          { heading: "Cómo gestionar o desactivar las cookies", placeholder: pendingEs("configuración del navegador y del panel de consentimiento") },
          { heading: "Cambios en esta política", placeholder: pendingEs("actualizaciones de la política") },
        ],
      },
    },
  },
  en: {
    notice:
      "[Legal text pending: this page only contains the usual sections. A lawyer must write or review its content before the website goes live.]",
    updatedAt: "[Date of the last update]",
    documents: {
      legalNotice: {
        title: "Legal notice",
        description: "Legal notice of the Proyectos Rústicos website.",
        sections: [
          { heading: "Owner identification", placeholder: pendingEn("owner, tax ID, address, contact details and professional registration") },
          { heading: "Purpose and terms of use", placeholder: pendingEn("purpose of the site and terms of use") },
          { heading: "Intellectual and industrial property", placeholder: pendingEn("rights over texts, images and trademarks") },
          { heading: "Liability", placeholder: pendingEn("limits of liability for the published information") },
          { heading: "Links to other websites", placeholder: pendingEn("external links") },
          { heading: "Applicable law and jurisdiction", placeholder: pendingEn("applicable law and competent courts") },
        ],
      },
      privacy: {
        title: "Privacy policy",
        description: "How Proyectos Rústicos handles the personal data it receives through the website.",
        sections: [
          { heading: "Data controller", placeholder: pendingEn("identity and contact details of the controller") },
          { heading: "Data processed", placeholder: pendingEn("data collected through the contact form and by other means") },
          { heading: "Purpose of processing", placeholder: pendingEn("what the data is used for") },
          { heading: "Legal basis", placeholder: pendingEn("legal basis for each processing activity") },
          { heading: "Retention period", placeholder: pendingEn("how long the data is kept") },
          { heading: "Recipients and processors", placeholder: pendingEn("providers with access to the data") },
          { heading: "Rights of data subjects", placeholder: pendingEn("rights and how to exercise them") },
          { heading: "Complaints to the supervisory authority", placeholder: pendingEn("how to lodge a complaint with the supervisory authority") },
        ],
      },
      cookies: {
        title: "Cookie policy",
        description: "Which cookies the Proyectos Rústicos website uses and how to manage them.",
        sections: [
          { heading: "What cookies are", placeholder: pendingEn("general explanation") },
          { heading: "Cookies used on this website", placeholder: pendingEn("list of cookies, purpose and duration") },
          { heading: "How to manage or disable cookies", placeholder: pendingEn("browser settings and the consent panel") },
          { heading: "Changes to this policy", placeholder: pendingEn("policy updates") },
        ],
      },
    },
  },
};
