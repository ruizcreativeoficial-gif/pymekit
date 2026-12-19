import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "generador-respuestas-rapidas-whatsapp",
  title: "Generador de Respuestas Rápidas para WhatsApp Business",
  shortTitle: "Respuestas Rápidas WhatsApp",
  seoTitle: "Generador de Respuestas Rápidas para WhatsApp | PymeKit",
  seoDescription: "Crea plantillas de respuestas rápidas para WhatsApp Business en segundos. Optimiza la atención al cliente y estandariza la comunicación comercial de tu pyme.",
  summary: "Herramienta gratuita para estructurar y generar plantillas profesionales de respuestas rápidas en WhatsApp Business, mejorando los tiempos de respuesta y ventas.",
  category: "whatsapp",
  tags: ["whatsapp", "atencion al cliente", "ventas", "plantillas", "pymes", "automatizacion", "chat"],
  createdAt: "2026-12-19",
  targetAudience: "Emprendedores y equipos comerciales que usan WhatsApp Business",
  editorial: {
    heading: "Optimiza tu atención y ventas con plantillas estructuradas",
    paragraphs: [
      "El uso de respuestas rápidas en WhatsApp Business es fundamental para agilizar la interacción con prospectos y clientes sin perder la cercanía. Al estandarizar los mensajes más frecuentes sobre catálogos, precios y ubicaciones, tu equipo reduce el tiempo de espera y proyecta una imagen profesional y sólida en todo momento.",
      "Implementar atajos y textos persuasivos evita errores humanos, asegura que la información clave sobre tus productos o servicios se transmita de forma clara y acelera notablemente el ciclo de cierre de ventas, logrando una mayor eficiencia operativa en canales de mensajería instantánea."
    ],
    formulaOrLogic: "Estructura optimizada: Saludo personalizado + Propuesta de valor o respuesta directa + Llamado a la acción claro.",
    practicalExamples: [
      {
        title: "Consulta de Precios y Catálogo",
        scenario: "Un cliente pregunta por el costo de un servicio o producto estrella.",
        result: "Plantilla directa que entrega el precio base, incluye enlace al catálogo digital y propone una pregunta de seguimiento."
      },
      {
        title: "Información de Ubicación y Horarios",
        scenario: "Un usuario desea saber cómo llegar a la tienda física o cuándo está abierto.",
        result: "Mensaje estructurado con dirección exacta, enlace de Google Maps y horario de atención comercial actualizado."
      }
    ]
  },
  faqs: [
    {
      question: "¿Qué son las respuestas rápidas en WhatsApp Business?",
      answer: "Son atajos de teclado asociados a mensajes predefinidos que te permiten enviar textos largos, enlaces o imágenes de forma instantánea escribiendo una simple barra inclinada."
    },
    {
      question: "¿Cómo se configuran estas plantillas en la aplicación?",
      answer: "Vas a Configuración de la empresa en WhatsApp Business, seleccionas Respuestas rápidas, tocas el icono más y asignas tu atajo junto con el mensaje generado en esta herramienta."
    },
    {
      question: "¿Cuántas respuestas rápidas puedo guardar?",
      answer: "WhatsApp Business permite almacenar hasta 50 respuestas rápidas configuradas con sus respectivos atajos cortos para agilizar cualquier tipo de conversación comercial."
    }
  ],
  cta: {
    preset: "jason",
    title: "Automatiza tus cobros y recuperación de cuotas vencidas por WhatsApp",
    description: "JASON es un agente de IA de COBRANZAS que envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos por WhatsApp con total autonomia.",
    buttonText: "Conocer a JASON"
  }
};
