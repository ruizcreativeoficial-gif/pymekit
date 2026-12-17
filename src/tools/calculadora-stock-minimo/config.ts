import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-stock-minimo",
  title: "Calculadora de Stock Mínimo y Punto de Pedido para E-commerce",
  shortTitle: "Stock Mínimo",
  seoTitle: "Calculadora de Stock Mínimo y Punto de Pedido | PymeKit",
  seoDescription: "Calcula de forma exacta el stock mínimo y punto de pedido para tu tienda online. Evita quiebres de inventario y optimiza el capital de trabajo de tu pyme.",
  summary: "Herramienta profesional para calcular el stock de seguridad y el punto de reorden en tu e-commerce o negocio, considerando el tiempo de entrega del proveedor y las ventas diarias.",
  category: "ecommerce",
  tags: ["stock", "inventario", "logistica", "ecommerce", "operaciones", "pymes"],
  createdAt: "2026-12-17",
  targetAudience: "Dueños de tiendas online, gerentes de operaciones y jefes de inventario en LATAM y España.",
  editorial: {
    heading: "Optimiza tu inventario y evita quiebres de stock con la fórmula correcta",
    paragraphs: [
      "Mantener el inventario exacto es vital para la rentabilidad de cualquier tienda online o negocio B2B. Un stock excesivo inmoviliza valioso capital de trabajo en productos que ocupan espacio, mientras que un stock insuficiente provoca retrasos, clientes insatisfechos y pérdida de ventas frente a la competencia.",
      "Nuestra calculadora determina automáticamente tu punto de pedido ideal integrando la demanda diaria esperada, el tiempo de entrega de tus proveedores en días y un porcentaje de stock de seguridad para absorber fluctuaciones inesperadas en la demanda o retrasos logísticos."
    ],
    formulaOrLogic: "Punto de Pedido = (Demanda Diaria x Plazo de Entrega en Días) + Stock de Seguridad",
    practicalExamples: [
      {
        title: "Tienda de Moda Online",
        scenario: "Vendes 20 camisas al día, tu proveedor tarda 5 días en entregar y mantienes un stock de seguridad de 30 unidades.",
        result: "Punto de pedido: 130 unidades. Debes reordenar cuando el inventario baje a 130."
      },
      {
        title: "Distribuidora de Electrónica",
        scenario: "Vendes 50 audífonos diarios, el proveedor tarda 10 días y requieres 100 unidades de seguridad.",
        result: "Punto de pedido: 600 unidades. Al llegar a este nivel se genera la orden de compra."
      }
    ]
  },
  faqs: [
    {
      question: "¿Qué es exactamente el punto de pedido?",
      answer: "Es el nivel exacto de inventario que te indica el momento preciso en el que debes realizar una nueva compra a tu proveedor para evitar quedarte sin stock antes de que llegue el pedido."
    },
    {
      question: "¿Cómo se calcula el stock de seguridad?",
      answer: "El stock de seguridad es un colchón adicional que protege a tu negocio ante retrasos imprevistos de proveedores o aumentos repentinos en las ventas diarias."
    },
    {
      question: "¿Cada cuánto tiempo debo recalcular el stock mínimo?",
      answer: "Se recomienda revisarlo mensualmente o trimestralmente, ajustándolo según la estacionalidad de tus ventas y los cambios en los tiempos de entrega de la cadena de suministro."
    }
  ],
  cta: {
    preset: "ruiz-creative",
    title: "Impulsa tu e-commerce con un diseño y desarrollo web B2B de alta conversión",
    description: "Transforma tu tienda online en una máquina de ventas eficiente con nuestra asesoría experta en desarrollo web y optimización de conversiones.",
    buttonText: "Solicitar consultoría"
  }
};
