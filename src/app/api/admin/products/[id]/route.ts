import { NextResponse } from "next/server";
import { getSession } from "@/features/auth/session";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validation";

async function isAdmin() { const session = await getSession(); return session?.role === "ADMIN"; }
type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await context.params;
  const parsed = productSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Please check the product details and try again." }, { status: 400 });
  try {
    const product = await prisma.product.update({ where: { id }, data: parsed.data });
    return NextResponse.json({ product });
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") return NextResponse.json({ error: "That product URL slug is already in use." }, { status: 409 });
    return NextResponse.json({ error: "Product not found or could not be updated." }, { status: 404 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await context.params;
  try {
    const product = await prisma.product.findUnique({ where: { id }, include: { _count: { select: { orderItems: true } } } });
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    if (product._count.orderItems > 0) {
      await prisma.product.update({ where: { id }, data: { isActive: false } });
    } else {
      await prisma.product.delete({ where: { id } });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Product deletion failed", error);
    return NextResponse.json({ error: "Could not delete product." }, { status: 500 });
  }
}
