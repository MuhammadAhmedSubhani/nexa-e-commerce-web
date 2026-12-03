"use client";

import Image from "next/image";
import { useCart } from "@/components/providers/CartProvider";
import { calculateCartTotals, formatPrice } from "@/lib/store-utils";

export function CheckoutSummary() {
  const { items } = useCart();
  const totals = calculateCartTotals(items);
  return <aside className="order-summary"><h2>Your order</h2>{items.map((item)=><div className="mini-order-item" key={item.productId}><div className="mini-order-thumb"><Image src={item.image} alt={item.name} fill unoptimized sizes="52px"/></div><div><strong>{item.name}</strong><span>Qty {item.quantity}</span></div><b>{formatPrice(item.priceCents*item.quantity)}</b></div>)}<div className="detail-divider"/><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(totals.subtotalCents)}</strong></div><div className="summary-row"><span>Shipping</span><strong>{totals.shippingCents ? formatPrice(totals.shippingCents) : "Free"}</strong></div><div className="summary-row summary-total"><span>Total</span><strong>{formatPrice(totals.totalCents)}</strong></div></aside>;
}
