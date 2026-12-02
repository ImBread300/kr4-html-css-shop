const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price) {
  return rubles.format(price);
}

export function calculateDiscount(price, oldPrice) {
  const hasDiscount = Number.isFinite(oldPrice) && oldPrice > 0 && price < oldPrice;
  return hasDiscount ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
}

export function getProductStatus(product) {
  const modifiers = product.modifiers.split(/\s+/);
  if (modifiers.includes('product-card--markdown-medium')) return 'markdown-medium';
  if (product.oldPrice > product.price) return 'sale';
  if (modifiers.includes('product-card--new')) return 'new';
  if (modifiers.includes('product-card--featured')) return 'featured';
  return 'regular';
}

export function formatShortDescription(product, category) {
  return `${product.name} · ${category} · ${formatPrice(product.price)}. ${product.description}`;
}
