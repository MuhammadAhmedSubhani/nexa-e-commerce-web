"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/store-utils";
import { getNextOrderStatuses } from "@/lib/order-utils";

export type AdminOrderView = {
  id: string;
  orderNumber: string;
  status: string;
  totalCents: number;
  createdAt: string | Date;
  shippingName: string;
  shippingCity: string;
  user: { name: string; email: string };
  items: { id: string; productName: string; quantity: number }[];
};

export function OrderManager({ initialOrders }: { initialOrders: AdminOrderView[] }) {
  const [orders, setOrders] = useState<AdminOrderView[]>(initialOrders);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function updateStatus(order: AdminOrderView) {
    const status = drafts[order.id] || order.status;
    if (status === order.status) return;
    if (status === "CANCELLED" && !window.confirm("Cancel this order? Stock will be returned to inventory.")) return;
    setBusyId(order.id);
    setMessage("");
    try {
      const response = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update order.");
      setOrders((current) => current.map((item) => item.id === order.id ? { ...item, status: result.order.status } : item));
      setDrafts((current) => ({ ...current, [order.id]: result.order.status }));
      setMessage(`${order.orderNumber} updated to ${result.order.status}.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update order.");
    } finally {
      setBusyId(null);
    }
  }

  return <div className="panel order-admin-panel">
    <div className="panel-heading"><div><span className="eyebrow">FULFILMENT</span><h2>Customer orders <span className="count-pill">{orders.length}</span></h2></div></div>
    {message && <p className="admin-message" role="status">{message}</p>}
    {!orders.length ? <div className="empty-state"><h3>No orders received yet</h3><p>New customer orders will appear here.</p></div> : <div className="orders-admin-list">
      {orders.map((order) => {
        const createdAt = typeof order.createdAt === "string" ? new Date(order.createdAt) : order.createdAt;
        return <article className="admin-order-row" key={order.id}>
        <div className="admin-order-main">
          <div><strong>{order.orderNumber}</strong><span>{createdAt.toLocaleString("en-PK")}</span></div>
          <div><strong>{order.shippingName}</strong><span>{order.user.email} · {order.shippingCity}</span></div>
          <div><strong>{formatPrice(order.totalCents)}</strong><span>{order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s) · Cash on delivery</span></div>
        </div>
        <div className="admin-order-controls">
          <select aria-label={`Status for ${order.orderNumber}`} value={drafts[order.id] || order.status} disabled={order.status === "CANCELLED"} onChange={(event) => setDrafts((current) => ({ ...current, [order.id]: event.target.value }))}>
            {[order.status, ...getNextOrderStatuses(order.status)].map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          <button className="button button-dark" disabled={busyId === order.id || order.status === "CANCELLED" || (drafts[order.id] || order.status) === order.status} onClick={() => updateStatus(order)}>{busyId === order.id ? "Saving…" : "Update"}</button>
        </div>
        <div className="admin-order-items">{order.items.map((item) => <span key={item.id}>{item.productName} × {item.quantity}</span>)}</div>
      </article>;
      })}
    </div>}
  </div>;
}
