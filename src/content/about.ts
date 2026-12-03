import { site } from "@/content/site";

/**
 * "Quién soy" copy from the Maqueta B mockup. Bracketed values are
 * placeholders the client must replace with real data.
 */
export const about = {
  portraitPlaceholder: "[Foto real del ingeniero en una finca de Tenerife, de pie y mirando a cámara]",
  workPhotoPlaceholder: "[Foto trabajando: en una finca, con planos o en una visita de obra]",
  intro:
    "[Presentación en primera persona, 3 o 4 líneas: quién eres, de dónde eres, por qué te dedicas a los proyectos en suelo rústico y qué te diferencia.]",
  facts: [
    { term: "Colegiación", value: "[Colegio] nº [—]" },
    { term: "Formación", value: "[Titulación y universidad]" },
    { term: "Respuesta", value: `Te respondo en ${site.responseTime}` },
    { term: "Ámbito", value: "Toda la isla de Tenerife" },
  ],
  story: [
    "[Párrafo 1: tus orígenes y tu relación con el campo canario.]",
    "[Párrafo 2: tu formación y cómo empezaste a trabajar con fincas y explotaciones.]",
    "[Párrafo 3: qué tipo de proyectos haces hoy y para quién.]",
  ],
  principles: [
    {
      title: "Te digo si es viable antes de que inviertas",
      text: "Primero estudio qué permite el planeamiento en tu parcela. Si no se puede, te lo digo claro.",
    },
    {
      title: "Un solo interlocutor",
      text: "Yo redacto, firmo y tramito tu expediente. Siempre sabes con quién hablar y cómo va.",
    },
    {
      title: "Conozco el terreno",
      text: "Trabajo en fincas de toda la isla y con el Cabildo y los ayuntamientos de Tenerife.",
    },
  ],
  timeline: [
    { year: "[Año]", title: "[Titulación]", text: "[Universidad o escuela]" },
    { year: "[Año]", title: "[Primer trabajo o hito]", text: "[Una línea]" },
    { year: "[Año]", title: "[Despacho propio en Tenerife]", text: "[Una línea]" },
  ],
} as const;
