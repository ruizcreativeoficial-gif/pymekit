import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-codigos-sku",
  title: "Generador de códigos SKU para productos",
  shortTitle: "Generador SKU",
  seoTitle: "Generador de Códigos SKU Gratis para Productos | PymeKit",
  seoDescription: "Crea códigos SKU ordenados y escalables para tu tienda online o almacén. Estandariza categorías, variantes y tallas en segundos sin duplicados.",
  summary: "Estandariza el inventario de tu ecommerce o tienda física generando códigos SKU limpios, legibles y sin duplicados según categoría, marca y variantes.",
  category: "ecommerce",
  tags: ["sku", "inventario", "ecommerce", "catalogo", "almacen", "variantes"],
  createdAt: "2026-12-15",
  targetAudience: "Tiendas online, pymes minoristas y gestores de almacén en LATAM y España",
  editorial: {
    heading: "Cómo estructurar códigos SKU escalables para tu inventario",
    paragraphs: [
      "Un SKU (Stock Keeping Unit) bien diseñado permite identificar un producto y sus variantes de un solo vistazo sin depender del sistema ERP o de la tienda online. La regla principal es mantener una jerarquía lógica de izquierda a derecha: primero la categoría general, luego la marca o línea, después los atributos variables como color o talla, y finalmente un número secuencial con ceros a la izquierda.",
      "Evita usar caracteres especiales, tildes, espacios en blanco o letras ambiguas como la O y la I mayúsculas que se confunden con el 0 y el 1. Mantener una longitud uniforme de entre 8 y 16 caracteres facilita la lectura en etiquetas de código de barras, planillas de Excel y dispositivos móviles de picking en almacén."
    ],
    formulaOrLogic: "SKU = [CATEGORÍA]-[MARCA/LÍNEA]-[ATRIBUTO 1]-[ATRIBUTO 2]-[SECUENCIA]",
    practicalExamples: [
      {
        title: "Tienda de indumentaria y calzado",
        scenario: "Camiseta urbana de marca propia, color negro, talla M, primer ítem de la serie con 3 dígitos.",
        result: "CAM-URB-NEG-M-001 (17 caracteres, lectura inmediata en depósito y tienda online)."
      },
      {
        title: "Catálogo de electrónica y accesorios",
        scenario: "Cargador rápido USB-C de 20W, color blanco, lote inicial 0045 con separador guion bajo.",
        result: "CAR_USBC_20W_BLA_0045 (estructura uniforme compatible con Shopify, WooCommerce y Tiendanube)."
      }
    ]
  },
  faqs: [
    {
      question: "¿Cuál es la diferencia entre un código SKU y un código de barras EAN o UPC?",
      answer: "El SKU es un código interno que crea tu empresa para organizar su propio inventario y variantes. El EAN o UPC es un identificador comercial estándar global emitido por organismos como GS1 para vender en marketplaces o grandes superficies."
    },
    {
      question: "¿Cuántos caracteres debe tener un código SKU ideal?",
      answer: "Lo recomendable es que tenga entre 8 y 16 caracteres. Códigos más largos dificultan la lectura rápida en etiquetas físicas y pueden truncarse en algunos sistemas de gestión o planillas."
    },
    {
      question: "¿Puedo reutilizar un SKU si un producto se agota para siempre?",
      answer: "No es recomendable. Reutilizar códigos SKU antiguos altera los reportes históricos de ventas, devoluciones y rentabilidad en tu tienda online o sistema contable."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "¿Tu tienda online necesita una arquitectura orientada a convertir?",
    description: "Diseñamos y desarrollamos sitios web B2B y plataformas ecommerce rápidas, ordenadas y optimizadas para captar clientes en LATAM y España.",
    buttonText: "Solicitar asesoría web"
  }
};
