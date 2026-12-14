import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "calculadora-comisiones-mercado-pago-mexico",
  title: "Calculadora de Comisiones de Mercado Pago México y Meses Sin Intereses",
  shortTitle: "Comisiones Mercado Pago MX",
  seoTitle: "Calculadora Comisiones Mercado Pago México y MSI | PymeKit",
  seoDescription: "Calcula de forma exacta la comisión de Mercado Pago México, IVA y Meses Sin Intereses (MSI) para saber cuánto dinero neto recibirás en tu negocio.",
  summary: "Herramienta gratuita para calcular las comisiones de cobro por terminal Point, QR, link de pago y Meses Sin Intereses en Mercado Pago México, descontando el IVA correspondiente.",
  category: "finanzas",
  tags: ["mercado pago", "comisiones", "mexico", "meses sin intereses", "finanzas pyme", "pasarela de pagos"],
  createdAt: "2026-12-14",
  targetAudience: "Dueños de PyMEs, emprendedores y comercios en México que cobran con Mercado Pago",
  editorial: {
    heading: "Cómo calcular las comisiones de Mercado Pago México sin sorpresas",
    paragraphs: [
      "En México, Mercado Pago aplica diferentes tasas porcentuales y tarifas fijas dependiendo de si el cobro se realiza con tarjeta de crédito, débito, dinero en cuenta o mediante Meses Sin Intereses (MSI). Además, a cada tarifa de comisión se le debe agregar el 16% de IVA correspondiente. Conocer el costo real por transacción es fundamental para proteger el margen de ganancia de tu negocio antes de fijar precios al público.",
      "Nuestra calculadora te permite simular escenarios exactos ingresando el monto de venta y seleccionando el tipo de cobro y plazo de MSI. De esta manera, sabrás al instante el monto neto que ingresará a tu cuenta tras deducir comisiones e impuestos, ayudándote a tomar mejores decisiones financieras y operativas en tu comercio físico u online."
    ],
    formulaOrLogic: "Monto Neto = Monto Total - [ (Monto Total * Tasa Comisión + Tarifa Fija) * 1.16 ]",
    practicalExamples: [
      {
        "title": "Cobro con Tarjeta de Crédito (Liberación al instante)",
        "scenario": "Venta de 1,000 MXN cobrada mediante lector Point o link con liberación inmediata.",
        "result": "Comisión aproximada del 3.5% más IVA, resultando en un neto de 959.40 MXN para el comercio."
      },
      {
        "title": "Venta a 3 Meses Sin Intereses",
        "scenario": "Venta de 3,000 MXN ofrecida a MSI absorbiendo la tasa de financiamiento correspondiente.",
        "result": "Descuento total por comisión y MSI del 11.2% más IVA, entregando un neto de 2,610.36 MXN."
      }
    ]
  },
  faqs: [
    {
      "question": "¿Cómo se calcula el IVA en las comisiones de Mercado Pago?",
      "answer": "El IVA del 16% se aplica directamente sobre el monto total de la comisión cobrada por la plataforma, tanto sobre la tarifa porcentual como sobre la tarifa fija por operación."
    },
    {
      "question": "¿Qué diferencia hay entre liberar el dinero al instante o en 14 días?",
      "answer": "Liberar el dinero al instante aplica una tasa de comisión mayor debido al anticipo de fondos, mientras que esperar los plazos estándar (como 14 o dÃ­as posteriores) reduce el porcentaje de cobro."
    },
    {
      "question": "¿Quién paga la comisión por Meses Sin Intereses?",
      "answer": "La comisión por ofrecer Meses Sin Intereses la absorbe el comercio emisor del cobro, incrementando el porcentaje según el plazo elegido (3, 6, 9 o 12 meses)."
    }
  ],
  cta: {
    preset: "jason",
    title: "Automatiza tus cobranzas y reduce la cartera vencida por WhatsApp",
    description: "JASON es un agente de IA que envía recordatorios de pago automáticos, persigue cuotas atrasadas y registra cada abono de tus clientes por WhatsApp sin intervención manual.",
    buttonText: "Probar a JASON gratis"
  }
};
