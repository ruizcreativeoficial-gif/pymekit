import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-presupuestos",
  title: "Generador de presupuestos comerciales",
  shortTitle: "Presupuestos",
  seoTitle: "Generador de presupuestos comerciales gratis | PymeKit",
  seoDescription: "Crea presupuestos comerciales profesionales con desglose de impuestos, descuentos y validez en segundos. Ideal para pymes y freelancers en LATAM y Espana.",
  summary: "Calcula y genera presupuestos comerciales listos para enviar por WhatsApp o correo con impuestos, descuentos y condiciones claras.",
  category: "legal",
  tags: ["presupuestos", "cotizaciones", "ventas", "b2b", "impuestos", "pymes"],
  createdAt: "2026-12-15",
  targetAudience: "Pymes, agencias, freelancers y equipos comerciales B2B",
  editorial: {
    heading: "Como estructurar un presupuesto comercial que convierta",
    paragraphs: [
      "Un presupuesto comercial claro reduce fricciones en la negociacion y acelera el cierre de ventas. Incluir el desglose exacto de conceptos, impuestos aplicables como IVA o IGV, y una fecha de validez definida evita malentendidos posteriores.",
      "Ademas de los importes, especificar la forma de pago y el plazo de entrega transmite profesionalismo. Este generador calcula automaticamente subtotales, descuentos e impuestos para que puedas copiar un resumen listo para enviar."
    ],
    formulaOrLogic: "Total = (Subtotal - Descuento) * (1 + Impuesto % / 100)",
    practicalExamples: [
      {
        title: "Servicio de diseno web B2B",
        scenario: "Subtotal de 1.200 USD, descuento del 10% por pago anticipado e IVA del 21%.",
        result: "Base imponible: 1.080 USD | Impuestos: 226,80 USD | Total: 1.306,80 USD"
      },
      {
        title: "Paquete de consultoria mensual",
        scenario: "3 partidas por 850 EUR en total, sin descuento y con 21% de IVA.",
        result: "Base imponible: 850 EUR | Impuestos: 178,50 EUR | Total: 1.028,50 EUR"
      }
    ]
  },
  faqs: [
    {
      question: "Que diferencia hay entre presupuesto y factura?",
      answer: "El presupuesto es una oferta previa con validez limitada para que el cliente apruebe el costo antes de iniciar el trabajo. La factura se emite una vez prestado el servicio o entregado el producto."
    },
    {
      question: "Cuantos dias de validez conviene dar en un presupuesto?",
      answer: "Lo habitual en servicios B2B es entre 15 y 30 dias naturales. En sectores con variacion de precios o tipo de cambio, conviene acortarlo a 7 o 10 dias."
    },
    {
      question: "Debo incluir los impuestos desglosados?",
      answer: "Si. En operaciones B2B en LATAM y Espana, mostrar la base imponible y el impuesto por separado (IVA, IGV o ITBIS) facilita la aprobacion contable del cliente."
    }
  ],
  cta: {
    preset: "hostinger",
    title: "Publica tu sitio web y recibe cotizaciones 24/7",
    description: "Consigue dominio propio, certificado SSL y hosting rapido para mostrar tus servicios y captar clientes con presencia profesional.",
    buttonText: "Ver planes de hosting"
  }
};
