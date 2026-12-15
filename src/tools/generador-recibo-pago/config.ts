import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-recibo-pago",
  title: "Generador de Recibos de Pago",
  shortTitle: "Recibo de Pago",
  seoTitle: "Generador de Recibos de Pago Online Gratis | PymeKit",
  seoDescription: "Crea comprobantes y recibos de pago profesionales al instante. Calcula impuestos, define método de pago y descarga o copia el documento listo para enviar.",
  summary: "Genera recibos de pago claros con numeración, desglose de impuestos, datos de emisor y pagador listos para copiar o imprimir.",
  category: "legal",
  tags: [
    "recibo de pago",
    "comprobante de pago",
    "finanzas",
    "facturacion",
    "cobranza",
    "documentos legales",
    "pymes"
  ],
  createdAt: "2026-12-15",
  targetAudience: "Autónomos, freelancers, pymes, arrendadores y comercios en Latinoamérica y España",
  editorial: {
    heading: "Por qué emitir un recibo de pago formal en cada transacción",
    paragraphs: [
      "Un recibo de pago es el respaldo documental que acredita que una obligación económica fue saldada total o parcialmente. Aunque no sustituye a una factura fiscal en operaciones gravadas, resulta indispensable para registrar abonos, entregas en efectivo, anticipos de proyectos o pagos de alquiler entre particulares y empresas.",
      "Contar con un comprobante estructurado evita malentendidos sobre saldos pendientes, fechas de acreditación y métodos utilizados. Incluir un folio correlativo, la identificación clara de ambas partes y el desglose de impuestos o retenciones protege tanto al emisor como al pagador ante auditorías o reclamos administrativos."
    ],
    formulaOrLogic: "Total Neto = Subtotal + Impuestos (IVA/IGV) - Retenciones | Saldo Pendiente = Total Pactado - Monto Recibido",
    practicalExamples: [
      {
        title: "Anticipo de servicio de diseño web",
        scenario: "Un freelancer acuerda un proyecto de 1,200 USD y recibe un primer abono del 50% (600 USD) mediante transferencia bancaria.",
        result: "Recibo #REC-2026-041 por 600.00 USD en concepto de anticipo del 50%, dejando constancia de un saldo restante de 600.00 USD."
      },
      {
        title: "Pago mensual de alquiler comercial",
        scenario: "Una pyme abona 850 EUR de renta mensual más 21% de IVA (178.50 EUR) por un local comercial en Madrid.",
        result: "Recibo #ALQ-12 por un total de 1,028.50 EUR con desglose de base imponible e IVA, acreditando el pago puntual del mes."
      }
    ]
  },
  faqs: [
    {
      question: "¿Un recibo de pago tiene la misma validez que una factura?",
      answer: "No. El recibo acredita la entrega de dinero o el cumplimiento de un pago, mientras que la factura es el documento tributario oficial exigido por la autoridad fiscal de cada país para declarar impuestos."
    },
    {
      question: "¿Qué datos son obligatorios en un recibo de pago?",
      answer: "Debe incluir lugar y fecha de emisión, número de folio, nombre completo o razón social de quien paga y de quien recibe, monto en número, concepto detallado, método de pago y firma o sello."
    },
    {
      question: "¿Cómo registro un pago parcial o abono?",
      answer: "En el campo de concepto especifica claramente que se trata de un abono o anticipo, indica el monto recibido en esta operación y detalla el saldo pendiente por cubrir."
    },
    {
      question: "¿Puedo usar este generador para cualquier moneda?",
      answer: "Sí. Puedes seleccionar entre las principales divisas de Latinoamérica y España (USD, EUR, MXN, COP, ARS, CLP, PEN) para adaptar el formato numérico a tu operación."
    }
  ],
  cta: {
    preset: "hostinger",
    title: "Profesionaliza tu negocio con dominio y correo corporativo",
    description: "Envía tus recibos y presupuestos desde una dirección @tuempresa.com con alojamiento rápido, certificado SSL incluido y presencia web propia.",
    buttonText: "Ver planes web"
  }
};
