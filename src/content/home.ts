import type { Locale } from "@/i18n/config";
import { site } from "./site";

/**
 * Home page lists (credentials band, process, requirements, service area, FAQ) per language.
 * Section headings and one-line copy live in the dictionaries.
 */
type HomeContent = {
  /** Trust band under the hero: fast replies and the feasibility study, not years of experience. */
  credentials: Array<{ term: string; detail: string }>;
  /** "Quién firma tus proyectos" facts. */
  aboutFacts: Array<{ term: string; detail: string }>;
  steps: Array<{ title: string; description: string; duration: string }>;
  /** "Qué necesitamos de ti", in the order of the section's icons. */
  requirements: [string, string, string, string];
  regions: Array<{ name: string; municipalities: string }>;
  faqs: Array<{ question: string; answer: string }>;
};

export const homeContent: Record<Locale, HomeContent> = {
  es: {
    credentials: [
      { term: "Colegiado", detail: `Ingeniero Agrícola nº ${site.licenseNumber}` },
      { term: "Ámbito", detail: "Tenerife y resto de Canarias" },
      { term: "Respuesta rápida", detail: `Te respondemos en ${site.responseTime.es}` },
      { term: "Estudio previo", detail: "Sabes si es viable antes de invertir" },
    ],
    aboutFacts: [
      { term: "Colegio profesional", detail: `${site.professionalBody}, nº ${site.licenseNumber}` },
      { term: "Formación", detail: "[Titulación]" },
    ],
    steps: [
      {
        title: "Consulta y visita a la finca",
        description: "Vemos juntos la parcela y lo que quieres hacer.",
        duration: "[1 semana]",
      },
      {
        title: "Estudio previo",
        description: "Qué permite el planeamiento en tu parcela, antes de que inviertas.",
        duration: "[1–2 semanas]",
      },
      { title: "Proyecto", description: "Memoria, planos y presupuesto, firmados.", duration: "[2–4 semanas]" },
      {
        title: "Tramitación",
        description: "Presentamos y seguimos el expediente hasta la resolución.",
        duration: "[Según Ayuntamiento y Cabildo]",
      },
    ],
    requirements: [
      "Referencia catastral de la finca",
      "Nota simple del Registro",
      "Fotos de la finca y de lo construido",
      "Una idea de lo que quieres hacer",
    ],
    regions: [
      {
        name: "Norte",
        municipalities:
          "La Orotava, Los Realejos, Puerto de la Cruz, Icod de los Vinos, Garachico, La Guancha, San Juan de la Rambla, Los Silos, Buenavista del Norte y El Tanque",
      },
      {
        name: "Área metropolitana y nordeste",
        municipalities:
          "La Laguna, Santa Cruz de Tenerife, Tegueste, Tacoronte, El Sauzal, La Matanza, La Victoria, Santa Úrsula y El Rosario",
      },
      { name: "Valle de Güímar", municipalities: "Güímar, Arafo y Candelaria" },
      {
        name: "Sur y oeste",
        municipalities:
          "Granadilla de Abona, Arona, San Miguel de Abona, Adeje, Guía de Isora, Santiago del Teide, Vilaflor, Arico y Fasnia",
      },
    ],
    faqs: [
      { question: "¿Se puede legalizar una construcción antigua en suelo rústico?", answer: "[Respuesta]" },
      { question: "¿Qué puedo construir en mi finca rústica?", answer: "[Respuesta]" },
      { question: "¿Cuánto tarda la licencia de una nave agrícola?", answer: "[Respuesta]" },
      { question: "¿Qué ayudas hay para modernizar mi explotación?", answer: "[Respuesta]" },
    ],
  },
  en: {
    credentials: [
      { term: "Registered", detail: `Agricultural Engineer no. ${site.licenseNumber}` },
      { term: "Area", detail: "Tenerife and the rest of the Canary Islands" },
      { term: "Fast replies", detail: `We reply within ${site.responseTime.en}` },
      { term: "Preliminary study", detail: "Know whether it is feasible before you invest" },
    ],
    aboutFacts: [
      { term: "Professional association", detail: `${site.professionalBody}, no. ${site.licenseNumber}` },
      { term: "Education", detail: "[Degree]" },
    ],
    steps: [
      {
        title: "Enquiry and farm visit",
        description: "We look at the plot together and at what you want to do.",
        duration: "[1 week]",
      },
      {
        title: "Preliminary study",
        description: "What planning rules allow on your plot, before you invest.",
        duration: "[1–2 weeks]",
      },
      { title: "Project", description: "Signed report, drawings and budget.", duration: "[2–4 weeks]" },
      {
        title: "Permit application",
        description: "We submit the application and follow it through to a decision.",
        duration: "[Depends on the Town Council and the Cabildo]",
      },
    ],
    requirements: [
      "Cadastral reference of the farm",
      "Land Registry extract (nota simple)",
      "Photos of the farm and of what is built",
      "An idea of what you want to do",
    ],
    regions: [
      {
        name: "North",
        municipalities:
          "La Orotava, Los Realejos, Puerto de la Cruz, Icod de los Vinos, Garachico, La Guancha, San Juan de la Rambla, Los Silos, Buenavista del Norte and El Tanque",
      },
      {
        name: "Metropolitan area and north-east",
        municipalities:
          "La Laguna, Santa Cruz de Tenerife, Tegueste, Tacoronte, El Sauzal, La Matanza, La Victoria, Santa Úrsula and El Rosario",
      },
      { name: "Güímar Valley", municipalities: "Güímar, Arafo and Candelaria" },
      {
        name: "South and west",
        municipalities:
          "Granadilla de Abona, Arona, San Miguel de Abona, Adeje, Guía de Isora, Santiago del Teide, Vilaflor, Arico and Fasnia",
      },
    ],
    faqs: [
      { question: "Can an old building on rural land be legalised?", answer: "[Answer]" },
      { question: "What can I build on my rural property?", answer: "[Answer]" },
      { question: "How long does a permit for a farm building take?", answer: "[Answer]" },
      { question: "What grants are there to modernise my farm?", answer: "[Answer]" },
    ],
  },
};
