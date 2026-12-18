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
  steps: Array<{ title: string; description: string; duration?: string }>;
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
      { term: "Formación", detail: "Ingeniero Técnico Agrícola" },
    ],
    steps: [
      {
        title: "Consulta y visita a la finca",
        description: "Vemos juntos la parcela y lo que quieres hacer.",
      },
      {
        title: "Estudio previo",
        description: "Qué permite el planeamiento en tu parcela, antes de que inviertas.",
      },
      { title: "Proyecto", description: "Memoria, planos y presupuesto, firmados." },
      {
        title: "Tramitación",
        description: "Presentamos y seguimos el expediente hasta la resolución.",
        duration: "Según Ayuntamiento y Cabildo",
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
      {
        question: "¿Se puede legalizar una construcción antigua en suelo rústico?",
        answer: "Depende de cuándo se terminó y de en qué suelo está. Si la obra lleva terminada más de cuatro años, en general ya no se puede ordenar su derribo y queda «fuera de ordenación»: puedes repararla y conservarla, pero no ampliarla. En suelo rústico de protección ambiental, en dominio público o en bienes catalogados no hay plazo. Legalizarla del todo exige una licencia compatible con el planeamiento actual. Estudiamos tu caso y te decimos qué vía tiene (Ley 4/2017 de Canarias, arts. 361 y 362).",
      },
      {
        question: "¿Qué puedo construir en mi finca rústica?",
        answer: "Depende de la categoría de suelo de tu parcela y de lo que fijen el plan general de tu municipio y el Plan Insular. En suelo rústico se permiten sobre todo construcciones ligadas a la actividad agraria y proporcionadas a la finca: naves, almacenes, cuartos de aperos, invernaderos o balsas. Algunas obras, como los invernaderos de malla sin estructura o los bancales, basta con comunicarlas; las construcciones nuevas necesitan licencia. Antes de que compres o inviertas, te hacemos un estudio previo de lo que admite tu parcela.",
      },
      {
        question: "¿Cuánto tarda la licencia de una nave agrícola?",
        answer: "La ley da al Ayuntamiento tres meses para resolver y notificar la licencia (art. 343 de la Ley 4/2017). Si no contesta en ese plazo, en suelo rústico no se entiende concedida, así que no puedes empezar la obra. Si te piden subsanar documentación, o si la finca está en un espacio natural protegido o necesita informes de otras administraciones, el plazo real se alarga. Por eso entregamos el proyecto completo desde el principio.",
      },
      {
        question: "¿Qué ayudas hay para modernizar mi explotación?",
        answer: "Las principales son las ayudas a inversiones en explotaciones agrarias del Gobierno de Canarias (fondos PEPAC), para maquinaria, invernaderos, riego o ahorro de agua y energía; las líneas propias que convoca cada año el Cabildo de Tenerife; y las ayudas POSEI a la producción. Casi todas piden memoria técnica, presupuestos y la licencia de la obra. Te ayudamos a elegir la convocatoria y preparamos la documentación.",
      },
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
      { term: "Education", detail: "Agricultural Technical Engineer" },
    ],
    steps: [
      {
        title: "Enquiry and farm visit",
        description: "We look at the plot together and at what you want to do.",
      },
      {
        title: "Preliminary study",
        description: "What planning rules allow on your plot, before you invest.",
      },
      { title: "Project", description: "Signed report, drawings and budget." },
      {
        title: "Permit application",
        description: "We submit the application and follow it through to a decision.",
        duration: "Depends on the Town Council and the Cabildo",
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
      {
        question: "Can an old building on rural land be legalised?",
        answer: "It depends on when it was finished and on the type of land. If the work was completed more than four years ago, demolition can generally no longer be ordered and the building becomes “fuera de ordenación” (non-conforming): you may repair and maintain it, but not extend it. On environmentally protected rural land, public land or listed heritage there is no time limit. Full legalisation requires a permit that complies with current planning. We study your case and tell you which route is open (Canary Islands Law 4/2017, arts. 361 and 362).",
      },
      {
        question: "What can I build on my rural property?",
        answer: "It depends on your plot's land category and on what your municipality's general plan and the Island Plan allow. Rural land mainly allows buildings linked to farming and in proportion to the property: farm buildings, stores, tool sheds, greenhouses or water reservoirs. Some works, such as mesh greenhouses without a frame or terraces, only need prior notice; new buildings need a permit. Before you buy or invest, we carry out a preliminary study of what your plot allows.",
      },
      {
        question: "How long does a permit for a farm building take?",
        answer: "The law gives the Town Council three months to decide and notify the permit (art. 343 of Law 4/2017). If it does not answer in time, on rural land the permit is not deemed granted, so you cannot start the work. If you are asked to correct documents, or if the property lies in a protected natural area or needs reports from other authorities, it takes longer. That is why we hand in a complete project from the start.",
      },
      {
        question: "What grants are there to modernise my farm?",
        answer: "The main ones are the Canary Islands Government grants for farm investment (PEPAC funds) for machinery, greenhouses, irrigation or water and energy savings; the schemes the Cabildo de Tenerife opens each year; and the POSEI production aid. Most of them require a technical report, quotes and the building permit. We help you choose the right call and prepare the paperwork.",
      },
    ],
  },
};
