import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Truck, RotateCcw } from "lucide-react";
import { getProductBySlug } from "@/features/products/queries";
import { formatPrice } from "@/lib/store-utils";
import { AddToCartButton } from "@/components/store/AddToCartButton";

export const dynamic = "force-dynamic";


export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  return <div className="container product-detail">
    <div className="detail-image"><Image src={product.image} alt={product.name} fill priority unoptimized sizes="(max-width: 700px) 100vw, 55vw" /></div>
    <div className="detail-copy"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/shop">Shop</Link><span>/</span><span>{product.category}</span></div><span className="detail-category">{product.category}</span><h1>{product.name}</h1><div className="detail-price"><strong>{formatPrice(product.priceCents)}</strong>{product.compareAtPriceCents && <del>{formatPrice(product.compareAtPriceCents)}</del>}</div><p className="stock-note">{product.stock > 0 ? `In stock · ${product.stock} available` : "Currently out of stock"}</p><p className="detail-description">{product.description}</p><AddToCartButton product={product}/><div className="detail-divider"/><div className="detail-benefits"><span><Truck size={16}/> Delivery across Pakistan</span><span><RotateCcw size={16}/> Easy support</span><span><Check size={16}/> Quality checked</span><span><Check size={16}/> Secure ordering</span></div></div>
  </div>;
}
