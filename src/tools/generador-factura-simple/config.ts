import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "generador-factura-simple",
  title: "Generador de Facturas Simples y Profesionales en Linea",
  shortTitle: "Factura Simple",
  seoTitle: "Generador de Facturas Simples Online Gratis | PymeKit",
  seoDescription: "Crea facturas simples y profesionales para tus clientes en segundos. Calcula impuestos, subtotales y genera comprobantes listos para imprimir o guardar.",
  summary: "Herramienta gratuita para emprendedores y pymes para generar facturas simples, calcular impuestos y obtener un desglose fiscal claro sin complicaciones.",
  category: "legal",
  tags: ["facturacion", "impuestos", "pymes", "autonomos", "contabilidad", "finanzas"],
  createdAt: "2026-12-15",
  targetAudience: "Autonomos, freelancers y pequenas empresas en LATAM y Espana",
  editorial: {
    heading: "Como estructurar una factura simple y cumplir con la normativa fiscal",
    paragraphs: [
      "Una factura simple es el documento mercantil fundamental que acredita la prestacion de un servicio o la venta de un bien. Para que tenga validez legal y comercial ante las autoridades tributarias y tus clientes, debe incluir obligatoriamente datos fiscales completos del emisor y receptor, la fecha de emision, una numeracion correlativa unica, el concepto detallado de las operaciones y el desglose transparente de los impuestos aplicables como el IVA o retenciones correspondientes.",
      "Utilizar un formato estandarizado reduce drasticamente los errores de calculo y agiliza los pagos por parte de los departamentos de administracion. Ademas, mantener un registro ordenado y digitalizado de todas tus emisiones facilita enormemente las declaraciones trimestrales o anuales, evitando sanciones y asegurando una salud financiera optima en tu negocio sin necesidad de contratar software costoso."
    ],
    formulaOrLogic: "Total Factura = Subtotal (Suma de conceptos) + Impuestos (IVA/IGIC) - Retenciones (IRPF aplicable)",
    practicalExamples: [
      {
        "title": "Servicio de consultoria para Espana",
        "scenario": "Emision de factura por 1000 EUR con un IVA general del 21% y una retencion de IRPF del 15% para profesionales autonomos.",
        "result": "Subtotal: 1000.00 EUR | IVA (21%): +210.00 EUR | Retencion IRPF (15%): -150.00 EUR | Total a Pagar: 1060.00 EUR"
      },
      {
        "title": "Venta de producto en LATAM",
        "scenario": "Venta de mercaderia por 500 USD con un impuesto local de ventas del 10% y sin retenciones aplicadas.",
        "result": "Subtotal: 500.00 USD | Impuesto (10%): +50.00 USD | Total a Pagar: 550.00 USD"
      }
    ]
  },
  faqs: [
    {
      "question": "Es obligatoria una numeracion correlativa en las facturas?",
      "answer": "Si, la normativa fiscal exige que todas las facturas lleven una serie numerica consecutiva y sin saltos para garantizar la trazabilidad y evitar el fraude fiscal."
    },
    {
      "question": "Como afecta la retencion de IRPF al total de la factura?",
      "answer": "La retencion de IRPF es un adelanto de impuestos que el cliente deduce e ingresa a Hacienda en tu nombre, por lo que se resta del importe total a cobrar."
    },
    {
      "question": "Puedo usar esta herramienta para emitir facturas legales?",
      "answer": "Este generador te ayuda a calcular y redactar el documento con todos los campos obligatorios, el cual puedes imprimir o guardar para entregarlo formalmente."
    }
  ],
  cta: {
    preset: "hostinger",
    title: "Obten tu propio dominio y hosting web para escalar tu negocio hoy",
    description: "Asegura una presencia digital profesional con servidores rapidos, certificados SSL incluidos y soporte tecnico experto 24/7 para tu emprendimiento.",
    buttonText: "Ver planes web"
  }
};
