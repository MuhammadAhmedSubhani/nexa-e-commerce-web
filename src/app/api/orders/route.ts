import { NextResponse } from "next/server";
import { getSession } from "@/features/auth/session";
import { prisma } from "@/lib/prisma";
import { orderSchema } from "@/lib/validation";
import { calculateCartTotals } from "@/lib/store-utils";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Please sign in before placing an order." }, { status: 401 });

  const parsed = orderSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Please complete all delivery details correctly." }, { status: 400 });

  const quantities = new Map<string, number>();
  for (const item of parsed.data.items) quantities.set(item.productId, (quantities.get(item.productId) || 0) + item.quantity);
  const ids = [...quantities.keys()];

  try {
    const products = await prisma.product.findMany({ where: { id: { in: ids }, isActive: true } });
    if (products.length !== ids.length) return NextResponse.json({ error: "One or more products are no longer available. Refresh your bag." }, { status: 409 });

    const lines = products.map((product) => ({ product, quantity: quantities.get(product.id) || 0 }));
    const unavailable = lines.find(({ product, quantity }) => quantity < 1 || product.stock < quantity);
    if (unavailable) return NextResponse.json({ error: `${unavailable.product.name} does not have enough stock. Please update your bag.` }, { status: 409 });

    const subtotalCents = lines.reduce((sum, line) => sum + line.product.priceCents * line.quantity, 0);
    const totals = calculateCartTotals(lines.map(({ product, quantity }) => ({ priceCents: product.priceCents, quantity })));
    const orderNumber = `NX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    const order = await prisma.$transaction(async (tx) => {
      for (const line of lines) {
        const changed = await tx.product.updateMany({
          where: { id: line.product.id, isActive: true, stock: { gte: line.quantity } },
          data: { stock: { decrement: line.quantity } },
        });
        if (changed.count !== 1) throw new Error(`STOCK:${line.product.name}`);
      }
      return tx.order.create({
        data: {
          orderNumber,
          userId: session.id,
          status: "PROCESSING",
          paymentMethod: "CASH_ON_DELIVERY",
          paymentStatus: "PENDING",
          subtotalCents,
          shippingCents: totals.shippingCents,
          totalCents: totals.totalCents,
          shippingName: parsed.data.shippingName,
          shippingEmail: parsed.data.shippingEmail,
          shippingPhone: parsed.data.shippingPhone,
          shippingAddress: parsed.data.shippingAddress,
          shippingCity: parsed.data.shippingCity,
          shippingPostalCode: parsed.data.shippingPostalCode || null,
          items: { create: lines.map(({ product, quantity }) => ({ productId: product.id, productName: product.name, unitPriceCents: product.priceCents, quantity })) },
        },
      });
    });

    return NextResponse.json({ orderId: order.id, orderNumber: order.orderNumber }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("STOCK:")) return NextResponse.json({ error: `${error.message.slice(6)} just sold out. Please refresh your bag.` }, { status: 409 });
    console.error("Order creation failed", error);
    return NextResponse.json({ error: "We could not place your order. Please try again." }, { status: 500 });
  }
}
