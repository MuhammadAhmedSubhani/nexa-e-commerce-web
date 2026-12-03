import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(72),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(1).max(72),
});

export const orderSchema = z.object({
  items: z.array(z.object({ productId: z.string().min(1), quantity: z.number().int().min(1).max(20) })).min(1).max(50),
  shippingName: z.string().trim().min(2).max(100),
  shippingEmail: z.string().trim().email().max(160),
  shippingPhone: z.string().trim().min(7).max(30),
  shippingAddress: z.string().trim().min(8).max(240),
  shippingCity: z.string().trim().min(2).max(80),
  shippingPostalCode: z.string().trim().max(20).optional().or(z.literal("")),
});

export const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(140).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(10).max(2000),
  category: z.string().trim().min(2).max(60),
  priceCents: z.number().int().positive().max(100000000),
  compareAtPriceCents: z.number().int().positive().optional().nullable(),
  stock: z.number().int().min(0).max(100000),
  image: z.string().url().max(1000),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});
