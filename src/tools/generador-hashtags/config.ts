import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "generador-hashtags",
  title: "Generador de Hashtags para Redes Sociales",
  shortTitle: "Generador de Hashtags",
  seoTitle: "Generador de Hashtags para Redes Sociales Gratis | PymeKit",
  seoDescription: "Genera combinaciones de hashtags para Instagram, TikTok y LinkedIn en segundos. Filtra por nicho, plataforma y nivel de competencia sin registro.",
  summary: "Crea grupos equilibrados de hashtags de alto alcance, nicho medio y cola larga listos para copiar en Instagram, TikTok, LinkedIn y YouTube Shorts.",
  category: "marketing",
  tags: [
    "hashtags",
    "redes sociales",
    "instagram",
    "tiktok",
    "linkedin",
    "marketing digital",
    "alcance organico"
  ],
  createdAt: "2026-12-15",
  targetAudience: "Community managers, emprendedores, tiendas online y creadores B2B en LATAM y España",
  editorial: {
    heading: "Como estructurar hashtags efectivos por plataforma",
    paragraphs: [
      "Usar solo hashtags masivos como #marketing o #emprendimiento diluye tu publicacion en segundos porque compites contra millones de cuentas. La estrategia recomendada combina etiquetas de nicho especifico, terminos de intencion local y un porcentaje acotado de etiquetas amplias para equilibrar descubrimiento y posicionamiento.",
      "Cada red social procesa los hashtags de forma distinta: Instagram prioriza entre 5 y 12 etiquetas relevantes en el pie de foto, TikTok responde mejor a 4 o 6 terminos ligados al guion del video y LinkedIn recomienda entre 3 y 5 etiquetas profesionales para no activar filtros de spam." 
    ],
    formulaOrLogic: "Mezcla sugerida = 20% alcance amplio + 50% nicho medio + 30% cola larga o local",
    practicalExamples: [
      {
        title: "Tienda de ropa femenina en Ciudad de Mexico",
        scenario: "Publicacion de nueva coleccion en Instagram con objetivo de ventas locales y descubrimiento.",
        result: "9 hashtags: #ModaCDMX #RopaFemeninaMexico #TiendaOnlineMX #Tendencias2026 #LookDelDia #OutfitsUrbanos #EstiloLatino #EmprendimientoMexicano #CompraLocal"
      },
      {
        title: "Consultora B2B en Madrid",
        scenario: "Carrusel educativo en LinkedIn sobre automatizacion de procesos para pymes.",
        result: "4 hashtags: #TransformacionDigital #PymesEspana #GestionEmpresarial #ConsultoriaB2B"
      }
    ]
  },
  faqs: [
    {
      question: "¿Cuantos hashtags conviene usar en cada red social?",
      answer: "En Instagram funciona bien un rango de 5 a 12 hashtags bien segmentados; en TikTok entre 4 y 6; en LinkedIn entre 3 y 5; y en X o Threads entre 1 y 3 para mantener la lectura limpia."
    },
    {
      question: "¿Es mejor poner los hashtags en la descripcion o en el primer comentario?",
      answer: "En Instagram el algoritmo indexa ambos lugares de forma similar, aunque colocarlos al final de la descripcion facilita la lectura inmediata en busquedas por palabra clave."
    },
    {
      question: "¿Sirve repetir siempre el mismo bloque de hashtags?",
      answer: "No es recomendable. Repetir exactamente el mismo bloque en cada publicacion reduce el alcance y puede interpretarse como comportamiento automatizado. Conviene rotar variaciones segun el tema."
    },
    {
      question: "¿Debo incluir hashtags con tildes o sin tildes?",
      answer: "En redes como Instagram y TikTok las busquedas suelen agrupar variantes, pero en terminos de marca o ubicacion es mas seguro usar la forma sin tilde porque es la que mas escriben los usuarios."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "¿Tu web convierte el trafico que atraes desde redes?",
    description: "En Ruiz Creative diseñamos y desarrollamos sitios web B2B orientados a conversion para que tus visitas desde redes sociales se transformen en reuniones y clientes.",
    buttonText: "Ver solucion web"
  }
};
