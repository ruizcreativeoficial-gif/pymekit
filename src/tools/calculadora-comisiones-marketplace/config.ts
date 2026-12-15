import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-comisiones-marketplace",
  title: "Calculadora de Comisiones de Marketplaces",
  shortTitle: "Comisiones Marketplace",
  seoTitle: "Calculadora de Comisiones de Marketplaces | PymeKit",
  seoDescription: "Calcula la comisión exacta, costos de envío logístico e impuesto retenido al vender en Mercado Libre, Amazon, Linio u otros marketplaces en LATAM y España.",
  summary: "Determina la rentabilidad real de tus productos al vender en plataformas de comercio electrónico descontando comisiones porcentuales, tarifas fijas y costos logísticos.",
  category: "ecommerce",
  tags: ["marketplace", "comisiones", "ecommerce", "mercadolibre", "amazon", "rentabilidad", "ventas online"],
  createdAt: "2026-12-15",
  targetAudience: "Emprendedores, pymes y marcas que venden en plataformas multicanal de comercio electrónico.",
  editorial: {
    heading: "Optimiza tu margen neto al vender en marketplaces de comercio electrónico",
    paragraphs: [
      "Vender a través de grandes plataformas de comercio electrónico incrementa de forma masiva la visibilidad de tu catálogo, pero las tarifas asociadas pueden erosionar tu margen operativo si no calculas correctamente el precio de venta final. Cada canal aplica estructuras complejas que combinan porcentajes sobre el precio bruto, cargos fijos por unidad vendida y tarifas de cumplimiento logístico.",
      "Utilizar esta herramienta te permite simular distintos escenarios antes de publicar nuevos productos o realizar ajustes masivos de precios. Al contemplar la comisión porcentual, la tarifa fija por transacción, el costo logístico de envío y las retenciones impositivas aplicables en tu país, aseguras que cada venta genere un retorno financiero positivo para tu negocio."
    ],
    formulaOrLogic: "Margen Neto = Precio de Venta - (Comisión Porcentual + Tarifa Fija + Costo Logístico + Retenciones + Costo del Producto)",
    practicalExamples: [
      {
        title: "Venta de accesorio tecnológico en Mercado Libre",
        scenario: "Precio de venta de $50 USD con comisión del 13% más cargo fijo de $1 USD, envío de $4 USD y costo de adquisición de $20 USD.",
        result: "La comisión total y costos restan $31.50 USD, dejando una ganancia neta de $18.50 USD (37% de margen real)."
      },
      {
        title: "Comercialización de calzado en Amazon",
        scenario: "Precio de venta de $80 EUR con comisión del 15% sin cargo fijo, gestión logística propia de $6 EUR y costo de producto de $30 EUR.",
        result: "Los costos operativos y comisiones suman $48 EUR, arrojando un beneficio neto de $32 EUR por unidad despachada."
      }
    ]
  },
  faqs: [
    {
      "question": "¿Cómo influye la tarifa fija en productos de bajo precio?",
      "answer": "En artículos de menor valor, la tarifa fija por unidad representa un porcentaje desproporcionadamente alto del precio total, reduciendo drásticamente la rentabilidad comparado con productos de ticket alto."
    },
    {
      "question": "¿Se deben incluir los impuestos en el cálculo de comisiones?",
      "answer": "Sí, muchos marketplaces retienen impuestos sobre el valor de la transacción o cobran comisiones sobre el monto total incluyendo IVA o impuestos locales, por lo que debes considerarlos para evitar sorpresas."
    },
    {
      "question": "¿Cómo afecta el costo logístico al margen final?",
      "answer": "Si utilizas servicios de almacenamiento y despacho gestionados por la plataforma, las tarifas varían según el peso y las dimensiones del paquete, impactando directamente en tu utilidad neta por artículo."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Potencia tu tienda online con un diseño web B2B de alto rendimiento",
    description: "Desarrollamos experiencias digitales orientadas a la conversión y plataformas integradas para escalar tus operaciones de comercio electrónico sin comisiones abusivas.",
    buttonText: "Solicitar asesoría web"
  }
};
