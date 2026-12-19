import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-descuento-volumen",
  title: "Calculadora de Descuentos por Volumen para Tiendas Online",
  shortTitle: "Descuentos por Volumen",
  seoTitle: "Calculadora de Descuento por Volumen y Margen | PymeKit",
  seoDescription: "Calcula descuentos por volumen para ecommerce sin perder rentabilidad. Analiza precio unitario, margen y ganancia total por lote en LATAM y Espana.",
  summary: "Optimiza tu estrategia de precios mayoristas y por volumen en tu tienda online. Calcula el impacto en tu margen bruto y asegura la rentabilidad de cada lote vendido.",
  category: "ecommerce",
  tags: ["ecommerce", "precios", "mayorista", "volumen", "margen", "ventas"],
  createdAt: "2026-12-19",
  targetAudience: "Propietarios de tiendas online, gerentes comerciales y marcas D2C que venden al por mayor o por lotes.",
  editorial: {
    heading: "Como estructurar descuentos por volumen sin destruir tu margen comercial",
    paragraphs: [
      "Establecer una politica de descuentos por volumen atractiva es fundamental para incentivar compras de mayor valor monetario y acelerar la rotacion de inventario. Sin embargo, un calculo erroneo en la rebaja aplicada puede dejar a tu tienda online operando por debajo del punto de equilibrio, especialmente al sumar costos de envio y comisiones de pasarelas de pago.",
      "Utilizando esta herramienta estrategica podras simular diferentes escenarios de descuento por tramos, evaluando con precision matematica el costo de produccion, el precio final rebajado, el margen unitario resultante y la ganancia total acumulada por lote para garantizar un crecimiento saludable."
    ],
    formulaOrLogic: "Margen Unitario = ((Precio con Descuento - Costo Unitario) / Precio con Descuento) * 100. Ganancia Total = (Precio con Descuento - Costo Unitario) * Cantidad del Lote.",
    practicalExamples: [
      {
        title: "Lote standard de 50 unidades",
        scenario: "Precio base de 20 USD, costo de 8 USD, con 15% de descuento por volumen.",
        result: "Precio final 17 USD, margen unitario de 52.9% y ganancia total de 450 USD."
      },
      {
        title: "Lote corporativo de 200 unidades",
        scenario: "Precio base de 20 USD, costo de 8 USD, con 30% de descuento por volumen.",
        result: "Precio final 14 USD, margen unitario de 42.8% y ganancia total de 1,200 USD."
      }
    ]
  },
  faqs: [
    {
      question: "Como determinar el porcentaje maximo de descuento sin perder dinero?",
      answer: "Debes calcular tu punto de contribucion restando costos variables, envios y comisiones de pasarela al precio base. El descuento jamas debe superar el margen bruto disponible asegurando tu operacion."
    },
    {
      question: "Es mejor ofrecer descuento porcentual o precio fijo por cantidad?",
      answer: "Ambos son validos. Los porcentajes escalonados incentivan compras mas grandes de forma intuitiva, mientras que los precios fijos por lote redondean la transaccion facilitando la decision del comprador."
    },
    {
      question: "Como influyen los costos de envio en los pedidos por volumen?",
      answer: "A mayor volumen, el peso y volumen logistico aumentan. Asegurate de incluir estimaciones de embalaje y transporte dentro del costo unitario o exigir un pedido minimo para envios gratis."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Disena una tienda online optimizada para convertir ventas al por mayor",
    description: "Transforma tu catalogo digital con una plataforma B2B moderna, rapida y lista para integrar tarifas escalonadas y cotizaciones automaticas.",
    buttonText: "Ver soluciones web B2B"
  }
};
