import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-link-whatsapp-inmobiliarias",
  title: "Generador de Link de WhatsApp para Inmobiliarias y Agentes",
  shortTitle: "Link WhatsApp Inmobiliario",
  seoTitle: "Generador Link WhatsApp Inmobiliarias y Agentes | PymeKit",
  seoDescription: "Crea enlaces wa.me y mensajes prellenados para captar leads inmobiliarios por WhatsApp en LATAM y España. Personaliza por propiedad y operación gratis.",
  summary: "Genera enlaces directos de WhatsApp con mensajes prellenados por tipo de operación, código de propiedad y zona para convertir visitas en citas reales.",
  category: "whatsapp",
  tags: ["whatsapp", "inmobiliarias", "bienes raices", "captacion leads", "wa.me", "agentes inmobiliarios", "mensajes prellenados"],
  createdAt: "2026-12-11",
  targetAudience: "Agentes inmobiliarios, brokers, desarrolladoras y portales de propiedades en LATAM y España.",
  editorial: {
    heading: "Cómo estructurar un enlace de WhatsApp que califique al comprador",
    paragraphs: [
      "En el sector inmobiliario, responder tarde o recibir mensajes genéricos como 'Hola, info' hace perder hasta el 40% de los prospectos calificados. Al usar un enlace wa.me con un mensaje prellenado estratégico, el interesado envía automáticamente el código de la propiedad, el tipo de operación y su disponibilidad, permitiendo que el asesor responda con datos concretos desde el primer minuto.",
      "Para maximizar la conversión en campañas de Meta Ads, portales inmobiliarios o carteles físicos con QR, conviene incluir el código de referencia interno y la zona o barrio. De esta forma, si manejas decenas de propiedades en venta o alquiler, sabrás exactamente qué ficha despertó el interés sin tener que repreguntar ni perder ritmo comercial."
    ],
    formulaOrLogic: "https://wa.me/{código_país}{teléfono_sin_ceros}?text={mensaje_codificado_UTF8}",
    practicalExamples: [
      {
        title: "Departamento en venta en Palermo (Argentina)",
        scenario: "Agente en CABA (+54 9 11 5555-1234) que publica un 3 ambientes (Ref: PAL-304) en Meta Ads.",
        result: "Enlace con mensaje: 'Hola, me interesa comprar la propiedad Ref: PAL-304 en Palermo. ¿Sigue disponible para coordinar una visita?'"
      },
      {
        title: "Piso en alquiler en Chamberí (España)",
        scenario: "Inmobiliaria en Madrid (+34 612 345 678) que atiende consultas de alquiler residencial (Ref: MAD-88).",
        result: "Enlace con mensaje: 'Hola, quiero consultar por el alquiler de la propiedad Ref: MAD-88 en Chamberí. ¿Cuáles son los requisitos de ingreso?'"
      }
    ]
  },
  faqs: [
    {
      question: "¿Cómo debo ingresar el número de WhatsApp para Argentina o México?",
      answer: "Selecciona el país en el desplegable e ingresa el número sin el signo + ni espacios. Para móviles de Argentina recuerda anteponer el 9 después del 54 (ej. 91155551234) y para México el número a 10 dígitos tras el 52."
    },
    {
      question: "¿El enlace wa.me funciona en WhatsApp Business y WhatsApp normal?",
      answer: "Sí, el formato oficial wa.me abre automáticamente la aplicación que tenga instalada el cliente (WhatsApp estándar o Business) tanto en iOS y Android como en WhatsApp Web."
    },
    {
      question: "¿Puedo usar este enlace en códigos QR para carteles de se vende?",
      answer: "Sí. Al copiar el enlace generado puedes pegarlo en cualquier generador de QR. Incluir el código de referencia en el mensaje te permitirá saber qué cartel físico generó la consulta."
    },
    {
      question: "¿El mensaje prellenado se envía solo o el cliente debe presionar enviar?",
      answer: "Por políticas de privacidad de WhatsApp, el mensaje aparece escrito en la caja de texto del cliente y este solo debe tocar el botón de enviar para iniciar la conversación."
    }
  ],
  cta: {
    preset: "jason",
    title: "Cobrar alquileres, expensas y cuotas sin perseguir a cada inquilino",
    description: "Si administras alquileres o vendes en cuotas, JASON envía por WhatsApp los recordatorios de vencimiento, responde las dudas de pago y registra quién pagó y quién debe, sin que tengas que escribir cliente por cliente.",
    buttonText: "Ver cómo cobra JASON"
  }
};
