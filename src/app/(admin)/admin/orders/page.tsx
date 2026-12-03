import { prisma } from "@/lib/prisma";
import { OrderManager, type AdminOrderView } from "@/components/admin/OrderManager";

export default async function AdminOrdersPage() {
  let orders: AdminOrderView[] = [];
  try {
    orders = await prisma.order.findMany({
      include: { user: { select: { name: true, email: true } }, items: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // The admin dashboard remains renderable while the local database is being initialized.
  }
  return <OrderManager initialOrders={orders} />;
}
