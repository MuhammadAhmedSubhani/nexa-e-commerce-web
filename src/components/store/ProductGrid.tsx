import type { Product } from "@/types";
import { ProductCard } from "@/components/store/ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return <div className="empty-state"><div className="empty-icon">✳</div><h3>No products found</h3><p>Try another search or browse the full collection.</p></div>;
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
