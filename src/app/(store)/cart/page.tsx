"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { calculateCartTotals, formatPrice, FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/store-utils";

export default function CartPage() {
  const { items, setQuantity, removeItem } = useCart();
  const totals = calculateCartTotals(items);
  const progress = Math.min(100, (totals.subtotalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100);
  return <div className="container">
    <div className="page-top"><span className="eyebrow">YOUR SELECTION</span><h1>Shopping bag</h1><p>{items.length ? "A few good things, ready when you are." : "Your bag is waiting for something good."}</p></div>
    {!items.length ? <div className="empty-state"><div className="empty-icon"><ShoppingBag size={27}/></div><h3>Your bag is empty</h3><p>Explore the collection and find something worth keeping.</p><Link href="/shop" className="button button-dark">Explore the shop</Link></div> : <div className="cart-layout"><div className="cart-list">{items.map((item)=><div className="cart-row" key={item.productId}><div className="cart-thumb"><Image src={item.image} alt={item.name} fill unoptimized sizes="110px"/></div><div className="cart-info"><h3><Link href={`/product/${item.slug}`}>{item.name}</Link></h3><p>{formatPrice(item.priceCents)} each</p><div className="quantity-control"><button onClick={()=>setQuantity(item.productId,item.quantity-1)} aria-label="Decrease quantity"><Minus size={12}/></button><span>{item.quantity}</span><button onClick={()=>setQuantity(item.productId,item.quantity+1)} aria-label="Increase quantity" disabled={item.quantity >= item.stock}><Plus size={12}/></button></div><button className="remove-link" onClick={()=>removeItem(item.productId)}><Trash2 size={11} style={{display:"inline",verticalAlign:"middle",marginRight:4}}/>Remove</button></div><strong className="cart-line-price">{formatPrice(item.priceCents*item.quantity)}</strong></div>)}</div><aside className="summary-card"><h2>Order summary</h2><div className="shipping-hint">{totals.subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? "You unlocked free shipping." : `Add ${formatPrice(FREE_SHIPPING_THRESHOLD_CENTS-totals.subtotalCents)} for free shipping.`}</div><div className="shipping-progress"><span style={{width:`${progress}%`}}/></div><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(totals.subtotalCents)}</strong></div><div className="summary-row"><span>Shipping</span><strong>{totals.shippingCents ? formatPrice(totals.shippingCents) : "Free"}</strong></div><div className="summary-row summary-total"><span>Total</span><strong>{formatPrice(totals.totalCents)}</strong></div><Link href="/checkout" className="button button-dark button-wide">Continue to checkout</Link><p className="summary-note">Taxes and delivery details are confirmed at checkout.</p></aside></div>}
  </div>;
}
