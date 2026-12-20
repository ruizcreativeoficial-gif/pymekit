import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-cpc",
  title: "Calculadora de CPC (Costo por Clic) en Campañas Digitales",
  shortTitle: "Calculadora de CPC",
  seoTitle: "Calculadora de CPC: Costo por Clic | PymeKit",
  seoDescription: "Calcula de forma facil y rapida el costo por clic (CPC) de tus campanas publicitarias en Google Ads o Meta Ads para optimizar tu presupuesto de marketing.",
  summary: "Determina el costo por clic exacto de tus anuncios digitales dividiendo la inversion total entre los clics obtenidos para optimizar tus campanas de publicidad.",
  category: "marketing",
  tags: [
    "cpc",
    "costo por clic",
    "google ads",
    "meta ads",
    "publicidad digital",
    "marketing",
    "retorno de inversion"
  ],
  createdAt: "2026-12-20",
  targetAudience: "Emprendedores, pymes y gestores de marketing digital en LATAM y Espana.",
  editorial: {
    heading: "Como calcular y optimizar el Costo por Clic en tus anuncios",
    paragraphs: [
      "El costo por clic o CPC es una metrica fundamental en marketing digital que indica exactamente cuanto pagas cada vez que un usuario hace clic en tus anuncios de pago. Controlar este indicador permite entender la eficiencia de tu presupuesto publicitario y comparar el rendimiento entre diferentes conjuntos de anuncios, plataformas o audiencias objetivo.",
      "Para mejorar el CPC sin perder volumen de trafico calificado, es necesario trabajar en la calidad de la pagina de destino, la relevancia de los anuncios y la segmentacion de la audiencia. Un CPC optimizado reduce el costo de adquisicion de clientes y maximiza el impacto de cada dolar o euro invertido en pauta publicitaria."
    ],
    formulaOrLogic: "CPC = Inversion Total / Total de Clics Obtenidos",
    practicalExamples: [
      {
        title: "Campana en Meta Ads",
        scenario: "Inversion de 500 USD con un resultado de 2,500 clics hacia la tienda online.",
        result: "CPC de 0.20 USD por cada visita generada."
      },
      {
        title: "Campana de Busqueda en Google",
        scenario: "Inversion de 1,200 EUR con un total de 800 clics de clientes potenciales.",
        result: "CPC de 1.50 EUR por clic obtenido."
      }
    ]
  },
  faqs: [
    {
      question: "Que es un buen CPC para mi negocio?",
      answer: "El CPC ideal varia segun la industria, el pais y la plataforma. Los sectores con alta competencia suelen tener un costo por clic mas elevado, por lo que debes analizar tu margen de ganancia."
    },
    {
      question: "Como puedo reducir mi Costo por Clic?",
      answer: "Puedes reducir el CPC mejorando el nivel de calidad de tus anuncios, afinando la segmentacion de tu publico y disenando campanas con mensajes altamente relevantes para tu audiencia."
    },
    {
      question: "En que plataformas se utiliza el calculo del CPC?",
      answer: "El CPC se utiliza principalmente en Google Ads, Meta Ads (Facebook e Instagram), LinkedIn Ads y cualquier red publicitaria basada en modelos de pago por clic."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Eleva tu estrategia digital con un sitio web optimizado para conversion",
    description: "Disenamos y desarrollamos plataformas web B2B de alto rendimiento orientadas a maximizar tus resultados comerciales y captar clientes de calidad.",
    buttonText: "Conoce nuestros servicios"
  }
};
