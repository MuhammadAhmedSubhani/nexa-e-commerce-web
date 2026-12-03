export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  priceCents: number;
  compareAtPriceCents: number | null;
  stock: number;
  image: string;
  isFeatured: boolean;
  isActive: boolean;
};

export type CartItem = {
  productId: string;
  name: string;
  slug: string;
  image: string;
  priceCents: number;
  quantity: number;
  stock: number;
};

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "CUSTOMER";
};
