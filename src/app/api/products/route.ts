import { NextResponse } from "next/server";
import { listProducts } from "@/features/products/queries";
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const products = await listProducts({ query: searchParams.get("q") || undefined, category: searchParams.get("category") || undefined });
  return NextResponse.json({ products });
}
