import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "generador-mensaje-bienvenida-whatsapp",
  title: "Generador de mensajes de bienvenida para WhatsApp Business",
  shortTitle: "Bienvenida WhatsApp",
  seoTitle: "Generador de mensajes de bienvenida WhatsApp | PymeKit",
  seoDescription: "Crea mensajes de bienvenida profesionales para WhatsApp Business en segundos. Mejora tu tasa de respuesta y filtra clientes en LATAM y España.",
  summary: "Redacta mensajes automáticos de bienvenida para WhatsApp Business según tu rubro, tono de marca y horario de atención.",
  category: "whatsapp",
  tags: ["whatsapp", "whatsapp business", "bienvenida", "mensajes automaticos", "atencion al cliente", "pymes"],
  createdAt: "2026-12-17",
  targetAudience: "Emprendedores, tiendas online, inmobiliarias y pymes en LATAM y España",
  editorial: {
    heading: "Cómo estructurar un mensaje de bienvenida efectivo en WhatsApp Business",
    paragraphs: [
      "El mensaje de bienvenida es el primer contacto automático que recibe un cliente potencial cuando escribe por primera vez o tras 14 días de inactividad. Un texto genérico como 'En breve te atendemos' genera fricción y aumenta la tasa de abandono antes de que tu equipo responda.",
      "Para maximizar la conversión, combina tres elementos: saludo personalizado con el nombre del negocio, expectativa clara de tiempo de respuesta según tu horario comercial y una pregunta filtro o menú numérico (1, 2, 3) que dirija al usuario a indicar su necesidad exacta desde el primer minuto."
    ],
    formulaOrLogic: "Estructura óptima: Saludo + Propuesta de valor o confirmación de horario + Pregunta filtro o menú rápido + Cierre cordial (ideal entre 140 y 260 caracteres).",
    practicalExamples: [
      {
        title: "Tienda online de calzado en México",
        scenario: "Horario de 9:00 a 19:00, tono cercano y menú de 3 opciones para agilizar pedidos.",
        result: "Redujo el tiempo de calificación inicial de 4 minutos a 45 segundos y aumentó en 22% los pedidos cerrados en el primer contacto."
      },
      {
        title: "Clínica dental en Madrid",
        scenario: "Tono profesional, confirmación de respuesta en menos de 15 minutos y solicitud de motivo de consulta.",
        result: "Logró que el 78% de los pacientes nuevos enviaran su disponibilidad y tratamiento de interés antes de la respuesta del recepcionista."
      }
    ]
  },
  faqs: [
    {
      question: "¿Dónde se configura el mensaje de bienvenida en WhatsApp Business?",
      answer: "Debes abrir WhatsApp Business, ir a Ajustes o Herramientas para la empresa, seleccionar Mensaje de bienvenida, activar el interruptor y pegar el texto generado."
    },
    {
      question: "¿Cuántos caracteres recomienda WhatsApp para la bienvenida?",
      answer: "Aunque WhatsApp permite mensajes largos, lo ideal es mantener la bienvenida entre 120 y 280 caracteres para que el cliente pueda leerla completa en una sola pantalla sin hacer scroll."
    },
    {
      question: "¿Puedo usar este mensaje fuera de horario comercial?",
      answer: "Sí, pero te recomendamos activar también el Mensaje de ausencia en WhatsApp Business para indicar claramente a qué hora retomarán la atención."
    }
  ],
  cta: {
    preset: "jason",
    title: "¿Tus clientes se olvidan de pagar sus cuotas?",
    description: "Conecta JASON a tu WhatsApp para enviar recordatorios de vencimiento, hacer seguimiento a cuotas atrasadas y registrar pagos automáticamente.",
    buttonText: "Automatizar cobranzas"
  }
};
