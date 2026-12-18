import type { Locale } from "@/i18n/config";
import { alternates, type AlternatePaths } from "@/i18n/routes";

/**
 * Service catalogue. Layout follows the Maqueta B mockup ("Servicio" template);
 * copy is written from the client's answers and the FAQ research, with legal
 * references checked against the official texts (BOE, BOC).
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
  /** "Cómo lo hacemos" steps, optionally with a timing note. */
  steps: Array<{ title: string; duration?: string }>;
  faqs: Array<{ question: string; answer: string }>;
  /** "Qué necesitamos de ti" checklist. */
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
        summary:
          "Naves, cuartos de aperos, invernaderos, balsas, riego, caminos e instalaciones ganaderas, y legalización de lo ya construido.",
        outcome: "proyecto firmado y licencia tramitada hasta la resolución.",
        heroAlt: "Bancales de Anaga con construcciones agrícolas sobre el océano",
        detail: {
          lead: "Para construir o regularizar naves, almacenes, invernaderos, balsas o caminos en tu finca de Tenerife. Primero te decimos si se puede; después lo tramitamos hasta la licencia.",
          includes: [
            { title: "Estudio del terreno", description: "Qué tipo de terreno es y qué permite el planeamiento antes de que inviertas" },
            { title: "Proyecto técnico", description: "Memoria con sus anejos, planos y pliego de condiciones, firmados" },
            { title: "Seguridad y presupuesto", description: "Estudio de seguridad y salud y presupuesto de la obra" },
            { title: "Tramitación", description: "Licencia de obra hasta la resolución, con los requerimientos del Ayuntamiento y el Cabildo" },
          ],
          includesNote:
            "Naves y almacenes, cuartos de aperos, invernaderos, estanques, balsas y aljibes, sistemas de riego, caminos y accesos rurales, muros, bancales y movimientos de tierra, instalaciones ganaderas, placas solares y autoconsumo en la finca, legalización de construcciones existentes, declaración de interés público ante el Cabildo (la antigua calificación territorial), certificados de antigüedad y de situación urbanística, dirección de obra, evaluación de impacto ambiental y asesoramiento para comprar una finca.",
          situations: [
            {
              title: "Vas a construir",
              text: "Por ejemplo, plantar frutales, vallar la finca y ponerla a producir para vender la fruta: necesitas licencia de obra y un proyecto que la respalde.",
            },
            {
              title: "Ya está construido",
              text: "Tienes un almacén, un cuarto de aperos o un estanque sin licencia, quizá heredado. Vemos cuándo se terminó y en qué suelo está, y te decimos si se puede legalizar o qué puedes hacer con él.",
            },
            {
              title: "Vas a comprar",
              text: "Antes de firmar, comprobamos la categoría del suelo, lo que permite el planeamiento, la superficie real y si lo construido tiene licencia. Así sabes qué compras y qué podrás hacer en la finca.",
            },
          ],
          steps: [
            { title: "Visita a la finca" },
            { title: "Estudio de planeamiento" },
            { title: "Redacción del proyecto" },
            { title: "Tramitación", duration: "Según Ayuntamiento" },
          ],
          faqs: [
            {
              question: "¿Se puede legalizar una construcción antigua en suelo rústico?",
              answer: "Depende de cuándo se terminó y de en qué suelo está. Si la obra lleva terminada más de cuatro años, en general ya no se puede ordenar su derribo y queda «fuera de ordenación»: puedes repararla y conservarla, pero no ampliarla. En suelo rústico de protección ambiental, en dominio público o en bienes catalogados no hay plazo. Legalizarla del todo exige una licencia compatible con el planeamiento actual. Estudiamos tu caso y te decimos qué vía tiene (Ley 4/2017 de Canarias, arts. 361 y 362).",
            },
            {
              question: "¿Cuánto tarda la licencia de una nave agrícola?",
              answer: "La ley da al Ayuntamiento tres meses para resolver y notificar la licencia (art. 343 de la Ley 4/2017). Si no contesta en ese plazo, en suelo rústico no se entiende concedida, así que no puedes empezar la obra. Si te piden subsanar documentación, o si la finca está en un espacio natural protegido o necesita informes de otras administraciones, el plazo real se alarga. Por eso entregamos el proyecto completo desde el principio.",
            },
            {
              question: "¿Qué pasa si el planeamiento no lo permite?",
              answer: "Entonces no se puede conceder la licencia, y aunque el Ayuntamiento no conteste, ese silencio nunca da por autorizada una obra contraria al planeamiento (art. 345 de la Ley 4/2017). Muchas veces hay alternativa: cambiar el tamaño, el sitio dentro de la finca o el uso de la construcción para que encaje en lo que sí se admite. Si es un uso no agrario que el planeamiento no prohíbe pero tampoco regula con detalle, puede autorizarse con una declaración previa de interés público o social del Cabildo, salvo en suelo rústico de protección ambiental o agraria (arts. 62 y 77). Te lo decimos antes de redactar nada, para que no pagues un proyecto que no va a salir.",
            },
          ],
          requirements: ["Referencia catastral", "Nota simple del Registro", "Fotos de la finca", "Qué quieres hacer"],
        },
      },
      en: {
        title: "Building projects and permits on rural land",
        name: "Projects and permits",
        shortTitle: "Permits",
        summary:
          "Farm buildings, tool sheds, greenhouses, reservoirs, irrigation, tracks and livestock buildings, and legalising what is already built.",
        outcome: "a signed project and the permit application handled through to a decision.",
        heroAlt: "Terraced fields in Anaga with farm buildings above the ocean",
        detail: {
          lead: "For building or regularising farm buildings, storehouses, greenhouses, reservoirs or tracks on your farm in Tenerife. First we tell you whether it can be done; then we handle the application all the way to the permit.",
          includes: [
            { title: "Site study", description: "What kind of land it is and what planning rules allow before you invest" },
            { title: "Technical project", description: "Signed report with its annexes, drawings and specifications" },
            { title: "Safety and budget", description: "Health and safety study and the budget for the works" },
            { title: "Permit application", description: "Building permit through to a decision, including requests from the Town Council and the Cabildo" },
          ],
          includesNote:
            "Farm buildings and storehouses, tool sheds, greenhouses, ponds, reservoirs and water tanks, irrigation systems, rural tracks and access roads, walls, terraces and earthworks, livestock buildings, solar panels and self-consumption on the farm, legalising existing buildings, declarations of public interest from the Cabildo (formerly “calificación territorial”), certificates of age and planning status, site supervision, environmental impact assessment and advice before buying a farm.",
          situations: [
            {
              title: "You are going to build",
              text: "For example, planting fruit trees, fencing the farm and getting it producing to sell the fruit: you need a building permit and a project to support it.",
            },
            {
              title: "It is already built",
              text: "You have a storehouse, tool shed or pond built without a permit, perhaps inherited. We check when it was finished and what land it stands on, and tell you whether it can be legalised or what you can do with it.",
            },
            {
              title: "You are going to buy",
              text: "Before you sign, we check the land category, what planning rules allow, the real surface area and whether the buildings have a permit. That way you know what you are buying and what you will be able to do on the farm.",
            },
          ],
          steps: [
            { title: "Visit to the farm" },
            { title: "Planning study" },
            { title: "Drafting the project" },
            { title: "Permit application", duration: "Depends on the Town Council" },
          ],
          faqs: [
            {
              question: "Can an old building on rural land be legalised?",
              answer: "It depends on when it was finished and on the type of land. If the work was completed more than four years ago, demolition can generally no longer be ordered and the building becomes “fuera de ordenación” (non-conforming): you may repair and maintain it, but not extend it. On environmentally protected rural land, public land or listed heritage there is no time limit. Full legalisation requires a permit that complies with current planning. We study your case and tell you which route is open (Canary Islands Law 4/2017, arts. 361 and 362).",
            },
            {
              question: "How long does a permit for a farm building take?",
              answer: "The law gives the Town Council three months to decide and notify the permit (art. 343 of Law 4/2017). If it does not answer in time, on rural land the permit is not deemed granted, so you cannot start the work. If you are asked to correct documents, or if the property lies in a protected natural area or needs reports from other authorities, it takes longer. That is why we hand in a complete project from the start.",
            },
            {
              question: "What happens if planning rules do not allow it?",
              answer: "Then the permit cannot be granted, and even if the Town Council does not answer, that silence never counts as approval for works that go against planning (art. 345 of Law 4/2017). There is often an alternative: changing the size, the position on the farm or the use of the building so that it fits what is allowed. A non-farming use that planning does not prohibit but does not regulate in detail either can be authorised with a prior declaration of public or social interest from the Cabildo, except on rural land protected for environmental or farming reasons (arts. 62 and 77). We tell you before drafting anything, so you do not pay for a project that will not get through.",
            },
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
        summary: "Jóvenes agricultores, modernización de explotaciones, ayudas del Cabildo, PAC y POSEI, y alta en el REAC.",
        outcome: "expediente presentado, seguido y justificado.",
        heroAlt: "Racimo de plátanos verdes",
        detail: {
          lead: "Para pedir las ayudas a las que puedes optar como agricultor en Tenerife: instalación de jóvenes, modernización de la explotación, líneas del Cabildo, PAC y POSEI. Preparamos la parte técnica, seguimos el expediente y lo justificamos.",
          includes: [
            { title: "Elección de la ayuda", description: "Qué convocatoria encaja con tu explotación y tu inversión, y si cumples los requisitos" },
            { title: "Plan empresarial o memoria", description: "El plan o la memoria técnica que pide la convocatoria, con sus presupuestos" },
            { title: "Presentación y seguimiento", description: "Solicitud en plazo y respuesta a los requerimientos de la Administración" },
            { title: "Justificación", description: "Memorias y documentación para cobrar la ayuda concedida" },
          ],
          includesNote:
            "Incorporación de jóvenes agricultores, planes de mejora y modernización de explotaciones, ayudas del Cabildo de Tenerife, solicitudes PAC y POSEI, alta en el REAC y justificación de ayudas ya concedidas.",
          situations: [
            {
              title: "Empiezas en la agricultura",
              text: "Tienes 18 años o más, no cumples 41 este año y vas a ser titular de una explotación por primera vez: la ayuda a jóvenes agricultores exige un plan empresarial viable que hay que defender ante un comité.",
            },
            {
              title: "Vas a invertir en tu finca",
              text: "Un invernadero, mejoras en el riego o nuevas plantaciones: las ayudas a la modernización de explotaciones pueden cubrir parte de la inversión.",
            },
            {
              title: "Ya te la han concedido",
              text: "Tienes una ayuda aprobada y llega el momento de justificarla: preparamos las memorias y la documentación para que no te quedes sin cobrarla.",
            },
          ],
          steps: [
            { title: "Revisión de tu explotación" },
            { title: "Elección de la ayuda" },
            { title: "Preparación del expediente" },
            { title: "Presentación y justificación" },
          ],
          faqs: [
            {
              question: "¿Qué ayudas hay para jóvenes agricultores?",
              answer: "La principal es la subvención del Gobierno de Canarias para el establecimiento de personas jóvenes agricultoras, dentro del PEPAC 2023-2027. Puedes pedirla si tienes 18 años o más, no cumples 41 en el año de la solicitud, vives en la isla donde te instalas y vas a ser titular por primera vez de una explotación prioritaria (o lo será al terminar el plan). Hay que presentar un plan empresarial viable, defenderlo ante un comité y mantener la actividad al menos cinco años. La convocatoria se abre cada año en febrero, hasta 2028.",
            },
            {
              question: "¿Tengo que estar en el REAC?",
              answer: "El Registro de Explotaciones Agrícolas de Canarias (REAC), creado por el Decreto 18/2025, reúne en un solo registro electrónico los datos de las explotaciones. Si estás en el Registro Vitícola o has pedido ayudas POSEI, la Consejería te ha podido dar de alta de oficio y solo tendrías que completar o corregir tus datos. Si no figuras, tramitamos el alta. Lo comprobamos antes de pedir cualquier ayuda.",
            },
            {
              question: "¿Qué documentación piden?",
              answer: "Depende de la convocatoria, pero casi siempre: los datos de la explotación, un plan empresarial o una memoria técnica de la inversión, presupuestos y, si hay obra, la licencia o la comunicación previa. Cada convocatoria fija sus plazos y cuánto cubre, así que lo revisamos en las bases antes de presentar nada.",
            },
          ],
          requirements: [
            "DNI o NIF del titular",
            "Referencia catastral de la finca",
            "Qué quieres hacer o en qué vas a invertir",
            "Presupuestos, si ya los tienes",
          ],
        },
      },
      en: {
        title: "Grants and subsidies",
        name: "Grants and subsidies",
        shortTitle: "Grants",
        summary: "Young farmers, farm modernisation, Cabildo grants, CAP and POSEI, and registration in the REAC.",
        outcome: "an application submitted, followed up and accounted for.",
        heroAlt: "Bunch of green bananas",
        detail: {
          lead: "For applying for the grants open to you as a farmer in Tenerife: setting up as a young farmer, modernising your holding, Cabildo schemes, CAP and POSEI. We prepare the technical side, follow the application and account for the grant.",
          includes: [
            { title: "Choosing the grant", description: "Which call fits your holding and your investment, and whether you meet the requirements" },
            { title: "Business plan or report", description: "The plan or technical report the call asks for, with its quotes" },
            { title: "Submission and follow-up", description: "Application on time and answers to the authorities' requests" },
            { title: "Accounting for the grant", description: "Reports and paperwork to get the awarded grant paid" },
          ],
          includesNote:
            "Young farmers setting up, farm improvement and modernisation plans, Cabildo de Tenerife grants, CAP and POSEI applications, registration in the REAC and accounting for grants already awarded.",
          situations: [
            {
              title: "You are starting out in farming",
              text: "You are 18 or over, will not turn 41 this year and are about to run a holding for the first time: the young farmers grant requires a viable business plan that you present to a committee.",
            },
            {
              title: "You are going to invest in your farm",
              text: "A greenhouse, better irrigation or new plantings: farm modernisation grants can cover part of the investment.",
            },
            {
              title: "It has already been awarded",
              text: "Your grant has been approved and now it has to be accounted for: we prepare the reports and paperwork so that you do not miss the payment.",
            },
          ],
          steps: [
            { title: "Review of your holding" },
            { title: "Choosing the grant" },
            { title: "Preparing the application" },
            { title: "Submission and accounting" },
          ],
          faqs: [
            {
              question: "What grants are there for young farmers?",
              answer: "The main one is the Canary Islands Government grant for young farmers setting up, under the CAP Strategic Plan (PEPAC) 2023-2027. You can apply if you are 18 or over, do not turn 41 in the year you apply, live on the island where you set up and will become the holder of a priority farm holding for the first time (or it will qualify as one when the plan ends). You must present a viable business plan, defend it before a committee and keep farming for at least five years. The call opens every February until 2028.",
            },
            {
              question: "Do I need to be in the REAC?",
              answer: "The Canary Islands Register of Agricultural Holdings (REAC), set up by Decree 18/2025, brings the data on farm holdings together in a single electronic register. If you are in the Vineyard Register or have applied for POSEI aid, the regional ministry may already have registered you, and you would only need to complete or correct your details. If you are not listed, we handle the registration. We check this before applying for any grant.",
            },
            {
              question: "What documents do they ask for?",
              answer: "It depends on the call, but almost always: details of the holding, a business plan or a technical report on the investment, quotes and, if there are works, the building permit or the prior notice. Each call sets its own deadlines and how much it covers, so we check the rules before submitting anything.",
            },
          ],
          requirements: [
            "ID or tax number of the holder",
            "Cadastral reference of the farm",
            "What you want to do or invest in",
            "Quotes, if you already have them",
          ],
        },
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
        summary:
          "Fincas, construcciones y cultivos para herencias, compraventas, expropiaciones, seguros y juzgados, e informes agronómicos.",
        outcome: "informe pericial firmado.",
        heroAlt: "Fila de plataneras sobre tierra roja en una finca",
        detail: {
          lead: "Para saber cuánto vale una finca rústica o cuánto se ha perdido en un cultivo, con un informe firmado que sirva ante herederos, compradores, aseguradoras, la Administración o el juzgado.",
          includes: [
            { title: "Visita a la finca", description: "Revisamos el terreno, los cultivos, el agua, los accesos y lo construido" },
            { title: "Valoración", description: "Valor de la finca o de los daños, con el método explicado paso a paso" },
            { title: "Informe firmado", description: "Informe pericial firmado por ingeniero colegiado, listo para presentar" },
            { title: "Defensa del informe", description: "Ratificación en el juzgado o respuesta a la otra parte cuando hace falta" },
          ],
          includesNote:
            "Tasación de fincas rústicas para herencias y compraventas, peritaje de daños en cultivos o fincas, peritaciones judiciales, valoraciones por expropiación, informes para seguros agrarios e informes agronómicos.",
          situations: [
            {
              title: "Herencia o venta",
              text: "Hay que repartir una finca entre herederos o ponerle precio para venderla: necesitas un valor real, explicado, que todos puedan revisar.",
            },
            {
              title: "Expropiación",
              text: "Una carretera u otra obra pública se lleva parte de tu finca: la valoración que presentas, la hoja de aprecio, puede ir avalada por un perito.",
            },
            {
              title: "Daños en el cultivo",
              text: "Una obra de un tercero, una filtración, un incendio o un temporal: cuantificamos lo perdido para tu reclamación o tu seguro agrario.",
            },
          ],
          steps: [
            { title: "Visita a la finca" },
            { title: "Revisión de la documentación" },
            { title: "Valoración" },
            { title: "Entrega del informe" },
          ],
          faqs: [
            {
              question: "¿Necesito una tasación para una herencia o para vender?",
              answer: "No siempre es obligatoria, pero te da un valor real y justificado para repartir entre herederos, negociar una venta o comprobar si un precio es razonable. Para los impuestos, la Agencia Tributaria Canaria permite pedir una valoración previa de fincas rústicas antes de declarar. Te decimos si en tu caso compensa una tasación completa.",
            },
            {
              question: "¿Qué se tiene en cuenta al tasar una finca rústica?",
              answer: "La superficie real, la categoría de suelo y lo que permite el planeamiento, el agua y el riego, los cultivos, los accesos y las construcciones. También importa si lo construido tiene licencia o está fuera de ordenación. El alcance del informe cambia según para qué sea: reparto, compraventa, garantía o expropiación.",
            },
            {
              question: "¿Cómo reclamo los daños en mi cultivo?",
              answer: "Lo primero es documentarlos pronto, antes de que se pierdan las pruebas: fotos, fechas y una visita técnica. Si tienes seguro agrario, la aseguradora hace su propia peritación y nuestro informe te sirve para revisarla. Si el daño lo causó otra persona, por una obra, una filtración o un incendio, el informe pericial cuantifica la pérdida y es la prueba técnica de tu reclamación, también en el juzgado.",
            },
          ],
          requirements: [
            "Referencia catastral",
            "Nota simple del Registro",
            "Para qué necesitas el informe",
            "Escrituras, fotos o facturas que ya tengas",
          ],
        },
      },
      en: {
        title: "Expert reports and valuations",
        name: "Expert reports and valuations",
        shortTitle: "Valuations",
        summary:
          "Farms, buildings and crops for inheritances, sales, compulsory purchase, insurance and the courts, and agronomic reports.",
        outcome: "a signed expert report.",
        heroAlt: "Row of banana plants on red soil on a farm",
        detail: {
          lead: "For finding out what a rural property is worth or how much a crop has lost, with a signed report that holds up before heirs, buyers, insurers, the authorities or the courts.",
          includes: [
            { title: "Visit to the farm", description: "We inspect the land, crops, water, access and buildings" },
            { title: "Valuation", description: "Value of the property or of the damage, with the method explained step by step" },
            { title: "Signed report", description: "Expert report signed by a registered engineer, ready to submit" },
            { title: "Standing by the report", description: "Confirming it in court or answering the other side when needed" },
          ],
          includesNote:
            "Valuation of rural properties for inheritances and sales, assessment of damage to crops or farms, expert reports for the courts, valuations for compulsory purchase, reports for farm insurance and agronomic reports.",
          situations: [
            {
              title: "Inheritance or sale",
              text: "A farm has to be shared among heirs or priced for sale: you need a real, explained value that everyone can check.",
            },
            {
              title: "Compulsory purchase",
              text: "A road or other public works takes part of your farm: the valuation you submit, the “hoja de aprecio”, can be backed by an expert.",
            },
            {
              title: "Crop damage",
              text: "Third-party works, a leak, a fire or a storm: we quantify the loss for your claim or your farm insurance.",
            },
          ],
          steps: [
            { title: "Visit to the farm" },
            { title: "Review of the documents" },
            { title: "Valuation" },
            { title: "Delivery of the report" },
          ],
          faqs: [
            {
              question: "Do I need a valuation for an inheritance or a sale?",
              answer: "It is not always compulsory, but it gives you a real, justified value to share among heirs, negotiate a sale or check whether a price is reasonable. For tax purposes, the Canary Islands Tax Agency lets you request a prior valuation of rural properties before you file. We tell you whether a full valuation is worth it in your case.",
            },
            {
              question: "What is taken into account when valuing a rural property?",
              answer: "The real surface area, the land category and what planning rules allow, water and irrigation, crops, access and buildings. It also matters whether the buildings have a permit or are “fuera de ordenación” (non-conforming). The scope of the report changes with its purpose: sharing out, sale, collateral or compulsory purchase.",
            },
            {
              question: "How do I claim for damage to my crop?",
              answer: "First, record it quickly, before the evidence is lost: photos, dates and a technical visit. If you have farm insurance, the insurer carries out its own assessment and our report helps you review it. If someone else caused the damage, through works, a leak or a fire, the expert report quantifies the loss and is the technical evidence for your claim, in court too.",
            },
          ],
          requirements: [
            "Cadastral reference",
            "Land Registry extract (nota simple)",
            "What you need the report for",
            "Deeds, photos or invoices you already have",
          ],
        },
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
        summary: "Levantamientos, segregaciones, agrupaciones, georreferenciación e IVGA, corrección de superficie, deslindes y replanteos.",
        outcome: "documentación lista para notaría y Registro.",
        heroAlt: "Vista aérea de la costa norte de Tenerife con bancales, plataneras y un pueblo",
        detail: {
          lead: "Para medir tu finca, dividirla o unirla con otra, y conseguir que coincidan la realidad, el Catastro y el Registro. Te entregamos la documentación lista para la notaría y el Registro.",
          includes: [
            { title: "Levantamiento topográfico", description: "Medición georreferenciada de la finca, sus linderos y lo construido" },
            { title: "Representación gráfica e IVGA", description: "Representación gráfica alternativa con su informe de validación del Catastro" },
            { title: "Segregación o agrupación", description: "Planos y documentación para la licencia municipal y la escritura" },
            { title: "Lindes y replanteos", description: "Deslindes con los colindantes y replanteo de linderos u obras sobre el terreno" },
          ],
          includesNote:
            "Levantamientos topográficos, segregaciones y agrupaciones de fincas, georreferenciación e IVGA, corrección de superficie en Catastro y Registro, deslindes y problemas de lindes, y replanteos.",
          situations: [
            {
              title: "La superficie no coincide",
              text: "La escritura, el Catastro y el Registro dan cifras distintas, algo muy habitual en fincas heredadas. Medimos la finca real y preparamos la corrección.",
            },
            {
              title: "Vas a dividir la finca",
              text: "Para repartir una herencia o vender una parte: comprobamos si la superficie lo permite y preparamos la segregación.",
            },
            {
              title: "Dudas con el vecino",
              text: "No está claro por dónde pasa la linde o se han movido los mojones: medimos y te damos una base técnica para llegar a un acuerdo.",
            },
          ],
          steps: [
            { title: "Visita y medición" },
            { title: "Planos y cálculos" },
            { title: "Validación en el Catastro" },
            { title: "Notaría y Registro" },
          ],
          faqs: [
            {
              question: "¿Se puede segregar una finca rústica?",
              answer: "Depende de la superficie. En Canarias la unidad mínima de cultivo es, con carácter general, de una hectárea (Decreto 58/1994): no se pueden crear parcelas más pequeñas, y las fincas de menos de dos hectáreas son indivisibles, salvo excepciones como agregar la parte segregada a una finca colindante. Dentro de los asentamientos rurales no se aplica este límite (art. 275 de la Ley 4/2017). La segregación necesita licencia municipal y, si alguna parcela no supera esa unidad, un informe previo de la Consejería de Agricultura.",
            },
            {
              question: "La superficie de mi finca no coincide entre la escritura, el Catastro y el Registro, ¿qué hago?",
              answer: "Primero medimos la finca con un levantamiento georreferenciado. Si el Catastro está mal, se corrige con una representación gráfica alternativa y su informe de validación (IVGA). Después se adapta el Registro por los procedimientos de la Ley Hipotecaria (arts. 199 y 201), en los que se avisa a los colindantes, y la finca queda coordinada entre Catastro y Registro. Ten en cuenta que cambiar la superficie puede cambiar también el IBI.",
            },
            {
              question: "¿Cómo se hace un deslinde?",
              answer: "Todo propietario tiene derecho a deslindar su finca citando a los colindantes (art. 384 del Código Civil). Reunimos escrituras, nota registral, cartografía catastral y fotos aéreas, y medimos sobre el terreno. Lo ideal es un acuerdo firmado con los vecinos; si las fincas están inscritas, también puede tramitarse un expediente de deslinde ante notario (art. 200 de la Ley Hipotecaria). Si no hay acuerdo, queda la vía judicial, donde el informe topográfico es la prueba clave.",
            },
          ],
          requirements: [
            "Referencia catastral",
            "Nota simple del Registro",
            "Escritura de la finca",
            "Datos de los colindantes, si los tienes",
          ],
        },
      },
      en: {
        title: "Surveying, cadastre and land registry",
        name: "Surveying, cadastre and land registry",
        shortTitle: "Surveying and cadastre",
        summary:
          "Land surveys, plot subdivisions and mergers, georeferencing and IVGA, area corrections, boundary settlements and setting out.",
        outcome: "documents ready for the notary and the Land Registry.",
        heroAlt: "Aerial view of the north coast of Tenerife with terraces, banana plantations and a village",
        detail: {
          lead: "For measuring your property, splitting it or merging it with another, and making the land itself, the Cadastre and the Land Registry match. We hand you the documents ready for the notary and the Land Registry.",
          includes: [
            { title: "Land survey", description: "Georeferenced measurement of the property, its boundaries and its buildings" },
            { title: "Plot plan and IVGA", description: "Alternative plot plan with its Cadastre validation report" },
            { title: "Subdivision or merger", description: "Drawings and documents for the municipal permit and the deed" },
            { title: "Boundaries and setting out", description: "Boundary settlements with neighbours and marking boundaries or works on the ground" },
          ],
          includesNote:
            "Land surveys, plot subdivisions and mergers, georeferencing and IVGA, area corrections in the Cadastre and the Land Registry, boundary settlements and disputes, and setting out.",
          situations: [
            {
              title: "The area does not match",
              text: "The deed, the Cadastre and the Land Registry give different figures, which is very common with inherited farms. We measure the real property and prepare the correction.",
            },
            {
              title: "You are going to split the property",
              text: "To share out an inheritance or sell part of it: we check whether the area allows it and prepare the subdivision.",
            },
            {
              title: "Doubts with a neighbour",
              text: "It is not clear where the boundary runs or the markers have moved: we measure and give you a technical basis to reach an agreement.",
            },
          ],
          steps: [
            { title: "Visit and measurement" },
            { title: "Drawings and calculations" },
            { title: "Cadastre validation" },
            { title: "Notary and Land Registry" },
          ],
          faqs: [
            {
              question: "Can a rural property be subdivided?",
              answer: "It depends on the area. In the Canary Islands the minimum farming unit is, as a general rule, one hectare (Decree 58/1994): no smaller plots may be created, and properties under two hectares cannot be divided, with exceptions such as adding the split-off part to a neighbouring property. The limit does not apply inside rural settlements (art. 275 of Law 4/2017). A subdivision needs a municipal permit and, if any plot is not larger than that unit, a prior report from the regional Ministry of Agriculture.",
            },
            {
              question: "The area of my property differs between the deed, the Cadastre and the Land Registry. What do I do?",
              answer: "First we measure the property with a georeferenced survey. If the Cadastre is wrong, it is corrected with an alternative plot plan and its validation report (IVGA). The Land Registry is then updated through the procedures of the Mortgage Law (arts. 199 and 201), in which the neighbours are notified, and the property becomes aligned between the Cadastre and the Land Registry. Bear in mind that changing the area may also change your property tax (IBI).",
            },
            {
              question: "How is a boundary settled?",
              answer: "Every owner has the right to have the boundaries of their property marked, with the neighbours summoned (art. 384 of the Civil Code). We gather the deeds, the registry extract, cadastral maps and aerial photos, and measure on site. Ideally the neighbours sign an agreement; if the properties are registered, a boundary procedure can also be handled before a notary (art. 200 of the Mortgage Law). If there is no agreement, the courts remain, where the survey report is the key evidence.",
            },
          ],
          requirements: [
            "Cadastral reference",
            "Land Registry extract (nota simple)",
            "Deed of the property",
            "Details of the neighbours, if you have them",
          ],
        },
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
        summary: "Trasplante, poda o tala con autorización, inventarios e informes de estado, riesgo de caída y plagas.",
        outcome: "autorización del Cabildo de Tenerife y del Ayuntamiento.",
        heroAlt: "Palmera canaria en un valle con bancales",
        detail: {
          lead: "Para trasplantar, podar o quitar palmeras y árboles de tu finca con los permisos en regla, o para saber si un ejemplar está enfermo o en riesgo de caída.",
          includes: [
            { title: "Revisión de los ejemplares", description: "Estado sanitario, estabilidad y riesgo de caída de cada palmera o árbol" },
            { title: "Informe técnico", description: "Informe firmado que justifica la poda, el tratamiento, el trasplante o la retirada" },
            { title: "Autorizaciones", description: "Solicitudes ante el Cabildo de Tenerife, el Ayuntamiento y, si hace falta, Sanidad Vegetal" },
            { title: "Inventario de arbolado", description: "Listado de ejemplares con su ubicación, especie y estado" },
          ],
          includesNote:
            "Trasplante de palmeras, poda o tala con autorización, inventarios de arbolado, informes de estado y riesgo de caída, e informes por picudo rojo u otras plagas.",
          situations: [
            {
              title: "Una palmera estorba una obra",
              text: "Vas a construir o abrir un acceso y hay palmeras en medio: vemos si se pueden trasplantar y qué permisos hacen falta.",
            },
            {
              title: "Un ejemplar parece enfermo",
              text: "Hojas secas, el tronco dañado o una inclinación nueva: revisamos su estado y el riesgo de caída antes de decidir.",
            },
            {
              title: "Tienes muchos árboles",
              text: "Una finca, una comunidad o un jardín con muchos ejemplares: un inventario te ayuda a planificar el mantenimiento y los permisos.",
            },
          ],
          steps: [
            { title: "Visita a la finca" },
            { title: "Revisión de los ejemplares" },
            { title: "Informe técnico" },
            { title: "Solicitud de autorizaciones" },
          ],
          faqs: [
            {
              question: "¿Necesito permiso para quitar o trasplantar una palmera canaria?",
              answer: "Depende de si es silvestre o cultivada. Las palmeras canarias silvestres están protegidas: no se pueden cortar, arrancar ni trasplantar sin autorización del Cabildo (Decreto 62/2006, art. 3). En las cultivadas, el mantenimiento y la limpieza no necesitan autorización ambiental, ni tampoco arrancarlas o trasplantarlas por motivos fitosanitarios o por riesgo de caída (art. 4.1). Aun así, tu Ayuntamiento puede pedir licencia, así que lo comprobamos antes de tocar nada.",
            },
            {
              question: "¿Se puede subir a una palmera con espuelas?",
              answer: "No sin permiso. Usar trepolines o espuelas para llegar a la copa, o cualquier herramienta que hiera el tronco, necesita autorización del Cabildo, porque las heridas facilitan la entrada de plagas. Lo mismo vale para cepillar el tronco (art. 4.2 del Decreto 62/2006).",
            },
            {
              question: "Mi palmera está seca o enferma, ¿qué hago?",
              answer: "No la muevas ni tires sus restos sin consultar: el picudo rojo y el picudín de la palmera son plagas reguladas en Canarias (Orden de 29 de octubre de 2007), y trasladar palmeras grandes requiere autorización de Sanidad Vegetal del Gobierno de Canarias. Revisamos el ejemplar y hacemos un informe de estado y riesgo de caída que justifique el tratamiento, la poda o la retirada.",
            },
          ],
          requirements: [
            "Ubicación de la finca",
            "Fotos de las palmeras o árboles",
            "Qué quieres hacer",
            "Plano o proyecto de la obra, si lo hay",
          ],
        },
      },
      en: {
        title: "Palms and trees",
        name: "Palms and trees",
        shortTitle: "Palms",
        summary: "Transplanting, pruning or felling with authorisation, tree inventories and condition, fall-risk and pest reports.",
        outcome: "authorisation from the Cabildo de Tenerife and the Town Council.",
        heroAlt: "Canary palm in a valley with terraces",
        detail: {
          lead: "For transplanting, pruning or removing palms and trees on your property with the right permits, or for finding out whether a tree is diseased or at risk of falling.",
          includes: [
            { title: "Tree inspection", description: "Health, stability and fall risk of each palm or tree" },
            { title: "Technical report", description: "Signed report justifying pruning, treatment, transplanting or removal" },
            { title: "Authorisations", description: "Applications to the Cabildo de Tenerife, the Town Council and, if needed, Plant Health" },
            { title: "Tree inventory", description: "List of trees with their location, species and condition" },
          ],
          includesNote:
            "Palm transplanting, pruning or felling with authorisation, tree inventories, condition and fall-risk reports, and reports on red palm weevil or other pests.",
          situations: [
            {
              title: "A palm is in the way of works",
              text: "You are going to build or open an access and there are palms in the way: we check whether they can be transplanted and which permits are needed.",
            },
            {
              title: "A tree looks diseased",
              text: "Dry fronds, a damaged trunk or a new lean: we check its condition and fall risk before you decide.",
            },
            {
              title: "You have many trees",
              text: "A farm, a residents' community or a garden with many trees: an inventory helps you plan maintenance and permits.",
            },
          ],
          steps: [
            { title: "Visit to the property" },
            { title: "Tree inspection" },
            { title: "Technical report" },
            { title: "Applying for authorisations" },
          ],
          faqs: [
            {
              question: "Do I need permission to remove or transplant a Canary palm?",
              answer: "It depends on whether it is wild or cultivated. Wild Canary palms are protected: they may not be cut down, uprooted or transplanted without authorisation from the Cabildo (Decree 62/2006, art. 3). For cultivated palms, maintenance and cleaning need no environmental authorisation, and neither does uprooting or transplanting them for plant health reasons or because they may fall (art. 4.1). Even so, your Town Council may require a permit, so we check before anything is touched.",
            },
            {
              question: "Can a palm be climbed with spikes?",
              answer: "Not without permission. Using climbing spikes to reach the crown, or any tool that wounds the trunk, needs authorisation from the Cabildo, because wounds let pests in. The same applies to brushing the trunk (art. 4.2 of Decree 62/2006).",
            },
            {
              question: "My palm is dry or diseased. What should I do?",
              answer: "Do not move it or throw away its remains without advice: the red palm weevil and the palm weevil Diocalandra are regulated pests in the Canary Islands (Order of 29 October 2007), and moving large palms requires authorisation from the Canary Islands Government's Plant Health service. We inspect the tree and write a condition and fall-risk report that justifies treatment, pruning or removal.",
            },
          ],
          requirements: [
            "Location of the property",
            "Photos of the palms or trees",
            "What you want to do",
            "Plan or project of the works, if there is one",
          ],
        },
      },
    },
  },
  {
    slug: "industria-agroalimentaria",
    slugEn: "agri-food-industry",
    heroSrc: "/images/vina-picon-palmeras.jpg",
    text: {
      es: {
        title: "Industria agroalimentaria",
        name: "Industria agroalimentaria",
        shortTitle: "Agroalimentaria",
        summary: "Licencias de actividad para bodegas, queserías u obradores, registro sanitario, plan APPCC y proyectos de la industria.",
        outcome: "documentación técnica firmada, actividad tramitada en el Ayuntamiento e inscripción sanitaria.",
        heroAlt: "Viña joven sobre picón con palmeras canarias y una casa de campo",
        detail: {
          lead: "Para abrir, ampliar o reformar una bodega, una quesería, un obrador, una almazara o una central de empaquetado en Tenerife. Preparamos la documentación técnica y la tramitamos ante el Ayuntamiento y Salud Pública, para que empieces a trabajar en regla.",
          includes: [
            { title: "Proyecto de la instalación", description: "Memoria, planos y presupuesto de la industria nueva o de su reforma, firmados" },
            { title: "Licencia de actividad", description: "Comunicación previa o licencia ante el Ayuntamiento, con la documentación técnica y la certificación final" },
            { title: "Registro sanitario", description: "Comunicación previa o autorización sanitaria para inscribir la industria en el registro de empresas alimentarias" },
            { title: "Plan APPCC", description: "Análisis de peligros y puntos críticos de control adaptado a tu proceso, con sus registros" },
          ],
          includesNote:
            "Licencias de actividad para bodegas, queserías, obradores y almazaras, registro sanitario (RGSEAA), plan APPCC, proyectos de instalación o reforma de la industria y centrales de empaquetado hortofrutícola.",
          situations: [
            {
              title: "Vas a abrir una industria",
              text: "Quieres elaborar vino, queso o aceite, o abrir un obrador, para vender lo que produces. Antes de invertir vemos qué permite el planeamiento en el local o la finca y qué trámites hacen falta.",
            },
            {
              title: "Vas a reformar o ampliar",
              text: "Cambias la maquinaria, amplías la sala de elaboración o añades un producto nuevo. Vemos qué cambios tienes que comunicar al Ayuntamiento y a Salud Pública, y preparamos el proyecto.",
            },
            {
              title: "Vas a empaquetar fruta o verdura",
              text: "Una explotación o una cooperativa que quiere clasificar y envasar su producción: proyectamos la central de empaquetado y sus instalaciones y tramitamos la actividad.",
            },
          ],
          steps: [
            { title: "Visita a la instalación" },
            { title: "Estudio de la actividad y del planeamiento" },
            { title: "Proyecto y documentación técnica" },
            { title: "Tramitación ante el Ayuntamiento y Salud Pública" },
          ],
          faqs: [
            {
              question: "¿Necesito licencia para abrir una bodega o una quesería?",
              answer: "En Canarias, la mayoría de las actividades se abren con una comunicación previa al Ayuntamiento, acompañada de la documentación técnica firmada por un técnico competente. En general puedes empezar desde el día en que la presentas, y el Ayuntamiento lo comprueba después. Solo las actividades que un decreto del Gobierno de Canarias señala por su riesgo necesitan licencia previa (Ley 7/2011, arts. 5, 13 y 35). Te decimos cuál es tu caso antes de empezar.",
            },
            {
              question: "¿Qué es el registro sanitario y quién lo lleva?",
              answer: "Es la inscripción de tu industria como empresa alimentaria. En Canarias lo lleva la Dirección General de Salud Pública del Servicio Canario de la Salud, y el registro canario se completa con el Registro General Sanitario de Empresas Alimentarias y Alimentos (RGSEAA, Real Decreto 191/2011). La mayoría de las industrias presentan una comunicación previa, que basta para empezar la actividad. Las que trabajan con productos de origen animal, como la leche en una quesería, en general necesitan autorización sanitaria antes de abrir (Orden de 23 de junio de 2021, arts. 4 y 15).",
            },
            {
              question: "¿Qué es el plan APPCC y es obligatorio?",
              answer: "Es el sistema con el que controlas los peligros para la seguridad de los alimentos en tu proceso: identificas los peligros, fijas los puntos críticos y sus límites, los vigilas, corriges cuando algo falla y guardas registros. Toda empresa alimentaria que no sea de producción primaria tiene que aplicarlo (Reglamento (CE) 852/2004, art. 5). En una industria pequeña puede ser más sencillo, siempre que demuestre que tus alimentos son seguros. Lo adaptamos a tu proceso real.",
            },
          ],
          requirements: [
            "Ubicación y referencia catastral del local o la finca",
            "Qué vas a elaborar o envasar",
            "Planos o fotos de la instalación, si ya existe",
            "Licencias o registros que ya tengas",
          ],
        },
      },
      en: {
        title: "Agri-food industry",
        name: "Agri-food industry",
        shortTitle: "Agri-food",
        summary: "Activity permits for wineries, cheese dairies or food workshops, food business registration, HACCP plans and projects.",
        outcome: "signed technical documents, activity filed with the Town Council and food business registration.",
        heroAlt: "Young vineyard on volcanic gravel with Canary palms and a country house",
        detail: {
          lead: "For opening, extending or refurbishing a winery, cheese dairy, food workshop, olive oil mill or packing house in Tenerife. We prepare the technical documents and file them with the Town Council and Public Health, so you start working with everything in order.",
          includes: [
            { title: "Installation project", description: "Signed report, plans and budget for the new food business or its refurbishment" },
            { title: "Activity permit", description: "Prior notification or permit with the Town Council, with the technical documents and final certificate" },
            { title: "Food business registration", description: "Prior notification or health authorisation to enter the business in the food business register" },
            { title: "HACCP plan", description: "Hazard analysis and critical control points adapted to your process, with its records" },
          ],
          includesNote:
            "Activity permits for wineries, cheese dairies, food workshops and olive oil mills, food business registration (RGSEAA), HACCP plans, projects to install or refurbish the business, and fruit and vegetable packing houses.",
          situations: [
            {
              title: "You are opening a food business",
              text: "You want to make wine, cheese or oil, or open a food workshop, to sell what you produce. Before you invest, we check what planning rules allow on the premises or the farm and which applications are needed.",
            },
            {
              title: "You are refurbishing or extending",
              text: "You are changing machinery, enlarging the production room or adding a new product. We check which changes you must report to the Town Council and Public Health, and draw up the project.",
            },
            {
              title: "You are going to pack fruit or vegetables",
              text: "A farm or a cooperative that wants to grade and pack its produce: we design the packing house and its installations and handle the activity filing.",
            },
          ],
          steps: [
            { title: "Visit to the premises" },
            { title: "Study of the activity and planning rules" },
            { title: "Project and technical documents" },
            { title: "Applications to the Town Council and Public Health" },
          ],
          faqs: [
            {
              question: "Do I need a permit to open a winery or a cheese dairy?",
              answer: "In the Canary Islands, most activities open with a prior notification (comunicación previa) to the Town Council, together with technical documents signed by a qualified professional. In general you can start from the day you file it, and the Town Council checks afterwards. Only activities that a Canary Islands Government decree lists because of their risk need a permit beforehand (Law 7/2011, arts. 5, 13 and 35). We tell you which case applies to you before you start.",
            },
            {
              question: "What is food business registration and who handles it?",
              answer: "It is the entry of your business in the register of food businesses. In the Canary Islands it is run by the Directorate-General for Public Health of the Canary Islands Health Service, and the Canarian register is completed by the national General Health Register of Food Companies and Foodstuffs (RGSEAA, Royal Decree 191/2011). Most businesses file a prior notification, which is enough to start trading. Those that handle products of animal origin, such as milk in a cheese dairy, generally need a health authorisation before they open (Order of 23 June 2021, arts. 4 and 15).",
            },
            {
              question: "What is a HACCP plan and is it compulsory?",
              answer: "It is the system you use to control food safety hazards in your process: you identify the hazards, set the critical points and their limits, monitor them, correct anything that goes wrong and keep records. Every food business other than primary production must apply it (Regulation (EC) 852/2004, art. 5). In a small business it can be simpler, as long as it shows that your food is safe. We adapt it to the way you actually work.",
            },
          ],
          requirements: [
            "Location and cadastral reference of the premises or farm",
            "What you are going to make or pack",
            "Plans or photos of the installation, if it already exists",
            "Permits or registrations you already have",
          ],
        },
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
  "industria-agroalimentaria",
];
