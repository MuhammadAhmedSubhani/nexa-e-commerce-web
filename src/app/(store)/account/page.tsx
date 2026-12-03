import Link from "next/link";
import { redirect } from "next/navigation";
import { Package, ShieldCheck } from "lucide-react";
import { getSession } from "@/features/auth/session";
import { listOrdersForUser } from "@/features/orders/queries";
import { formatPrice } from "@/lib/store-utils";
import { SignOutButton } from "@/components/auth/SignOutButton";

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  let orders: Awaited<ReturnType<typeof listOrdersForUser>> = [];
  try { orders = await listOrdersForUser(session.id); } catch { /* Database may not be initialized yet. */ }
  return <div className="container"><div className="page-top account-header"><div><span className="eyebrow">YOUR NEXA ACCOUNT</span><h1>Hello, {session.name.split(" ")[0]}.</h1><p>Manage your account and keep an eye on your orders.</p></div><div className="account-actions">{session.role === "ADMIN" && <Link className="button button-light" href="/admin"><ShieldCheck size={15}/> Admin</Link>}<SignOutButton/></div></div><div className="account-card"><h2><Package size={18} style={{display:"inline",verticalAlign:"middle",marginRight:8}}/>Recent orders</h2>{orders.length ? <table className="orders-table"><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((order)=><tr key={order.id}><td><Link href={`/order-success/${order.id}`}><strong>{order.orderNumber}</strong></Link></td><td>{order.createdAt.toLocaleDateString("en-PK")}</td><td>{order.items.reduce((sum,item)=>sum+item.quantity,0)}</td><td>{formatPrice(order.totalCents)}</td><td><span className="status-pill">{order.status}</span></td></tr>)}</tbody></table> : <div className="empty-state"><h3>No orders yet</h3><p>Your completed orders will show up here.</p><Link href="/shop" className="text-link">Start shopping ↗</Link></div>}</div></div>;
}
