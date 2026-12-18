import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-horas-trabajadas",
  title: "Calculadora de horas trabajadas y jornada laboral",
  shortTitle: "Horas trabajadas",
  seoTitle: "Calculadora de horas trabajadas y extras | PymeKit",
  seoDescription: "Calcula con precisión las horas trabajadas diarias, semanales, pausas no remuneradas y horas extra para nómina en LATAM y España.",
  summary: "Determina el total de horas netas trabajadas descontando descansos, controla el cumplimiento de la jornada legal y estima horas extras para liquidar nóminas sin errores.",
  category: "legal",
  tags: [
    "horas trabajadas",
    "control horario",
    "jornada laboral",
    "horas extra",
    "nomina",
    "recursos humanos",
    "registro de jornada"
  ],
  createdAt: "2026-12-18",
  targetAudience: "Equipos de RRHH, pymes, gerentes de tienda y trabajadores en LATAM y España",
  editorial: {
    heading: "Cómo calcular las horas trabajadas netas y evitar errores en nómina",
    paragraphs: [
      "El cálculo exacto de las horas trabajadas es fundamental tanto para cumplir con las normativas de registro horario en España y Latinoamérica como para garantizar pagos justos en nómina. No basta con restar la hora de salida menos la de entrada; es obligatorio descontar las pausas de almuerzo o descansos no remunerados y considerar si el turno cruza la medianoche.",
      "Cuando la jornada efectiva supera el límite diario o semanal establecido por contrato o ley (por ejemplo, 8 horas diarias o 40-48 horas semanales según el país), el excedente debe clasificarse como horas extraordinarias. Llevar este control en formato decimal (como 8.50 horas en lugar de 8h 30m) facilita enormemente la multiplicación directa por el valor de la hora en hojas de cálculo y sistemas contables."
    ],
    formulaOrLogic: "Horas Netas = (Hora Salida - Hora Entrada) - Tiempo de Pausa; Horas Extra = Máx(0, Horas Netas - Jornada Límite)",
    practicalExamples: [
      {
        title: "Turno diurno estándar con pausa de almuerzo",
        scenario: "Un empleado ingresa a las 08:30, sale a las 18:00 y toma 60 minutos de almuerzo no remunerado, con jornada límite de 8 horas.",
        result: "9.50 horas brutas menos 1.00 hora de pausa = 8.50 horas netas (8.00 horas ordinarias y 0.50 horas extra)."
      },
      {
        title: "Turno nocturno que cruza la medianoche",
        scenario: "Un operario inicia su turno a las 22:00 y finaliza a las 06:30 del día siguiente, con 30 minutos de descanso.",
        result: "8.50 horas brutas menos 0.50 horas de descanso = 8.00 horas netas trabajadas (0.00 horas extra)."
      }
    ]
  },
  faqs: [
    {
      question: "¿Cómo se convierten los minutos trabajados a formato decimal para nómina?",
      answer: "Para pasar de minutos a formato decimal debes dividir los minutos entre 60. Por ejemplo, 8 horas y 30 minutos equivalen a 8.50 horas (30 / 60 = 0.50), y 8 horas y 15 minutos equivalen a 8.25 horas."
    },
    {
      question: "¿Qué sucede si mi turno de trabajo empieza un día y termina al siguiente?",
      answer: "Si la hora de salida es menor que la hora de entrada (por ejemplo, entrar a las 22:00 y salir a las 06:00), la calculadora asume automáticamente que el turno cruzó la medianoche y suma 24 horas al cálculo para darte la duración real."
    },
    {
      question: "¿El tiempo de comida o almuerzo cuenta como hora trabajada?",
      answer: "Por regla general en España y la mayoría de países de LATAM, la pausa para almorzar o comer no se considera tiempo de trabajo efectivo salvo que el convenio colectivo o contrato indique lo contrario."
    },
    {
      question: "¿Cuál es la jornada laboral máxima estándar en España y LATAM?",
      answer: "Varía según el país: en España y Ecuador es de 40 horas semanales; en Chile se encuentra en transición gradual hacia las 40 horas; en México y Perú es de 48 horas; y en Colombia está en reducción progresiva hacia las 42 horas."
    }
  ],
  cta: {
    preset: "hostinger",
    title: "Lleva tu empresa o portal de recursos humanos online",
    description: "Crea la web corporativa de tu negocio o intranet de equipo con dominio propio, certificado SSL y hosting de alta velocidad.",
    buttonText: "Ver planes de hosting"
  }
};
