import { listAdminProducts } from "@/features/products/queries";
import { ProductManager } from "@/components/admin/ProductManager";
export default async function AdminProductsPage() { const products = await listAdminProducts(); return <ProductManager initialProducts={products}/>; }
