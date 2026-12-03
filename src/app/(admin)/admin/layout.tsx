import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/features/auth/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") redirect("/login?next=/admin");
  return <div className="admin-body"><div className="container"><div className="admin-top"><div><span className="eyebrow">NEXA COMMERCE · CONTROL CENTER</span><h1>Store admin</h1><p>Signed in as {session.email}</p></div><Link href="/" className="text-link">← Back to storefront</Link></div><nav className="admin-nav"><Link href="/admin">Overview</Link><Link href="/admin/products">Products</Link><Link href="/admin/orders">Orders</Link></nav>{children}</div></div>;
}
