import { NextResponse } from "next/server";
import { getSession } from "@/features/auth/session";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validation";

async function isAdmin() { const session = await getSession(); return session?.role === "ADMIN"; }

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = productSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Please check the product details and try again." }, { status: 400 });
  try {
    const product = await prisma.product.create({ data: parsed.data });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") return NextResponse.json({ error: "That product URL slug is already in use." }, { status: 409 });
    console.error("Product creation failed", error);
    return NextResponse.json({ error: "Could not create product." }, { status: 500 });
  }
}
