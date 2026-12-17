import type { ToolConfigInput } from "@/data/tools-registry";

export const toolConfig: ToolConfigInput = {
  slug: "calculadora-descuento-precio-final",
  title: "Calculadora de Descuentos y Precio Final",
  shortTitle: "Descuentos y Precio",
  seoTitle: "Calculadora de Descuentos y Precio Final Gratis | PymeKit",
  seoDescription: "Calcula el precio final con descuento, el ahorro exacto y descuentos acumulados para tiendas online, pymes y comercios en LATAM y España.",
  summary: "Determina al instante el precio final tras aplicar uno o dos descuentos sucesivos, el ahorro neto y el impacto opcional de impuestos o IVA.",
  category: "finanzas",
  tags: ["descuentos", "precio final", "ahorro", "retail", "ecommerce", "pymes", "finanzas"],
  createdAt: "2026-12-17",
  targetAudience: "Tiendas online, comercios minoristas, pymes y emprendedores",
  editorial: {
    heading: "Como calcular descuentos sin perder margen de ganancia",
    paragraphs: [
      "Aplicar descuentos es una de las tacticas comerciales mas frecuentes para liquidar inventario, incentivar la primera compra o cerrar ventas por volumen. Sin embargo, cuando se combinan promociones sucesivas (por ejemplo, 20% de rebaja de temporada mas 10% adicional por pago al contado), muchas pymes cometen el error de sumar los porcentajes de forma directa (30%) en lugar de aplicarlos en cascada, lo que altera el precio final y reduce el margen esperado.",
      "Esta calculadora resuelve tanto el descuento simple como el descuento compuesto en dos pasos, mostrando exactamente cuanto dinero ahorra el cliente y cual es el porcentaje de descuento efectivo real. Ademas, te permite sumar el impuesto aplicable (como IVA o IGV) sobre el subtotal rebajado para obtener el monto total a cobrar en factura o carrito de compras."
    ],
    formulaOrLogic: "Subtotal = Precio Original * (1 - d1/100) * (1 - d2/100) | Precio Final = Subtotal * (1 + IVA/100)",
    practicalExamples: [
      {
        title: "Liquidacion de temporada en tienda de ropa",
        scenario: "Una prenda cuesta $80.000, tiene un 25% de descuento base y un 10% adicional por pago en efectivo (sin IVA adicional porque ya esta incluido).",
        result: "Primer descuento: $60.000. Segundo descuento: $54.000. Ahorro total de $26.000 (descuento efectivo real del 32,5%, no 35%)."
      },
      {
        title: "Venta B2B con descuento por volumen mas IVA",
        scenario: "Un lote de insumos vale $1.000 netos, se aplica un 15% de descuento comercial y luego se suma 21% de IVA sobre la base imponible rebajada.",
        result: "Subtotal con descuento: $850,00. IVA (21%): $178,50. Total final a facturar: $1.028,50."
      }
    ]
  },
  faqs: [
    {
      question: "¿Por que dos descuentos sucesivos no se suman directamente?",
      answer: "Porque el segundo descuento se aplica sobre el precio ya rebajado y no sobre el precio original. Por ejemplo, un 20% mas un 10% adicional equivale a un 28% de descuento efectivo real, no a un 30%."
    },
    {
      question: "¿El impuesto (IVA) se calcula antes o despues del descuento?",
      answer: "En la mayoria de los regimenes fiscales de LATAM y España, el IVA se calcula sobre la base imponible neta, es decir, despues de haber restado los descuentos comerciales en la factura."
    },
    {
      question: "¿Que pasa si solo quiero calcular un descuento simple?",
      answer: "Simplemente deja el campo de segundo descuento adicional en 0%. La herramienta calculara unicamente el primer porcentaje y te mostrara el ahorro exacto y el precio final."
    },
    {
      question: "¿Sirve para cualquier moneda de Latinoamerica o España?",
      answer: "Si. La calculadora trabaja con valores numericos neutrales y formato decimal estandar, por lo que funciona igual para pesos, soles, dolares o euros."
    }
  ],
  cta: {
    preset: "jason",
    title: "¿Vendes a plazo o en cuotas y te cuesta cobrar a tiempo?",
    description: "JASON es tu agente de cobranzas por WhatsApp: envia recordatorios de vencimiento, persigue cuotas atrasadas y registra pagos automaticamente para que tu flujo de caja no se detenga.",
    buttonText: "Conocer a JASON"
  }
};
