import type { Locale } from "@/i18n/config";
import { site } from "./site";

/**
 * "Quiénes somos" copy from the Maqueta B mockup, per language. Bracketed values are
 * placeholders the client must replace with real data.
 */
type AboutContent = {
  portraitPlaceholder: string;
  intro: string;
  facts: Array<{ term: string; value: string }>;
  principles: Array<{ title: string; text: string }>;
};

export const aboutContent: Record<Locale, AboutContent> = {
  es: {
    portraitPlaceholder: "[Foto real del ingeniero en una finca de Tenerife, de pie y mirando a cámara]",
    intro:
      "Somos un despacho de ingeniería agrícola en Tenerife. Redactamos, firmamos y tramitamos proyectos en suelo rústico: naves y construcciones agrícolas, legalizaciones, ayudas, peritaciones y topografía. Antes de que inviertas, te decimos qué permite tu parcela.",
    facts: [
      { term: "Colegiación", value: `${site.professionalBody}, nº ${site.licenseNumber}` },
      { term: "Formación", value: "Ingeniero Técnico Agrícola" },
      { term: "Respuesta", value: `Te respondemos en ${site.responseTime.es}` },
      { term: "Ámbito", value: "Tenerife y resto de Canarias" },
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
  },
  en: {
    portraitPlaceholder: "[Real photo of the engineer on a farm in Tenerife, standing and looking at the camera]",
    intro:
      "We are an agricultural engineering practice in Tenerife. We draft, sign and submit projects on rural land: farm buildings, legalisations, grants, expert reports and surveying. Before you invest, we tell you what your plot allows.",
    facts: [
      { term: "Registration", value: `${site.professionalBody}, no. ${site.licenseNumber}` },
      { term: "Education", value: "Agricultural Technical Engineer" },
      { term: "Reply time", value: `We reply within ${site.responseTime.en}` },
      { term: "Area", value: "Tenerife and the rest of the Canary Islands" },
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
  },
};
