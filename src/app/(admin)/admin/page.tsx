import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  let products = 0, orders = 0, customers = 0;
  try { [products, orders, customers] = await Promise.all([prisma.product.count(), prisma.order.count(), prisma.user.count({ where: { role: "CUSTOMER" } })]); } catch { /* Setup instructions are shown below if DB is missing. */ }
  return <><div className="admin-stats"><div className="admin-stat"><span>Catalog products</span><strong>{products}</strong></div><div className="admin-stat"><span>Orders received</span><strong>{orders}</strong></div><div className="admin-stat"><span>Customer accounts</span><strong>{customers}</strong></div></div><div className="panel"><span className="eyebrow">STORE MANAGEMENT</span><h2 style={{fontFamily:"Manrope",fontSize:23,margin:"9px 0"}}>Your store, at a glance.</h2><p style={{fontSize:12,color:"#77817b",lineHeight:1.7,maxWidth:560}}>Manage the product catalog, update stock and keep your storefront current. The overview counts are read from your local database.</p><div className="admin-dashboard-actions"><Link href="/admin/products" className="button button-dark">Manage products ↗</Link><Link href="/admin/orders" className="button button-light">Manage orders ↗</Link></div></div></>;
}
