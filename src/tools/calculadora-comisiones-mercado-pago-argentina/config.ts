import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "calculadora-comisiones-mercado-pago-argentina",
  title: "Calculadora de Comisiones de Mercado Pago Argentina",
  shortTitle: "Comisiones MP Argentina",
  seoTitle: "Calculadora Comisiones Mercado Pago Argentina | PymeKit",
  seoDescription: "Calcula online comisiones, retenciones de IVA, IIBB y Ganancias para cobros con QR, Point y link de pago en Mercado Pago Argentina.",
  summary: "Determina el costo real por cobrar con Mercado Pago en Argentina, incluyendo comisiones por plazo de acreditacion, IVA, Ingresos Brutos y retenciones impositivas.",
  category: "finanzas",
  tags: ["mercado pago", "comisiones", "argentina", "qr", "point", "impuestos", "finanzas pymes"],
  createdAt: "2026-12-14",
  targetAudience: "Comerciantes, pymes y monotributistas en Argentina",
  editorial: {
    heading: "Como calcular comisiones e impuestos en Mercado Pago Argentina",
    paragraphs: [
      "Operar con cobros digitales en Argentina implica descontar no solo la comision fija y porcentual de la plataforma segun el plazo de acreditacion elegido, sino tambien las percepciones impositivas nacionales y provinciales que actuan como adelantos fiscales obligatorios.",
      "Conocer el neto real antes de realizar una venta permite ajustar los margenes de comercializacion de tu negocio, evitando sorpresas al momento de retirar los fondos hacia tu cuenta bancaria o utilizarlos para pagar proveedores."
    ],
    formulaOrLogic: "Neto = Monto - (Monto * % Comision) - (IVA sobre comision) - (Retenciones IIBB + Ganancias + IVA)",
    practicalExamples: [
      {
        "title": "Venta con QR en el acto",
        "scenario": "Cobro presencial de $50.000 con QR y acreditacion inmediata.",
        "result": "Descuento total aproximado de 6.5% incluyendo comision e impuestos aplicables."
      },
      {
        "title": "Venta con Link de pago a 14 dias",
        "scenario": "Venta online de $120.000 acreditada a dos semanas.",
        "result": "Comision reducida pero sujeta a percepciones impositivas segun condicion fiscal."
      }
    ]
  },
  faqs: [
    {
      "question": "Como se calculan las comisiones de Mercado Pago?",
      "answer": "Depende del medio de cobro (QR, Point o Link), el tipo de tarjeta (debito o credito) y el plazo en que decidas retirar o tener disponibles los fondos."
    },
    {
      "question": "Que impuestos retiene Mercado Pago en Argentina?",
      "answer": "Retiene IVA, Impuesto a las Ganancias e Ingresos Brutos (IIBB) segun tu CUIT y padrones fiscales provinciales o nacionales correspondientes."
    },
    {
      "question": "Puedo trasladar el costo al cliente?",
      "answer": "En Argentina, recargar un porcentaje extra por pagar con medios electronicos debe cumplir con la normativa vigente de defensa al consumidor y lealtad comercial."
    }
  ],
  cta: {
    preset: "jason",
    title: "Automatiza tus cobros y reduce la mora con JASON",
    description: "JASON es un agente de IA de COBRANZAS que envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos por WhatsApp para mantener tu flujo de caja al dia.",
    buttonText: "Probar a JASON gratis"
  }
};
