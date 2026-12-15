import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-descripcion-productos",
  title: "Generador de descripciones de productos para e-commerce",
  shortTitle: "Descripciones de Productos",
  seoTitle: "Generador de descripciones de productos SEO | PymeKit",
  seoDescription: "Crea fichas de producto orientadas a conversion y SEO para tu tienda online en segundos. Incluye beneficios, ficha tecnica y llamada a la accion.",
  summary: "Redacta descripciones de productos persuasivas y optimizadas para SEO con estructura probada para aumentar la tasa de conversion en tu tienda online.",
  category: "ecommerce",
  tags: [
    "ecommerce",
    "copywriting",
    "seo",
    "productos",
    "fichas",
    "conversion",
    "ventas"
  ],
  createdAt: "2026-12-15",
  targetAudience: "Tiendas online, emprendedores y catalogos B2C en LATAM y Espana",
  editorial: {
    heading: "Como estructurar una ficha de producto que convierte",
    paragraphs: [
      "Una descripcion efectiva no solo enumera caracteristicas tecnicas; traduce cada atributo en un beneficio tangible para el comprador. Comenzar con un gancho emocional o solucion a un problema especifico retiene la atencion en los primeros tres segundos de lectura.",
      "Integrar palabras clave de forma natural en el titulo, los puntos clave y el cierre mejora el posicionamiento organico en buscadores y marketplaces como Mercado Libre, Shopify o WooCommerce, reduciendo ademas las dudas frecuentes que frenan el pago."
    ],
    formulaOrLogic: "Estructura AIDA: Gancho de valor + Beneficios en vinetas + Especificaciones tecnicas + Garantia y CTA",
    practicalExamples: [
      {
        title: "Calzado deportivo para running",
        scenario: "Zapatilla ligera con suela de espuma EVA, malla transpirable y envio gratis.",
        result: "Titulo SEO + 3 beneficios enfocados en comodidad y rendimiento + ficha tecnica limpia."
      },
      {
        title: "Termo de acero inoxidable 1L",
        scenario: "Mantiene bebidas frias 24h y calientes 12h, libre de BPA, ideal para oficina o camping.",
        result: "Descripcion persuasiva orientada a durabilidad y ahorro diario con llamada a la accion."
      }
    ]
  },
  faqs: [
    {
      question: "Cuantas palabras debe tener la descripcion de un producto?",
      answer: "Lo ideal es entre 120 y 250 palabras para productos cotidianos, combinando un parrafo breve de apertura con 3 a 5 vinetas escaneables de beneficios."
    },
    {
      question: "Sirve este formato para Shopify, WooCommerce y Mercado Libre?",
      answer: "Si. El texto generado utiliza saltos de linea y vinetas limpias compatibles con cualquier editor de tienda online o marketplace."
    },
    {
      question: "Como evito el contenido duplicado en mi catalogo?",
      answer: "Evita copiar la ficha del fabricante. Usa este generador adaptando el tono de tu marca y destacando el caso de uso principal de tu cliente."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Tu tienda online necesita un diseno que multiplique las ventas?",
    description: "En Ruiz Creative disenan y desarrollan sitios web y tiendas B2B orientadas a conversion, velocidad y posicionamiento SEO.",
    buttonText: "Solicitar auditoria web"
  }
};
