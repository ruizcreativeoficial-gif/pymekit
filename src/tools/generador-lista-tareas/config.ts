import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-lista-tareas",
  title: "Generador de Listas de Tareas por Prioridad para Pymes",
  shortTitle: "Lista Tareas",
  seoTitle: "Generador de Listas de Tareas por Prioridad | PymeKit",
  seoDescription: "Crea y organiza listas de tareas profesionales ordenadas por prioridad y urgencia para tu equipo o pyme en LATAM y Espana de forma rapida y gratuita.",
  summary: "Herramienta digital para estructurar, priorizar y planificar las actividades diarias de tu pyme o equipo de trabajo optimizando la productividad general.",
  category: "legal",
  tags: ["productividad", "tareas", "prioridad", "pymes", "organizacion", "gestion"],
  createdAt: "2026-12-20",
  targetAudience: "Emprendedores y gerentes de pymes en LATAM y Espana",
  editorial: {
    heading: "Como priorizar eficazmente las tareas de tu negocio",
    paragraphs: [
      "Una correcta priorizacion de actividades diarias evita el desgaste operativo y asegura que los recursos de la pyme se enfoquen en aquellas iniciativas que generan mayor valor financiero y cumplimiento normativo. Clasificar las tareas segun su impacto real permite mantener al equipo alineado con los objetivos estrategicos de la empresa sin perder de vista los plazos criticos.",
      "Implementar un metodo estructurado de gestion de pendientes reduce significativamente los errores humanos, mejora los tiempos de respuesta ante imprevistos y optimiza la rentabilidad general de la organizacion. Al separar lo urgente de lo importante, los directivos pueden delegar con precision y medir el rendimiento operativo de forma transparente."
    ],
    formulaOrLogic: "Puntuacion = (Urgencia * 2) + Impacto Estrategico",
    practicalExamples: [
      {
        "title": "Renovacion de licencias municipales",
        "scenario": "Tramite legal obligatorio para operar que vence en 48 horas.",
        "result": "Prioridad Maxima (Urgencia 5, Impacto 5)"
      },
      {
        "title": "Rediseño menor de logotipo web",
        "scenario": "Mejora visual estetica sin impacto comercial inmediato.",
        "result": "Prioridad Baja (Urgencia 1, Impacto 2)"
      }
    ]
  },
  faqs: [
    {
      "question": "Como se determina la prioridad de cada tarea?",
      "answer": "Se calcula combinando el nivel de urgencia temporal y el impacto estrategico que tiene la actividad sobre la operacion y rentabilidad del negocio."
    },
    {
      "question": "Puedo exportar mi lista de tareas generada?",
      "answer": "Si, puedes copiar todo el listado estructurado directamente al portapapeles con un solo boton para llevarlo a tu gestor favorito."
    },
    {
      "question": "Esta herramienta es completamente gratuita para pymes?",
      "answer": "Si, PymeKit ofrece este generador de forma libre y sin restricciones de uso para emprendedores en Espana y Latinoamerica."
    }
  ],
  cta: {
    preset: "hostinger",
    title: "Lleva tu pyme al siguiente nivel con dominio y hosting profesional",
    description: "Asegura una presencia digital solida para tu negocio con planes de alojamiento web rapidos, seguros y con soporte tecnico garantizado las 24 horas.",
    buttonText: "Ver planes web"
  }
};
