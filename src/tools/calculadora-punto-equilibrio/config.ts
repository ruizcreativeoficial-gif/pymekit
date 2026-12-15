import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "calculadora-punto-equilibrio",
  title: "Calculadora de Punto de Equilibrio Financiero para PyMEs",
  shortTitle: "Punto de Equilibrio",
  seoTitle: "Calculadora de Punto de Equilibrio | PymeKit",
  seoDescription: "Calcula cuantas unidades debes vender para cubrir tus costos fijos y variables. Herramienta financiera esencial para tu negocio.",
  summary: "Determina el volumen minimo de ventas y unidades que tu negocio necesita comercializar para no generar perdidas ni ganancias.",
  category: "finanzas",
  tags: ["punto de equilibrio", "finanzas pyme", "costos fijos", "margen de contribucion", "rentabilidad"],
  createdAt: "2026-12-15",
  targetAudience: "Propietarios de pymes, emprendedores y gerentes financieros en LATAM y Espana",
  editorial: {
    heading: "Como calcular el punto de equilibrio en tu empresa",
    paragraphs: [
      "El punto de equilibrio es el volumen de ventas necesario para cubrir exactamente todos los costos operativos, tanto fijos como variables, logrando un beneficio neto de cero. Conocer esta metrica permite definir metas comerciales claras y evaluar la viabilidad de nuevos productos o servicios sin arriesgar el capital de trabajo de la empresa.",
      "Para una correcta toma de decisiones financieras, es fundamental separar con precision los gastos fijos (alquiler, salarios administrativos, software) de los costos variables (materias primas, comisiones de venta, envios). Esto garantiza que el margen de contribucion unitario refleje la realidad operativa y evite sorpresas en el flujo de caja al cierre de mes."
    ],
    formulaOrLogic: "Punto de Equilibrio en Unidades = Costos Fijos Totales / (Precio de Venta Unitario - Costo Variable Unitario)",
    practicalExamples: [
      {
        title: "Cafeteria artesanal",
        scenario: "Costos fijos de 3,000 USD mensuales, precio por cafe de 4 USD y costo variable por unidad de 1.50 USD.",
        result: "Necesita vender 1,200 tazas mensuales para alcanzar su punto de equilibrio."
      },
      {
        title: "Tienda de ropa online",
        scenario: "Gastos fijos de 5,000 EUR, precio promedio de prenda 50 EUR y costo variable unitario de 20 EUR.",
        result: "Debe despachar 167 prendas al mes para cubrir la totalidad de sus operaciones."
      }
    ]
  },
  faqs: [
    {
      question: "Que diferencia hay entre costo fijo y costo variable?",
      answer: "Los costos fijos no cambian sin importar cuanto vendas, como el alquiler o los sueldos base. Los costos variables aumentan directamente con cada unidad producida o vendida, como los insumos y las comisiones."
    },
    {
      question: "Por que es vital conocer mi punto de equilibrio?",
      answer: "Porque establece la base minima sobre la cual puedes planificar tus estrategias de crecimiento y asegura que no pongas en riesgo la estabilidad financiera de tu negocio."
    },
    {
      question: "Como afecta el punto de equilibrio si decido subir mis precios?",
      answer: "Un incremento en el precio de venta unitario aumenta el margen de contribucion, lo que reduce directamente la cantidad de unidades que debes vender para alcanzar el equilibrio."
    }
  ],
  cta: {
    preset: "jason",
    title: "Evita que los clientes retrasen sus pagos y recupera tu flujo de caja con JASON",
    description: "JASON es un agente de IA de COBRANZAS que envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos por WhatsApp automatizando toda la gestion de cobranza.",
    buttonText: "Automatizar Cobranzas"
  }
};
