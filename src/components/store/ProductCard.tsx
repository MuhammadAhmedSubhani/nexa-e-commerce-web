"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/store-utils";
import { useCart } from "@/components/providers/CartProvider";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-image-wrap">
        {product.compareAtPriceCents && <span className="product-badge">Special price</span>}
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 650px) 50vw, (max-width: 1000px) 33vw, 25vw" unoptimized className="product-image" />
        <span className="product-view"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="product-meta"><span>{product.category}</span><span>{product.stock > 0 ? "In stock" : "Sold out"}</span></div>
      <div className="product-title-row"><Link href={`/product/${product.slug}`} className="product-title">{product.name}</Link><button className="quick-add" disabled={product.stock < 1} onClick={() => addItem(product)} aria-label={`Add ${product.name} to bag`}><Plus size={18} /></button></div>
      <div className="product-price-row"><strong>{formatPrice(product.priceCents)}</strong>{product.compareAtPriceCents && <del>{formatPrice(product.compareAtPriceCents)}</del>}</div>
    </article>
  );
}
