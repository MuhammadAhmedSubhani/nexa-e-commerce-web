"use client";

import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types";
import { useCart } from "@/components/providers/CartProvider";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  function handleAdd() {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }
  return <button className="button button-dark button-wide" disabled={product.stock < 1} onClick={handleAdd}>{added ? <Check size={18} /> : <ShoppingBag size={18} />}{product.stock < 1 ? "Out of stock" : added ? "Added to bag" : "Add to bag"}</button>;
}
