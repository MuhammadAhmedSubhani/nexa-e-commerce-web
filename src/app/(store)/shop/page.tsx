import Link from "next/link";
import { Search } from "lucide-react";
import { listProducts } from "@/features/products/queries";
import { ProductGrid } from "@/components/store/ProductGrid";

export const dynamic = "force-dynamic";


const categories = ["All", "Electronics", "Fashion", "Home", "Accessories"];

type ShopSearchParams = Record<string, string | string[] | undefined>;

export default async function ShopPage({ searchParams }: { searchParams: Promise<ShopSearchParams> }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : undefined;
  const category = typeof params.category === "string" ? params.category : "All";
  const products = await listProducts({ query, category });
  return <div className="container">
    <div className="page-top"><span className="eyebrow">THE NEXA COLLECTION</span><h1>Shop all products</h1><p>Thoughtful essentials selected for good design, everyday usefulness and lasting appeal.</p></div>
    <form className="shop-toolbar" action="/shop"><label className="search-field"><Search size={17}/><input name="q" defaultValue={query || ""} placeholder="Search the collection…" /></label><div className="category-filters">{categories.map((item)=><Link key={item} className={`filter-chip ${category === item ? "active" : ""}`} href={item === "All" ? "/shop" : `/shop?category=${item}${query ? `&q=${encodeURIComponent(query)}` : ""}`}>{item}</Link>)}</div></form>
    <div className="section-heading-row"><div><span className="eyebrow">{category.toUpperCase()}</span><p>{products.length} {products.length === 1 ? "product" : "products"} found</p></div></div>
    <ProductGrid products={products}/>
  </div>;
}
