import type { Locale } from "@/i18n/config";
import { site } from "./site";

/**
 * "Quiénes somos" copy from the Maqueta B mockup, per language. Bracketed values are
 * placeholders the client must replace with real data.
 */
type AboutContent = {
  portraitPlaceholder: string;
  workPhotoPlaceholder: string;
  intro: string;
  facts: Array<{ term: string; value: string }>;
  story: string[];
  principles: Array<{ title: string; text: string }>;
  timeline: Array<{ year: string; title: string; text: string }>;
};

export const aboutContent: Record<Locale, AboutContent> = {
  es: {
    portraitPlaceholder: "[Foto real del ingeniero en una finca de Tenerife, de pie y mirando a cámara]",
    workPhotoPlaceholder: "[Foto trabajando: en una finca, con planos o en una visita de obra]",
    intro:
      "[Presentación en primera persona del plural, 3 o 4 líneas: quiénes somos, de dónde somos, por qué nos dedicamos a los proyectos en suelo rústico y qué nos diferencia.]",
    facts: [
      { term: "Colegiación", value: `${site.professionalBody}, nº ${site.licenseNumber}` },
      { term: "Formación", value: "[Titulación y universidad]" },
      { term: "Respuesta", value: `Te respondemos en ${site.responseTime.es}` },
      { term: "Ámbito", value: "Tenerife y resto de Canarias" },
    ],
    story: [
      "[Párrafo 1: nuestros orígenes y nuestra relación con el campo canario.]",
      "[Párrafo 2: nuestra formación y cómo empezamos a trabajar con fincas y explotaciones.]",
      "[Párrafo 3: qué tipo de proyectos hacemos hoy y para quién.]",
    ],
    principles: [
      {
        title: "Te decimos si es viable antes de que inviertas",
        text: "Primero estudiamos qué permite el planeamiento en tu parcela. Si no se puede, te lo decimos claro.",
      },
      {
        title: "Un solo interlocutor",
        text: "Redactamos, firmamos y tramitamos tu expediente. Siempre sabes con quién hablar y cómo va.",
      },
      {
        title: "Conocemos el terreno",
        text: "Trabajamos en fincas de toda la isla y con el Cabildo y los ayuntamientos de Tenerife.",
      },
    ],
    timeline: [
      { year: "[Año]", title: "[Titulación]", text: "[Universidad o escuela]" },
      { year: "[Año]", title: "[Primer trabajo o hito]", text: "[Una línea]" },
      { year: "[Año]", title: "[Despacho propio en Tenerife]", text: "[Una línea]" },
    ],
  },
  en: {
    portraitPlaceholder: "[Real photo of the engineer on a farm in Tenerife, standing and looking at the camera]",
    workPhotoPlaceholder: "[Photo at work: on a farm, with drawings or on a site visit]",
    intro:
      "[First-person plural introduction, 3 or 4 lines: who we are, where we are from, why we work on projects on rural land and what sets us apart.]",
    facts: [
      { term: "Registration", value: `${site.professionalBody}, no. ${site.licenseNumber}` },
      { term: "Education", value: "[Degree and university]" },
      { term: "Reply time", value: `We reply within ${site.responseTime.en}` },
      { term: "Area", value: "Tenerife and the rest of the Canary Islands" },
    ],
    story: [
      "[Paragraph 1: our roots and our connection with Canary Islands farming.]",
      "[Paragraph 2: our education and how we started working with farms and agricultural holdings.]",
      "[Paragraph 3: what kind of projects we do today and for whom.]",
    ],
    principles: [
      {
        title: "We tell you whether it is feasible before you invest",
        text: "First we study what planning rules allow on your plot. If it cannot be done, we tell you plainly.",
      },
      {
        title: "A single point of contact",
        text: "We draft, sign and submit your application. You always know who to talk to and how it is going.",
      },
      {
        title: "We know the ground",
        text: "We work on farms all over the island and with the Cabildo and the town councils of Tenerife.",
      },
    ],
    timeline: [
      { year: "[Year]", title: "[Degree]", text: "[University or school]" },
      { year: "[Year]", title: "[First job or milestone]", text: "[One line]" },
      { year: "[Year]", title: "[Own practice in Tenerife]", text: "[One line]" },
    ],
  },
};
