import test from "node:test";
import assert from "node:assert/strict";
import { calculateCartTotals, clampQuantity, formatPrice, FREE_SHIPPING_THRESHOLD_CENTS, SHIPPING_FEE_CENTS, slugify } from "../src/lib/store-utils.ts";
import { canTransitionOrderStatus, getNextOrderStatuses } from "../src/lib/order-utils.ts";

 test("calculates subtotal, standard shipping and total", () => {
  const result = calculateCartTotals([{ priceCents: 250000, quantity: 2 }, { priceCents: 100000, quantity: 1 }]);
  assert.deepEqual(result, { subtotalCents: 600000, shippingCents: SHIPPING_FEE_CENTS, totalCents: 625000 });
});

test("removes shipping fee at the free-shipping threshold", () => {
  const result = calculateCartTotals([{ priceCents: FREE_SHIPPING_THRESHOLD_CENTS, quantity: 1 }]);
  assert.equal(result.shippingCents, 0);
  assert.equal(result.totalCents, FREE_SHIPPING_THRESHOLD_CENTS);
});

test("empty cart has a zero total and no shipping charge", () => {
  assert.deepEqual(calculateCartTotals([]), { subtotalCents: 0, shippingCents: 0, totalCents: 0 });
});

test("slugify creates a URL-safe slug", () => {
  assert.equal(slugify("  Minimal Ceramic Set! "), "minimal-ceramic-set");
  assert.equal(slugify("Café & Home"), "cafe-home");
});

test("quantity is clamped to valid stock boundaries", () => {
  assert.equal(clampQuantity(0, 5), 1);
  assert.equal(clampQuantity(99, 5), 5);
  assert.equal(clampQuantity(3.8, 5), 3);
  assert.equal(clampQuantity(3, 0), 0);
});

test("PKR formatter returns a Pakistani rupee amount", () => {
  assert.match(formatPrice(1234500), /Rs/);
});

test("order status transitions follow the fulfilment workflow", () => {
  assert.equal(canTransitionOrderStatus("PROCESSING", "PACKED"), true);
  assert.equal(canTransitionOrderStatus("PACKED", "SHIPPED"), true);
  assert.equal(canTransitionOrderStatus("SHIPPED", "DELIVERED"), true);
  assert.equal(canTransitionOrderStatus("DELIVERED", "CANCELLED"), false);
  assert.equal(canTransitionOrderStatus("CANCELLED", "PROCESSING"), false);
  assert.deepEqual(getNextOrderStatuses("DELIVERED"), []);
});
