import { demoProducts } from "@/data/products";
import { prisma } from "@/lib/prisma";
import type { Product } from "@/types";

type ProductFilters = { query?: string; category?: string; featuredOnly?: boolean };

export async function listProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const query = filters.query?.trim();
  try {
    const rows = await prisma.product.findMany({
      where: {
        isActive: true,
        ...(filters.featuredOnly ? { isFeatured: true } : {}),
        ...(filters.category && filters.category !== "All" ? { category: filters.category } : {}),
        ...(query ? { OR: [{ name: { contains: query } }, { description: { contains: query } }, { category: { contains: query } }] } : {}),
      },
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    });
    return rows;
  } catch {
    return demoProducts.filter((product) =>
      (!filters.featuredOnly || product.isFeatured) &&
      (!filters.category || filters.category === "All" || product.category === filters.category) &&
      (!query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query.toLowerCase()))
    );
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const product = await prisma.product.findFirst({ where: { slug, isActive: true } });
    if (product) return product;
  } catch {
    // The demo catalog below keeps the public storefront usable before database setup.
  }
  return demoProducts.find((product) => product.slug === slug) ?? null;
}

export async function listAdminProducts(): Promise<Product[]> {
  try {
    return await prisma.product.findMany({ orderBy: [{ isActive: "desc" }, { createdAt: "desc" }] });
  } catch {
    return demoProducts;
  }
}
