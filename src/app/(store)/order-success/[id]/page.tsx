import Link from "next/link";
import { Check, PackageCheck } from "lucide-react";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/features/auth/session";
import { getOrderForUser } from "@/features/orders/queries";
import { formatPrice } from "@/lib/store-utils";

export default async function OrderSuccessPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) redirect("/login");
  const { id } = await params;
  let order = null;
  try { order = await getOrderForUser(id, session.id); } catch { notFound(); }
  if (!order) notFound();
  return <div className="container"><div className="order-success"><div className="success-mark"><Check size={30}/></div><span className="eyebrow">ORDER CONFIRMED</span><h1>Thank you, {session.name.split(" ")[0]}.</h1><p>Your order has been received. We’ll prepare it with care and keep you updated at <strong>{order.shippingEmail}</strong>.</p><div className="order-number">Order reference: <strong>{order.orderNumber}</strong></div><div className="account-card" style={{textAlign:"left"}}><h2><PackageCheck size={18} style={{display:"inline",verticalAlign:"middle",marginRight:8}}/>Order details</h2>{order.items.map((item)=><div className="summary-row" key={item.id}><span>{item.productName} × {item.quantity}</span><strong>{formatPrice(item.unitPriceCents*item.quantity)}</strong></div>)}<div className="summary-row summary-total"><span>Total · Cash on delivery</span><strong>{formatPrice(order.totalCents)}</strong></div><p style={{fontSize:11,color:"#7d8980",lineHeight:1.7}}>Delivering to {order.shippingAddress}, {order.shippingCity}.</p></div><Link href="/shop" className="button button-dark">Continue shopping</Link></div></div>;
}
