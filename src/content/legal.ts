/**
 * Legal pages. Only the usual section headings are provided: every section
 * body is a bracketed placeholder that a lawyer must replace before launch.
 */
export type LegalSection = { heading: string; placeholder: string };

export type LegalDocument = {
  slug: "aviso-legal" | "privacidad" | "cookies";
  title: string;
  description: string;
  sections: LegalSection[];
};

const pending = (topic: string) => `[Contenido pendiente: ${topic}. Lo redacta el abogado.]`;

export const legalNotice =
  "[Texto legal pendiente: esta página solo contiene los apartados habituales. Un abogado debe redactar o revisar su contenido antes de publicar la web.]";

export const legalDocuments: Record<LegalDocument["slug"], LegalDocument> = {
  "aviso-legal": {
    slug: "aviso-legal",
    title: "Aviso legal",
    description: "Aviso legal del sitio web de Proyectos Rústicos.",
    sections: [
      { heading: "Datos identificativos del titular", placeholder: pending("titular, NIF, domicilio, contacto y colegiación") },
      { heading: "Objeto y condiciones de uso", placeholder: pending("objeto del sitio y condiciones de uso") },
      { heading: "Propiedad intelectual e industrial", placeholder: pending("derechos sobre textos, imágenes y marcas") },
      { heading: "Responsabilidad", placeholder: pending("límites de responsabilidad sobre la información publicada") },
      { heading: "Enlaces a otros sitios", placeholder: pending("enlaces externos") },
      { heading: "Legislación aplicable y jurisdicción", placeholder: pending("ley aplicable y tribunales competentes") },
    ],
  },
  privacidad: {
    slug: "privacidad",
    title: "Política de privacidad",
    description: "Cómo trata Proyectos Rústicos los datos personales que recibe a través de la web.",
    sections: [
      { heading: "Responsable del tratamiento", placeholder: pending("identidad y contacto del responsable") },
      { heading: "Datos que se tratan", placeholder: pending("datos recogidos en el formulario de contacto y por otras vías") },
      { heading: "Finalidad del tratamiento", placeholder: pending("para qué se usan los datos") },
      { heading: "Base jurídica", placeholder: pending("base legal de cada tratamiento") },
      { heading: "Plazo de conservación", placeholder: pending("cuánto tiempo se guardan los datos") },
      { heading: "Destinatarios y encargados del tratamiento", placeholder: pending("proveedores con acceso a los datos") },
      { heading: "Derechos de las personas interesadas", placeholder: pending("derechos y cómo ejercerlos") },
      { heading: "Reclamaciones ante la autoridad de control", placeholder: pending("cómo reclamar ante la autoridad de control") },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Política de cookies",
    description: "Qué cookies utiliza la web de Proyectos Rústicos y cómo gestionarlas.",
    sections: [
      { heading: "Qué son las cookies", placeholder: pending("explicación general") },
      { heading: "Cookies que utiliza esta web", placeholder: pending("lista de cookies, finalidad y duración") },
      { heading: "Cómo gestionar o desactivar las cookies", placeholder: pending("configuración del navegador y del panel de consentimiento") },
      { heading: "Cambios en esta política", placeholder: pending("actualizaciones de la política") },
    ],
  },
};

export const legalUpdatedAt = "[Fecha de la última actualización]";
