import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-dias-habiles",
  title: "Calculadora de Días Hábiles y Laborales entre Fechas",
  shortTitle: "Días Hábiles",
  seoTitle: "Calculadora de Días Hábiles y Laborales | PymeKit",
  seoDescription: "Calcula de forma precisa los días hábiles, laborables y naturales entre dos fechas excluyendo fines de semana. Ideal para plazos legales, contratos y entregas.",
  summary: "Herramienta profesional para calcular con precisión los días hábiles y laborables entre dos fechas, descontando fines de semana y facilitando la gestión de plazos legales y operativos en empresas.",
  category: "legal",
  tags: ["dias habiles", "plazos legales", "calendario laboral", "fechas", "pyme", "operaciones"],
  createdAt: "2026-12-19",
  targetAudience: "Emprendedores, departamentos legales, gerentes de operaciones y administradores de pymes.",
  editorial: {
    heading: "Cómo calcular plazos y días hábiles correctamente",
    paragraphs: [
      "En el ámbito comercial, contractual y legal, el cálculo correcto de los días hábiles es fundamental para evitar penalizaciones, cumplir con normativas fiscales y asegurar la entrega oportuna de proyectos o mercancías. Los días hábiles excluyen tradicionalmente los sábados y domingos, permitiendo planificar las operaciones empresariales con base en los días reales de trabajo efectivo.",
      "Nuestra calculadora procesa el rango de fechas que ingreses descontando de forma automática los fines de semana, permitiendo además obtener un desglose claro de los días naturales totales, semanas completas y jornadas laborales disponibles. Esto optimiza la estimación de plazos de entrega y requerimientos legales en cualquier jurisdicción de Iberoamérica."
    ],
    formulaOrLogic: "Días Hábiles = Días Totales Naturales - Fines de Semana (Sábados y Domingos)",
    practicalExamples: [
      {
        title: "Plazo de entrega contractual",
        scenario: "Un contrato mercantil firmado el lunes 1 de junio exige la entrega de un informe técnico en 15 días hábiles.",
        result: "El plazo finaliza el lunes 22 de junio, tras descontar 3 fines de semana completos."
      },
      {
        title: "Respuesta a requerimiento fiscal",
        scenario: "La autoridad tributaria notifica un requerimiento el viernes 10 de julio con un plazo de 10 días hábiles para responder.
        result: "La fecha límite para presentar la documentación vence el viernes 24 de julio."
      }
    ]
  },
  faqs: [
    {
      question: "¿Qué se considera un día hábil comercialmente?",
      answer: "Comercialmente, un día hábil es cualquier día de la semana de lunes a viernes que no sea festivo oficial ni fin de semana, dedicado a la actividad laboral regular."
    },
    {
      question: "¿Se excluyen los fines de semana en este cálculo?",
      answer: "Sí, la herramienta descuenta de manera automática todos los sábados y domingos comprendidos entre la fecha de inicio y la fecha de término seleccionadas."
    },
    {
      question: "¿Cómo afecta el cálculo a los plazos legales?",
      answer: "Conocer exactamente los días hábiles permite cumplir con las normativas procesales y contractuales evitando sanciones por retrasos en entregas o contestaciones legales."
    }
  ],
  cta: {
    preset: "hostinger",
    title: "Lleva tu pyme al siguiente nivel con un hosting web rápido y seguro",
    description: "Obtén dominio gratis, certificado SSL ilimitado y el mejor rendimiento para tu sitio web corporativo o tienda online con Hostinger.",
    buttonText: "Ver Planes Hostinger"
  }
};
