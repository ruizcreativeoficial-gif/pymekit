import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-iva",
  title: "Calculadora de IVA Online: Añadir y Desglosar Impuestos",
  shortTitle: "Calculadora de IVA",
  seoTitle: "Calculadora de IVA Online Gratis: Añadir y Desglosar | PymeKit",
  seoDescription: "Calcula de forma rápida y exacta el IVA añadido o desglosado para España y Latinoamérica. Ideal para facturas, presupuestos y contabilidad de pymes.",
  summary: "Calcula fácilmente el impuesto sobre el valor añadido. Añade el porcentaje de IVA a una base imponible o desglosa el impuesto a partir del precio total con IVA incluido.",
  category: "finanzas",
  tags: ["iva", "impuestos", "facturacion", "contabilidad", "precios", "finanzas"],
  createdAt: "2026-12-19",
  targetAudience: "Autónomos, pymes, contadores y empresarios en España y Latinoamérica.",
  editorial: {
    heading: "Cómo calcular el IVA correctamente en tus operaciones comerciales",
    paragraphs: [
      "El cálculo correcto del Impuesto sobre el Valor Añadido (IVA) es fundamental para mantener la salud financiera de cualquier pyme o negocio independiente. Ya sea que necesites emitir una factura sumando el gravamen correspondiente a tu base imponible o requieras desglosar el impuesto a partir de un precio final de venta al público, contar con una herramienta precisa evita errores contables y discrepancias con las autoridades fiscales.",
      "En España y diversos países de Latinoamérica, los tipos impositivos varían según el sector y el tipo de producto o servicio (general, reducido o superreducido). Utilizar nuestra calculadora te permite automatizar este proceso matemático tanto para importes netos como brutos, optimizando la elaboración de presupuestos, cotizaciones y la conciliación de tus declaraciones tributarias periódicas."
    ],
    formulaOrLogic: "Para añadir IVA: Base Imponible x (1 + Tipo/100). Para desglosar IVA: Precio con IVA / (1 + Tipo/100).",
    practicalExamples: [
      {
        title: "Añadir IVA a un servicio B2B",
        scenario: "Una agencia emite una factura por una base imponible de 1,000 EUR aplicando el tipo general del 21%.",
        result: "El importe del IVA es de 210 EUR y el total a pagar asciende a 1,210 EUR."
      },
      {
        title: "Desglosar IVA de un tiquete de compra",
        scenario: "Un comercio minorista recibe un pago total de 605 EUR con un IVA incluido del 21% y necesita conocer la base imponible.",
        result: "La base imponible es 500 EUR y la cuota de IVA soportada/repercutida es de 105 EUR."
      }
    ]
  },
  faqs: [
    {
      question: "¿Cómo se calcula el IVA a partir del precio total?",
      answer: "Para extraer la base imponible y el impuesto de un precio que ya incluye IVA, debes dividir el precio total entre uno más el porcentaje expresado en tanto por uno (por ejemplo, entre 1.21 para un IVA del 21%)."
    },
    {
      question: "¿Qué diferencia hay entre añadir y desglosar el IVA?",
      answer: "Añadir IVA consiste en sumar el porcentaje tributario a un precio neto o base imponible. Desglosar IVA significa separar la parte proporcional del impuesto a partir de un importe bruto total."
    },
    {
      question: "¿Qué tipos de IVA puedo calcular en esta herramienta?",
      answer: "Puedes utilizar cualquier porcentaje personalizado o los tipos estándar aplicados en España y Latinoamérica, tales como el 21%, 19%, 16%, 10%, 4% u otros gravámenes especiales vigentes."
    }
  ],
  cta: {
    preset: "jason",
    title: "Automatiza el cobro de tus facturas con IVA y evita retrasos",
    description: "JASON es un agente de IA de COBRANZAS que envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos por WhatsApp para asegurar tu flujo de caja.",
    buttonText: "Probar a JASON gratis"
  }
};
