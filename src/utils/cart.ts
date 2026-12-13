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

  // Xmas Sale: flat ₹1,399 per jersey/retro, no bundle override needed
  const comboPairs = 0;
  const comboDiscount = 0;

  return {
    itemCount,
    subtotal,
    jerseyCount: jerseyUnitPrices.length,
    comboPairs,
    comboDiscount,
    total: subtotal,
  };
}

function getOrderTierTag(product: Product): string {
  if (product.tier === 'DUPES') return '[DUPES - ₹600] ';
  if (product.tier === 'NORMAL') {
    return product.category === 'retros'
      ? '[NORMAL RETRO - ₹1,000] '
      : '[NORMAL - ₹800] ';
  }
  if (product.tier === 'JACKETS' || product.category === 'jackets') {
    return '[JACKETS - ₹2,550] ';
  }
  if (product.tier === 'HOODIES' || product.category === 'hoodies') {
    return '[HOODIES - ₹2,550] ';
  }
  if (product.tier === 'BOOTS' || product.category === 'boots') {
    return product.bootGrade === 'trainer'
      ? '[BOOTS TRAINER - ₹4,000] '
      : '[BOOTS ELITE - ₹4,500] ';
  }
  if (product.category === 'f1') return '[AUTHENTIC F1 - ₹2,200] ';
  if (product.category === 'retros') return '[AUTHENTIC RETRO - ₹2,300] ';
  if (product.category === 'jerseys') {
    return product.price === 1700
      ? '[AUTHENTIC LONG SLEEVE - ₹1,700] '
      : '[AUTHENTIC - ₹1,399] ';
  }
  return '[AUTHENTIC] ';
}

export function formatOrderMessage(items: CartItem[], summary: BagSummary): string {
  const lines: string[] = [
    `JERSEYDROP — NEW ORDER REQUEST`,
    `--------------------------------`,
  ];

  items.forEach((item, index) => {
    const lineTotal = item.product.price * item.quantity;
    const tierTag = getOrderTierTag(item.product);
    lines.push(
      `${index + 1}. ${tierTag}${item.product.title} (${item.product.code})`,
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
  const tierTag = getOrderTierTag(product);
  const message = [
    `JERSEYDROP — DIRECT ITEM ORDER`,
    `--------------------------------`,
    `Item: ${tierTag}${product.title} (${product.code})`,
    `Size: ${size}`,
    `Price: ${formatINR(product.price)}`,
    ``,
    `Delivery: Faridabad & Delhi NCR / Standard Dispatch`,
    `Please confirm availability.`,
  ].join('\n');

  return buildWhatsAppOrderUrl(message, phoneNumber);
}
