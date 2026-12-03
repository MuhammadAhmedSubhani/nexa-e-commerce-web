import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/features/auth/session";
import { prisma } from "@/lib/prisma";
import { canTransitionOrderStatus } from "@/lib/order-utils";

const statusSchema = z.object({ status: z.enum(["PROCESSING", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"]) });
type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const session = await getSession();
  if (session?.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await context.params;
  const parsed = statusSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Choose a valid order status." }, { status: 400 });

  try {
    const order = await prisma.$transaction(async (tx) => {
      const current = await tx.order.findUnique({ where: { id }, include: { items: true } });
      if (!current) throw new Error("NOT_FOUND");
      if (!canTransitionOrderStatus(current.status, parsed.data.status)) throw new Error("INVALID_TRANSITION");
      if (parsed.data.status === "CANCELLED") {
        for (const item of current.items) {
          if (item.productId) await tx.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } });
        }
      }
      return tx.order.update({ where: { id }, data: { status: parsed.data.status } });
    });
    return NextResponse.json({ order: { id: order.id, orderNumber: order.orderNumber, status: order.status } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "NOT_FOUND") return NextResponse.json({ error: "Order not found." }, { status: 404 });
    if (message === "INVALID_TRANSITION") return NextResponse.json({ error: "That order status change is not allowed." }, { status: 409 });
    console.error("Order update failed", error);
    return NextResponse.json({ error: "Could not update this order." }, { status: 500 });
  }
}
