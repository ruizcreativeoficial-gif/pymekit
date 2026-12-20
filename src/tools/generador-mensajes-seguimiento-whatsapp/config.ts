import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-mensajes-seguimiento-whatsapp",
  title: "Generador de Mensajes de Seguimiento por WhatsApp",
  shortTitle: "Seguimiento WhatsApp",
  seoTitle: "Generador de Mensajes de Seguimiento por WhatsApp | PymeKit",
  seoDescription: "Crea mensajes profesionales y persuasivos de seguimiento por WhatsApp para reactivar prospectos, cerrar ventas y dar soporte en tu negocio.",
  summary: "Herramienta interactiva para generar plantillas de seguimiento por WhatsApp adaptadas a ventas, cotizaciones enviadas y reactivación de clientes potenciales.",
  category: "whatsapp",
  tags: [
    "whatsapp",
    "ventas",
    "seguimiento",
    "prospectos",
    "crm",
    "conversiones"
  ],
  createdAt: "2026-12-20",
  targetAudience: "Equipos de ventas, emprendedores y pymes que buscan cerrar más prospectos por WhatsApp.",
  editorial: {
    heading: "Optimiza el cierre de ventas con un seguimiento estructurado en WhatsApp",
    paragraphs: [
      "El éxito en las ventas B2B y B2C a través de canales digitales no depende únicamente del primer contacto, sino de la constancia y relevancia del seguimiento. Muchos emprendedores pierden clientes potenciales valiosos simplemente por no contar con una plantilla clara o por enviar mensajes genéricos que no generan urgencia ni aportan valor real al comprador.",
      "Utilizar mensajes personalizados según la etapa en la que se encuentre el cliente incrementa drásticamente la tasa de respuesta. Al combinar un saludo profesional, una referencia directa a la propuesta enviada y una llamada a la acción de baja fricción, facilitas que el tomador de decisiones responda y avance en el embudo de ventas."
    ],
    formulaOrLogic: "Estrategia de 3 pasos: Contexto inicial + Valor añadido + Llamada a la acción clara.",
    practicalExamples: [
      {
        title: "Cotización enviada hace 48 horas",
        scenario: "Un cliente solicitó presupuesto de servicios y no ha respondido tras recibir la cotización detallada.",
        result: "Mensaje enfocado en resolver dudas técnicas y ofrecer una breve llamada de orientación."
      },
      {
        title: "Reactivación de prospecto frío",
        scenario: "Un lead mostró interés hace dos semanas pero pausó su decisión de compra por presupuesto.",
        result: "Mensaje aportando un caso de éxito reciente y una ventaja por tiempo limitado."
      }
    ]
  },
  faqs: [
    {
      "question": "¿Por qué es importante el seguimiento por WhatsApp?",
      "answer": "Porque las tasas de apertura en WhatsApp superan el 90%, permitiendo una comunicación directa y ágil con tomadores de decisiones."
    },
    {
      "question": "¿Cada cuánto tiempo debo enviar un mensaje de seguimiento?",
      "answer": "Se recomienda un primer seguimiento a las 48 horas de enviar una cotización, y un segundo intento a los 5 o 7 días con un enfoque de valor."
    },
    {
      "question": "¿Cómo evitar ser percibido como spam?",
      "answer": "Aportando siempre información útil en cada mensaje, personalizando con el nombre del cliente y evitando enviar texto excesivo."
    }
  ],
  cta: {
    preset: "jason",
    title: "Automatiza tus cobros y recordatorios de vencimiento por WhatsApp con JASON",
    description: "JASON es un agente de IA de COBRANZAS que envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos por WhatsApp.",
    buttonText: "Conocer a JASON"
  }
};
