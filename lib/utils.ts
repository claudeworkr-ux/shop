export function formatPrice(price: number): string {
  return price.toLocaleString("uk-UA") + " ₴";
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
