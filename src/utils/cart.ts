import { STORE_CONFIG, formatINR, type Product } from '../data/catalog';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface BagSummary {
  itemCount: number;
  subtotal: number;
  jerseyCount: number;
  comboPairs: number;
  comboDiscount: number;
  total: number;
}

export function calculateBagSummary(items: CartItem[]): BagSummary {
  let itemCount = 0;
  let subtotal = 0;
  const jerseyUnitPrices: number[] = [];

  for (const item of items) {
    itemCount += item.quantity;
    subtotal += item.product.price * item.quantity;
    if (item.product.category === STORE_CONFIG.combo.category) {
      for (let i = 0; i < item.quantity; i += 1) {
        jerseyUnitPrices.push(item.product.price);
      }
    }
  }

  // Pair highest-priced jerseys together first for maximum customer savings
  jerseyUnitPrices.sort((a, b) => b - a);

  const comboPairs = Math.floor(jerseyUnitPrices.length / 2);
  let comboDiscount = 0;

  for (let i = 0; i < comboPairs; i += 1) {
    const pairSum = jerseyUnitPrices[i * 2] + jerseyUnitPrices[i * 2 + 1];
    if (pairSum > STORE_CONFIG.combo.pairPrice) {
      comboDiscount += pairSum - STORE_CONFIG.combo.pairPrice;
    }
  }

  return {
    itemCount,
    subtotal,
    jerseyCount: jerseyUnitPrices.length,
    comboPairs,
    comboDiscount,
    total: Math.max(0, subtotal - comboDiscount),
  };
}

export function formatOrderMessage(items: CartItem[], summary: BagSummary): string {
  const lines: string[] = [
    `JERSEYDROP — NEW ORDER REQUEST`,
    `--------------------------------`,
  ];

  items.forEach((item, index) => {
    const lineTotal = item.product.price * item.quantity;
    lines.push(
      `${index + 1}. ${item.product.title} (${item.product.code})`,
      `   Size: ${item.size} | Qty: ${item.quantity} | ${formatINR(lineTotal)}`
    );
  });

  lines.push(`--------------------------------`);
  lines.push(`Subtotal: ${formatINR(summary.subtotal)}`);

  if (summary.comboDiscount > 0) {
    lines.push(
      `Combo Applied (${summary.comboPairs}x Buy 2 Jerseys @ ₹4,699): -${formatINR(summary.comboDiscount)}`
    );
  }

  lines.push(`TOTAL: ${formatINR(summary.total)}`);
  lines.push(``);
  lines.push(`Delivery: Delhi NCR / Standard Dispatch`);
  lines.push(`Please confirm availability & share payment/dispatch details.`);

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  message: string,
  phoneNumber: string = STORE_CONFIG.whatsappNumber
): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  size: string,
  phoneNumber: string = STORE_CONFIG.whatsappNumber
): string {
  const message = [
    `JERSEYDROP — DIRECT ITEM ORDER`,
    `--------------------------------`,
    `Item: ${product.title} (${product.code})`,
    `Size: ${size}`,
    `Price: ${formatINR(product.price)}`,
    ``,
    `Delivery: Delhi NCR / Standard Dispatch`,
    `Please confirm availability.`,
  ].join('\n');

  return buildWhatsAppOrderUrl(message, phoneNumber);
}
