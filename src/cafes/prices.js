export function formatPrice(price, currency) {
  const variants = Array.isArray(price) ? price : [price]
  return variants.map((amount) => currency + amount).join(' / ')
}
