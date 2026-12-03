import type { CartItem } from "@/types";

export const SHIPPING_FEE_CENTS = 25000;
export const FREE_SHIPPING_THRESHOLD_CENTS = 1000000;

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function calculateCartTotals(items: Pick<CartItem, "priceCents" | "quantity">[]) {
  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const shippingCents = subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS
    ? 0
    : SHIPPING_FEE_CENTS;
  return { subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents };
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function clampQuantity(quantity: number, stock: number): number {
  if (!Number.isFinite(quantity) || stock <= 0) return 0;
  return Math.min(Math.max(Math.floor(quantity), 1), stock);
}
