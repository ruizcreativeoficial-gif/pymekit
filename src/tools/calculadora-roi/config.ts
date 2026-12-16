import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-roi",
  title: "Calculadora de ROI: Mide el Retorno de Inversión de tus Proyectos",
  shortTitle: "Calculadora ROI",
  seoTitle: "Calculadora de ROI Online Gratis | PymeKit",
  seoDescription: "Calcula de forma rapida y precisa el Retorno de Inversion (ROI) de tus proyectos empresariales, campanas de marketing y adquisicion de activos en LATAM y Espana.",
  summary: "Herramienta financiera gratuita para calcular el Retorno de Inversion (ROI) y evaluar la rentabilidad real de tus proyectos y campanas comerciales.",
  category: "finanzas",
  tags: ["roi", "finanzas", "rentabilidad", "inversion", "metricas", "negocios"],
  createdAt: "2026-12-16",
  targetAudience: "Emprendedores, directores financieros y gerentes de pymes en LATAM y Espana.",
  editorial: {
    heading: "Como evaluar la rentabilidad real de cada euro o dolar invertido",
    paragraphs: [
      "El Retorno de Inversion o ROI es una metrica financiera fundamental que permite a las pymes y emprendedores medir el rendimiento economico obtenido a partir de una suma de dinero invertida. Conocer este indicador con precision evita decisiones basadas en intuiciones y asegura que cada campana de marketing, adquisicion de maquinaria o proyecto estrategico justifique los recursos financieros destinados.",
      "Para calcular el ROI correctamente, es necesario restar los costos totales de la inversion a los ingresos generados, y posteriormente dividir ese resultado entre los mismos costos totales. Al multiplicar el valor final por 100, obtienes el porcentaje exacto de rendimiento. Una interpretacion rigurosa de este indicador permite reasignar presupuestos hacia las iniciativas mas lucrativas y descartar aquellas con desempeno deficiente."
    ],
    formulaOrLogic: "ROI = ((Ingresos Generados - Costo de Inversion) / Costo de Inversion) * 100",
    practicalExamples: [
      {
        title: "Campana de Publicidad Digital",
        scenario: "Una pyme invierte 2,000 USD en anuncios y obtiene 8,000 USD en ventas directas atribuibles a dicha campana.",
        result: "300% de ROI (por cada 1 USD invertido, recupera la inversion y genera 3 USD adicionales de ganancia bruta)."
      },
      {
        title: "Adquisicion de Nuevo Software Operativo",
        scenario: "Una empresa paga 5,000 EUR anuales por una herramienta que incrementa la productividad y reduce mermas generando 12,500 EUR.",
        result: "150% de ROI neto tras descontar el costo total de la licencia anual."
      }
    ]
  },
  faqs: [
    {
      question: "Que se considera un buen ROI para una pyme?",
      answer: "Depende de la industria, pero un ROI superior al 0% indica rentabilidad positiva. En marketing digital, un ROI de 300% (3:1) suele considerarse un estandar saludable y sostenible."
    },
    {
      question: "Cual es la diferencia entre ROI y Margen de Beneficio?",
      answer: "El ROI mide la eficiencia de una inversion especifica frente a su costo, mientras que el margen de beneficio calcula el porcentaje de ingresos que se convierte en ganancia neta global del negocio."
    },
    {
      question: "Se pueden incluir costos indirectos en el calculo del ROI?",
      answer: "Si, es altamente recomendable sumar costos operativos, de personal o logistica asociados para obtener una vision realista y evitar sobrestimar la rentabilidad del proyecto."
    }
  ],
  cta: {
    preset: "jason",
    title: "Recupera tu inversion mas rapido automatizando el cobro de cuotas atrasadas",
    description: "JASON es un agente de IA de COBRANZAS que envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos por WhatsApp para mejorar tu flujo de caja.",
    buttonText: "Automatizar cobranzas"
  }
};
