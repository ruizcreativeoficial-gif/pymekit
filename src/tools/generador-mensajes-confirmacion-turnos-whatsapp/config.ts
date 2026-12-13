import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-mensajes-confirmacion-turnos-whatsapp",
  title: "Generador de mensajes de confirmación de turnos por WhatsApp",
  shortTitle: "Confirmación de turnos",
  seoTitle: "Confirmación de Turnos por WhatsApp para Clínicas | PymeKit",
  seoDescription: "Crea mensajes profesionales de confirmación de citas por WhatsApp para clínicas, estéticas y consultorios. Reduce inasistencias con recordatorios claros.",
  summary: "Redacta al instante mensajes de confirmación y recordatorio de citas por WhatsApp adaptados a clínicas, consultorios y centros de estética en LATAM y España.",
  category: "whatsapp",
  tags: [
    "whatsapp",
    "confirmacion de turnos",
    "clinicas",
    "esteticas",
    "recordatorio de citas",
    "ausentismo"
  ],
  createdAt: "2026-12-13",
  targetAudience: "Clínicas, consultorios médicos, odontólogos y centros de estética",
  editorial: {
    heading: "Cómo reducir el ausentismo en tu clínica con confirmaciones por WhatsApp",
    paragraphs: [
      "Las inasistencias sin aviso representan entre el 15 % y el 25 % de los turnos perdidos en consultorios médicos, odontológicos y centros de estética. Enviar un recordatorio estructurado por WhatsApp entre 24 y 48 horas antes permite liberar espacios a tiempo y reasignarlos a pacientes en lista de espera.",
      "Un buen mensaje de confirmación debe incluir cuatro elementos clave: el nombre del paciente para generar cercanía, la fecha y hora exactas, la ubicación o modalidad de atención y una instrucción simple para confirmar o reprogramar sin fricción."
    ],
    formulaOrLogic: "Estructura del mensaje = Saludo personalizado + Servicio y fecha/hora + Dirección o modalidad + Regla de reprogramación + Llamado a la acción claro (Responder SÍ o 1).",
    practicalExamples: [
      {
        title: "Centro de estética facial",
        scenario: "Turno de limpieza facial profunda agendado para el jueves a las 16:30 hs con política de cancelación de 24 horas.",
        result: "Mensaje cercano que solicita confirmar respondiendo 'SÍ' y recuerda el plazo de 24 horas para reprogramar sin cargo."
      },
      {
        title: "Consultorio odontológico",
        scenario: "Control de ortodoncia para paciente frecuente con tono formal y dirección exacta de la clínica.",
        result: "Recordatorio directo con fecha, hora, dirección y opción rápida de aviso en caso de imprevisto."
      }
    ]
  },
  faqs: [
    {
      question: "¿Con cuánta anticipación conviene enviar la confirmación por WhatsApp?",
      answer: "Lo ideal es enviar el primer recordatorio entre 24 y 48 horas antes de la cita. Ese margen da tiempo suficiente al paciente para organizar su agenda y a tu recepción para reasignar el turno si alguien cancela."
    },
    {
      question: "¿Qué tono funciona mejor para clínicas y centros de estética?",
      answer: "En centros de estética y bienestar suele funcionar mejor un tono cercano y amable. En clínicas médicas u odontológicas, un tono formal pero cordial transmite mayor profesionalismo y claridad."
    },
    {
      question: "¿Cómo pedir la confirmación sin que el paciente ignore el mensaje?",
      answer: "Evita párrafos largos y cierra siempre con una acción binaria sencilla, como pedir que responda 'SÍ' para confirmar o 'CAMBIAR' si necesita reprogramar."
    }
  ],
  cta: {
    preset: "jason",
    title: "¿Tus pacientes confirman el turno pero se atrasan con los pagos?",
    description: "JASON es el agente de IA de cobranzas que envía recordatorios de vencimiento, persigue cuotas o tratamientos pendientes y registra pagos por WhatsApp automáticamente.",
    buttonText: "Automatizar cobranzas"
  }
};
