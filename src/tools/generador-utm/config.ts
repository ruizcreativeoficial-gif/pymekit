import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-utm",
  title: "Generador de códigos UTM para campañas",
  shortTitle: "Generador UTM",
  seoTitle: "Generador de códigos UTM para campañas | PymeKit",
  seoDescription: "Crea enlaces con parámetros UTM limpios y estandarizados para medir tus campañas en Google Analytics 4, Meta Ads y email marketing.",
  summary: "Construye URLs etiquetadas con utm_source, utm_medium y utm_campaign en segundos para atribuir correctamente tus ventas y leads.",
  category: "marketing",
  tags: ["utm", "google-analytics", "marketing-digital", "atribucion", "meta-ads", "campanas"],
  createdAt: "2026-12-15",
  targetAudience: "Equipos de marketing, agencias y pymes en LATAM y España",
  editorial: {
    heading: "Cómo estandarizar tus enlaces UTM para no ensuciar tus reportes",
    paragraphs: [
      "En Google Analytics 4, una diferencia mínima entre mayúsculas y minúsculas (por ejemplo, Facebook vs facebook) divide el tráfico de una misma campaña en dos filas distintas. Usar una convención estricta en minúsculas y con guiones bajos evita fragmentar tus datos de atribución.",
      "Además de los tres parámetros obligatorios (utm_source, utm_medium y utm_campaign), añadir utm_content permite comparar creatividades o ubicaciones de anuncios, mientras que utm_term resulta clave para identificar palabras clave o audiencias específicas."
    ],
    formulaOrLogic: "URL final = URL base + ?utm_source=[origen]&utm_medium=[medio]&utm_campaign=[campaña] (+ parámetros opcionales codificados)",
    practicalExamples: [
      {
        title: "Campaña de Meta Ads para e-commerce",
        scenario: "Anuncio de video en Instagram Stories redirigiendo a una colección con 20% de descuento.",
        result: "https://tienda.com/ofertas?utm_source=instagram&utm_medium=cpc&utm_campaign=rebajas_invierno&utm_content=video_stories"
      },
      {
        title: "Newsletter semanal B2B",
        scenario: "Enlace en el botón principal del boletín enviado a suscriptores en España y México.",
        result: "https://empresa.com/demo?utm_source=newsletter&utm_medium=email&utm_campaign=boletin_semanal&utm_content=cta_principal"
      }
    ]
  },
  faqs: [
    {
      question: "¿Debo usar códigos UTM en los enlaces internos de mi sitio web?",
      answer: "No. Usar parámetros UTM en enlaces internos sobrescribe la fuente original de la visita en Google Analytics y rompe la atribución real de tus campañas."
    },
    {
      question: "¿Cuál es la diferencia entre utm_source y utm_medium?",
      answer: "utm_source indica dónde está el usuario (google, meta, newsletter) y utm_medium indica el tipo de tráfico o canal (cpc, email, social, referral)."
    },
    {
      question: "¿Por qué conviene convertir todo a minúsculas automáticamente?",
      answer: "Las herramientas de analítica distinguen entre mayúsculas y minúsculas. Normalizar a minúsculas y reemplazar espacios por guiones bajos mantiene tus informes limpios."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "¿Tus campañas traen tráfico pero tu web no convierte?",
    description: "Diseñamos y desarrollamos sitios web B2B y landing pages optimizadas para transformar cada clic de tus campañas en leads y ventas reales.",
    buttonText: "Mejorar mi web B2B"
  }
};
