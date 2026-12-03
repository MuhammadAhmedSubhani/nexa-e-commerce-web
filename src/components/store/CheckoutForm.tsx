"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { calculateCartTotals, formatPrice } from "@/lib/store-utils";

export function CheckoutForm({ initialName, initialEmail }: { initialName: string; initialEmail: string }) {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const totals = calculateCartTotals(items);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!items.length) { setError("Your bag is empty."); return; }
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
      shippingName: String(form.get("name") || ""),
      shippingEmail: String(form.get("email") || ""),
      shippingPhone: String(form.get("phone") || ""),
      shippingAddress: String(form.get("address") || ""),
      shippingCity: String(form.get("city") || ""),
      shippingPostalCode: String(form.get("postalCode") || ""),
    };
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not place your order.");
      clearCart();
      router.push(`/order-success/${result.orderId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <section className="form-section"><div className="section-heading"><span>01</span><div><h2>Contact details</h2><p>Where should we send your order updates?</p></div></div>
        <div className="form-grid"><label className="field field-full">Full name<input name="name" required minLength={2} maxLength={100} defaultValue={initialName} placeholder="Your full name" /></label><label className="field">Email address<input name="email" type="email" required defaultValue={initialEmail} placeholder="you@example.com" /></label><label className="field">Phone number<input name="phone" type="tel" required minLength={7} placeholder="03XX XXXXXXX" /></label></div>
      </section>
      <section className="form-section"><div className="section-heading"><span>02</span><div><h2>Delivery address</h2><p>We currently deliver within Pakistan.</p></div></div>
        <div className="form-grid"><label className="field field-full">Street address<input name="address" required minLength={8} placeholder="House, street, area" /></label><label className="field">City<input name="city" required placeholder="Lahore" /></label><label className="field">Postal code <small>Optional</small><input name="postalCode" placeholder="54000" /></label></div>
      </section>
      <section className="form-section"><div className="section-heading"><span>03</span><div><h2>Payment</h2><p>Simple and secure at your doorstep.</p></div></div><div className="payment-option"><span className="radio-dot" /><div><strong>Cash on delivery</strong><p>Pay in cash when your order arrives.</p></div><span className="payment-tag">Available</span></div></section>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="button button-dark button-wide checkout-submit" disabled={loading || !items.length}>{loading ? "Placing order…" : `Place order · ${formatPrice(totals.totalCents)}`}</button>
      <p className="secure-note">Your order is priced and validated securely on our server.</p>
    </form>
  );
}
