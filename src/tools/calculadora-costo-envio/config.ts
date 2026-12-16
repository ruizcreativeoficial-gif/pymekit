import type { ToolConfigInput } from "@/data/tools-registry";
export const toolConfig: ToolConfigInput = {
  slug: "calculadora-costo-envio",
  title: "Calculadora de Costos de Envio para Tiendas Online y Logistica",
  shortTitle: "Costo de Envio",
  seoTitle: "Calculadora de Costos de Envio Ecommerce | PymeKit",
  seoDescription: "Calcula de forma exacta el costo de envio de tus productos sumando peso volumetrico, tarifas de courier, empaque y margenes logisticos para tu tienda online.",
  summary: "Estima con precision los costos logisticos de tus envios nacionales e internacionales considerando peso real, dimensiones, materiales de embalaje y tarifas base de couriers.",
  category: "ecommerce",
  tags: ["envios", "logistica", "ecommerce", "courier", "operaciones", "paqueteria"],
  createdAt: "2026-12-16",
  targetAudience: "Propietarios de tiendas online, gerentes de operaciones y emprendedores de comercio electronico.",
  editorial: {
    heading: "Optimiza tu logistica y protege tu margen de ganancia en cada entrega",
    paragraphs: [
      "El costo de envio es uno de los factores mas criticos que determinan la conversion en una tienda online y la rentabilidad del negocio. Calcularlo incorrectamente absorbe los margenes comerciales de cada transaccion, mientras que sobreestimarlo ahuyenta a los compradores en el checkout. Una estrategia logistica rentable requiere analizar con precision el peso real, las dimensiones volumetricas, los costos operativos de empaque y las tarifas vigentes de los operadores logisticos.",
      "Nuestra calculadora esta disenada para procesar tanto el peso fisico de tus paquetes como su volumen mediante la formula estandar de peso volumetrico utilizada por las principales empresas de mensajeria. Al anadir los costos fijos de materiales y el margen de seguridad, obtendras una tarifa final precisa que te permitira definir si absorbes el costo o lo trasladas de manera competitiva a tus clientes."
    ],
    formulaOrLogic: "Costo Total = Tarifa Base Courier + (Mayor valor entre Peso Real y Peso Volumetrico x Costo por Kilogramo) + Costos de Empaque + Margen Operativo",
    practicalExamples: [
      {
        title: "Envio Nacional de Producto Mediano",
        scenario: "Paquete de 2 kg reales, dimensiones 30x20x15 cm (divisor 5000), tarifa base de $5 y costo por kg de $2. Empaque de $1 y margen de 10%.",
        result: "Costo logistico total de $10.12 para el operador, asegurando rentabilidad operativa."
      },
      {
        title: "Envio Internacional Volumetrico",
        scenario: "Caja ligera pero voluminosa de 1 kg real, dimensiones 50x40x30 cm. Peso volumetrico de 12 kg. Tarifa base de $15 y $4 por kg.",
        result: "Costo logistico total de $67.10 debido al impacto del espacio ocupado en la aeronave o vehiculo."
      }
    ]
  },
  faqs: [
    {
      question: "Como se calcula el peso volumetrico de un envio?",
      answer: "El peso volumetrico se obtiene multiplicando el largo, alto y ancho del paquete en centimetros y dividiendo el resultado entre un factor divisor estandar del mercado, habitualmente 5000 para envios aereos o terrestres."
    },
    {
      question: "Por que debo cobrar mas que solo la tarifa del courier?",
      answer: "Debes considerar costos ocultos como cajas, cinta, etiquetas, material de proteccion (burbuja) y el tiempo operativo de empaque para evitar perdidas hormiga en tu e-commerce."
    },
    {
      question: "Es mejor absorver el costo de envio u ofrecer envio gratis?",
      answer: "Depende de tu margen de producto. Muchos comercios integran una parte del costo logistico dentro del precio del producto para ofrecer envio gratis, lo cual incrementa notablemente la conversion."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Necesitas escalar la tecnologia y conversion de tu tienda online?",
    description: "Disenamos y desarrollamos plataformas B2B de alto rendimiento optimizadas para convertir visitantes en clientes recurrentes.",
    buttonText: "Agendar asesoria web"
  }
};
