import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-rentabilidad-producto",
  title: "Calculadora de Rentabilidad de Producto y Margen E-commerce",
  shortTitle: "Rentabilidad Producto",
  seoTitle: "Calculadora de Rentabilidad de Producto | PymeKit",
  seoDescription: "Calcula el margen de ganancia, ROI y utilidad neta por producto en tu tienda online descontando comisiones de pasarela, costos de envio e impuestos.",
  summary: "Determina con precision el margen real y la utilidad neta de cada producto en tu e-commerce considerando costos de fabricacion, comisiones de pasarelas de pago, logistica y empaque.",
  category: "ecommerce",
  tags: ["ecommerce", "rentabilidad", "margen de ganancia", "tienda online", "costos de envio", "pasarela de pagos"],
  createdAt: "2026-12-18",
  targetAudience: "Emprendedores de e-commerce, gerentes de tiendas online y marcas D2C en LATAM y Espana.",
  editorial: {
    heading: "Como calcular la rentabilidad real de un producto en tu tienda online",
    paragraphs: [
      "Muchos emprendedores de e-commerce cometen el error de calcular su ganancia restando unicamente el costo de adquisicion al precio de venta. Sin embargo, operar una tienda online implica incurrir en multiples costos ocultos que merman drásticamente el margen de beneficio, tales como comisiones de pasarelas de pago, tarifas logísticas de ultima milla, empaque y mermas por devoluciones.",
      "Esta calculadora permite simular el escenario financiero exacto de tus articulos para garantizar que cada venta genere flujo de caja positivo. Al integrar porcentajes de comision variable, tarifas fijas por transaccion y costos operativos recurrentes, podras fijar precios competitivos sin sacrificar la viabilidad financiera de tu negocio digital en Latinoamerica o Espana."
    ],
    formulaOrLogic: "Utilidad Neta = Precio de Venta - Costo de Producto - (Precio de Venta * % Comision Pasarela) - Tarifa Fija Pasarela - Costo de Envio - Costo de Empaque - Costos Operativos Fijos por Unidad.",
    practicalExamples: [
      {
        title: "Venta de cosmetico natural en LATAM",
        scenario: "Precio de venta $25 USD, costo de produccion $7 USD, pasarela 4.5% + $0.30 USD, envio fulfillment $4 USD, empaque $0.70 USD.",
        result: "Utilidad neta de $12.57 USD por unidad con un margen de ganancia real del 50.28%."
      },
      {
        title: "Venta de accesorio de tecnologia en Espana",
        scenario: "Precio de venta 45 EUR, costo de adquisicion 12 EUR, pasarela 1.5% + 0.25 EUR, envio 3.50 EUR, empaque 0.75 EUR.
        result: "Utilidad neta de 27.28 EUR por unidad con un margen de ganancia real del 60.62%."
      }
    ]
  },
  faqs: [
    {
      question: "Por que es vital incluir las comisiones de pasarelas de pago?",
      answer: "Las pasarelas de pago y agregadores cobran un porcentaje mas una tarifa fija por cada transaccion procesada. Si no se descuentan del precio de venta, estas comisiones pueden absorber hasta un 30% de la utilidad bruta esperada."
    },
    {
      question: "Como afecta el costo de envio y devoluciones al margen?",
      answer: "El costo logistico y la tasa de devolucion tipica de e-commerce impactan directamente el flujo. Si absorbes los envios o pagas la logistica inversa, debes prorratear ese costo por cada producto vendido para no operar a perdida."
    },
    {
      question: "Cual es un margen de rentabilidad saludable para e-commerce?",
      answer: "En terminos generales, se busca un margen de contribucion superior al 50% y una utilidad neta final despues de todos los gastos operativos superior al 20% para asegurar la sostenibilidad y crecimiento del negocio."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Impulsa las ventas y la conversion de tu tienda online con un diseno web profesional",
    description: "Desarrollamos plataformas e-commerce rapidas, optimizadas para conversion y conectadas con tus pasarelas y herramientas logisticas favoritas.",
    buttonText: "Solicitar asesoria web"
  }
};
