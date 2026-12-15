import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "calculadora-comisiones-mercado-pago-colombia",
  title: "Calculadora de Comisiones y Retenciones de Mercado Pago Colombia",
  shortTitle: "Comisiones Mercado Pago CO",
  seoTitle: "Calculadora Comisiones Mercado Pago Colombia 2026 | PymeKit",
  seoDescription: "Calcula de forma exacta la comisión de Mercado Pago en Colombia, retenciones de IVA y ReteFuente según tu tipo de cuenta y método de cobro.",
  summary: "Simula el costo real por cobrar con Mercado Pago en Colombia. Conoce tu ingreso neto descontando pasarela, IVA y retenciones de ley.",
  category: "finanzas",
  tags: ["mercado pago", "colombia", "comisiones", "pasarela de pagos", "retefuente", "iva", "pymes"],
  createdAt: "2026-12-15",
  targetAudience: "Comerciantes, emprendedores y PyMEs en Colombia que usan Mercado Pago",
  editorial: {
    heading: "Optimiza tus margenes cobrando con Mercado Pago en Colombia",
    paragraphs: [
      "Al recibir pagos digitales en Colombia mediante pasarelas como Mercado Pago, es fundamental calcular con precisión la comisión por transacción y los impuestos aplicables. Las tarifas varían dependiendo de si el dinero se libera de inmediato o se programa para fechas posteriores, afectando directamente la rentabilidad de tu negocio.",
      "Además de la comisión base de la plataforma, el ecosistema tributario colombiano obliga a retener impuestos como el IVA sobre el valor de la comisión, así como anticipos de retención en la fuente y ReteICA según tu régimen fiscal. Con esta calculadora podrás proyectar tu flujo de caja real antes de despachar tus productos."
    ],
    formulaOrLogic: "Ingreso Neto = Monto Total - (Comisión Pasarela + IVA sobre Comisión + ReteFuente + ReteICA)",
    practicalExamples: [
      {
        title: "Venta con liberación inmediata",
        scenario: "Venta de un producto por 200.000 COP con cobro mediante botón de pago y liberación al instante.",
        result: "Comisión y retenciones estimadas de 7.500 COP, recibiendo un neto aproximado de 192.500 COP."
      },
      {
        title: "Venta con liberación diferida a 14 días",
        scenario: "Venta de 500.000 COP usando QR o link con tasa preferencial a 14 días.",
        result: "Cargos menores por menor plazo, obteniendo un neto superior para optimizar el flujo de caja."
      }
    ]
  },
  faqs: [
    {
      question: "¿Cómo se calcula el IVA en la comisión de Mercado Pago?",
      answer: "El Impuesto al Valor Agregado (IVA) del 19% se aplica exclusivamente sobre el valor cobrado por concepto de la tasa de uso de la pasarela, no sobre el valor total de tu venta."
    },
    {
      question: "¿Qué retenciones aplican a las ventas por pasarela en Colombia?",
      answer: "Dependiendo de tu actividad económica y tamaño de empresa, pueden aplicarse retención en la fuente por ingresos mercantiles y retención de ICA a nivel municipal."
    },
    {
      question: "¿Cuándo conviene liberar el dinero de forma inmediata?",
      answer: "Conviene cuando necesitas liquidez urgente para reabastecer inventario, aunque la tasa de comisión suele ser ligeramente superior en comparación con los plazos diferidos."
    }
  ],
  cta: {
    preset: "jason",
    title: "¿Cansado de perseguir pagos y cartera vencida en tu negocio?",
    description: "JASON es un agente de IA de COBRANZAS que envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos por WhatsApp para mantener tu flujo de caja al día.",
    buttonText: "Conocer a JASON"
  }
};
