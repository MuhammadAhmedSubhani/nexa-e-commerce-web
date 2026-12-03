"use client";

import { useState } from "react";
import { formatPrice, slugify } from "@/lib/store-utils";
import type { Product } from "@/types";

const emptyForm = { name: "", slug: "", description: "", category: "Electronics", price: "", compareAtPrice: "", stock: "0", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=85", isFeatured: false, isActive: true };

export function ProductManager({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function updateField(name: string, value: string | boolean) {
    setForm((current) => ({ ...current, [name]: value, ...(name === "name" && !editingId ? { slug: slugify(String(value)) } : {}) }));
  }

  function startEdit(product: Product) {
    setEditingId(product.id);
    setForm({ name: product.name, slug: product.slug, description: product.description, category: product.category, price: String(product.priceCents / 100), compareAtPrice: product.compareAtPriceCents ? String(product.compareAtPriceCents / 100) : "", stock: String(product.stock), image: product.image, isFeatured: product.isFeatured, isActive: product.isActive });
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() { setForm(emptyForm); setEditingId(null); setError(""); }

  async function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError("");
    const payload = { name: form.name, slug: form.slug, description: form.description, category: form.category, priceCents: Math.round(Number(form.price) * 100), compareAtPriceCents: form.compareAtPrice ? Math.round(Number(form.compareAtPrice) * 100) : null, stock: Number(form.stock), image: form.image, isFeatured: form.isFeatured, isActive: form.isActive };
    try {
      const response = await fetch(editingId ? `/api/admin/products/${editingId}` : "/api/admin/products", { method: editingId ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save product.");
      if (editingId) setProducts((current) => current.map((item) => item.id === editingId ? result.product : item));
      else setProducts((current) => [result.product, ...current]);
      resetForm();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save product."); }
    finally { setSaving(false); }
  }

  async function deleteProduct(id: string) {
    if (!window.confirm("Delete this product? Existing order history will be preserved.")) return;
    const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) { setError(result.error || "Could not delete product."); return; }
    setProducts((current) => current.filter((item) => item.id !== id));
    if (editingId === id) resetForm();
  }

  return <div className="admin-products-layout">
    <form className="admin-form panel" onSubmit={saveProduct}>
      <div className="panel-heading"><div><span className="eyebrow">CATALOG MANAGEMENT</span><h2>{editingId ? "Edit product" : "Add a product"}</h2></div>{editingId && <button type="button" className="text-button" onClick={resetForm}>Cancel edit</button>}</div>
      <label className="field">Product name<input required minLength={2} value={form.name} onChange={(event) => updateField("name", event.target.value)} /></label>
      <label className="field">URL slug<input required value={form.slug} onChange={(event) => updateField("slug", event.target.value)} /></label>
      <label className="field">Description<textarea required minLength={10} rows={3} value={form.description} onChange={(event) => updateField("description", event.target.value)} /></label>
      <div className="form-grid"><label className="field">Category<select value={form.category} onChange={(event) => updateField("category", event.target.value)}>{["Electronics", "Fashion", "Home", "Accessories"].map((category) => <option key={category}>{category}</option>)}</select></label><label className="field">Stock<input type="number" min="0" value={form.stock} onChange={(event) => updateField("stock", event.target.value)} required /></label></div>
      <div className="form-grid"><label className="field">Price (PKR)<input type="number" min="1" step="1" value={form.price} onChange={(event) => updateField("price", event.target.value)} required /></label><label className="field">Compare-at price<input type="number" min="1" step="1" value={form.compareAtPrice} onChange={(event) => updateField("compareAtPrice", event.target.value)} /></label></div>
      <label className="field">Image URL<input type="url" value={form.image} onChange={(event) => updateField("image", event.target.value)} required /></label>
      <div className="toggle-row"><label><input type="checkbox" checked={form.isFeatured} onChange={(event) => updateField("isFeatured", event.target.checked)} /> Featured product</label><label><input type="checkbox" checked={form.isActive} onChange={(event) => updateField("isActive", event.target.checked)} /> Active</label></div>
      {error && <p className="form-error">{error}</p>}
      <button className="button button-dark button-wide" disabled={saving}>{saving ? "Saving…" : editingId ? "Save changes" : "Create product"}</button>
    </form>
    <div className="panel catalog-panel"><div className="panel-heading"><div><span className="eyebrow">LIVE CATALOG</span><h2>Products <span className="count-pill">{products.length}</span></h2></div></div>
      <div className="catalog-list">{products.map((product) => <div className="catalog-row" key={product.id}><div className="catalog-product"><div className="catalog-thumb" style={{ backgroundImage: `url(${product.image})` }} /><div><strong>{product.name}</strong><span>{product.category} · {formatPrice(product.priceCents)}</span></div></div><span className={`status-pill ${product.isActive ? "status-active" : "status-muted"}`}>{product.isActive ? "Active" : "Hidden"}</span><div className="catalog-actions"><button onClick={() => startEdit(product)}>Edit</button><button className="danger-text" onClick={() => deleteProduct(product.id)}>Delete</button></div></div>)}</div>
    </div>
  </div>;
}
