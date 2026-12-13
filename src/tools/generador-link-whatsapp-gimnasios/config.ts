import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-link-whatsapp-gimnasios",
  title: "Generador de link de WhatsApp para gimnasios y centros deportivos",
  shortTitle: "Link WhatsApp Gimnasios",
  seoTitle: "Generador de Link de WhatsApp para Gimnasios | PymeKit",
  seoDescription: "Crea enlaces directos y mensajes prellenados de WhatsApp para tu gimnasio o box. Convierte consultas de membresias, clases de prueba y renovaciones al instante.",
  summary: "Genera enlaces wa.me personalizados con mensajes listos para captar socios, agendar clases de prueba y gestionar renovaciones en tu gimnasio sin friccion.",
  category: "whatsapp",
  tags: ["whatsapp", "gimnasios", "fitness", "membresias", "links", "marketing-deportivo"],
  createdAt: "2026-12-13",
  targetAudience: "Dueno de gimnasio, box de CrossFit, estudio de pilates o centro deportivo",
  editorial: {
    heading: "Por que usar enlaces de WhatsApp prellenados en tu gimnasio",
    paragraphs: [
      "En el sector fitness, la mayoria de las consultas llegan desde Instagram, Google Maps o carteles en el local. Si obligas al interesado a agendar tu numero manualmente, pierdes hasta un 60% de los prospectos antes de que envien el primer mensaje.",
      "Un enlace directo con texto predefinido elimina la friccion inicial y le indica a tu recepcion exactamente que busca el usuario: consultar precios de membresia, pedir una clase de prueba gratuita o consultar horarios de actividades especificas."
    ],
    formulaOrLogic: "URL final = https://wa.me/ + [CodigoPais + NumeroLimpio] + ?text= + encodeURIComponent(MensajePersonalizado)",
    practicalExamples: [
      {
        title: "Captacion desde biografia de Instagram",
        scenario: "Gimnasio en Madrid con tarifa mensual de 49 EUR que recibe 120 clics semanales en su perfil.",
        result: "Al usar un link con el mensaje 'Hola, quiero info de la membresia mensual y horarios', la tasa de inicio de conversacion sube de 18% a 44%, sumando 31 consultas calificadas extra por semana."
      },
      {
        title: "Campana de clase de prueba en Facebook Ads",
        scenario: "Box de entrenamiento funcional en Bogota que ofrece 1 sesion gratis para nuevos alumnos.",
        result: "Con un enlace especifico para 'Quiero reservar mi clase de prueba gratis', el equipo comercial identifica la campana al instante y reduce el tiempo de respuesta a menos de 5 minutos."
      }
    ]
  },
  faqs: [
    {
      question: "Como debo escribir el numero de WhatsApp de mi gimnasio?",
      answer: "Debes ingresar el numero completo incluyendo el codigo de pais sin el signo mas (+) ni ceros a la izquierda. Por ejemplo, para Espana empieza con 34, para Mexico con 52, para Colombia con 57 y para Argentina con 549."
    },
    {
      question: "Funciona este enlace tanto en WhatsApp normal como en WhatsApp Business?",
      answer: "Si, el formato oficial wa.me es universal y abre automaticamente la aplicacion que tenga configurada tu numero comercial, ya sea WhatsApp Business en el celular de recepcion o WhatsApp Web en la computadora."
    },
    {
      question: "Puedo usar este link en codigos QR dentro del gimnasio?",
      answer: "Totalmente. Puedes copiar el enlace generado y convertirlo en un codigo QR para pegarlo en la recepcion, espejos o folletos impresos para que los socios consulten por renovaciones o planes anuales."
    }
  ],
  cta: {
    preset: "jason",
    title: "Cobra las cuotas atrasadas de tu gimnasio por WhatsApp en piloto automatico",
    description: "JASON es un agente de IA de cobranzas que envia recordatorios de vencimiento, persigue cuotas mensuales atrasadas y registra pagos de socios por WhatsApp sin que tu equipo pierda tiempo.",
    buttonText: "Conocer a JASON"
  }
};
