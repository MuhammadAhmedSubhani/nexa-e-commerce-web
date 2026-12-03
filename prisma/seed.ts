import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL || "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

const products = [
  { name: "Studio Headphones", slug: "studio-headphones", description: "Rich, balanced sound and plush all-day comfort. Your everyday soundtrack, upgraded.", category: "Electronics", priceCents: 1849900, compareAtPriceCents: 2199900, stock: 24, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=85", isFeatured: true },
  { name: "Everyday Backpack", slug: "everyday-backpack", description: "A clean, durable carryall with thoughtful pockets for work, travel and everything between.", category: "Accessories", priceCents: 899900, compareAtPriceCents: null, stock: 38, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000&q=85", isFeatured: true },
  { name: "Minimal Ceramic Set", slug: "minimal-ceramic-set", description: "A modern stoneware set designed to make daily rituals feel a little more special.", category: "Home", priceCents: 649900, compareAtPriceCents: null, stock: 17, image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1000&q=85", isFeatured: true },
  { name: "Classic Running Shoes", slug: "classic-running-shoes", description: "Lightweight cushioning and a versatile silhouette for active days and relaxed weekends.", category: "Fashion", priceCents: 1299900, compareAtPriceCents: 1499900, stock: 31, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&q=85", isFeatured: true },
  { name: "Analog Wrist Watch", slug: "analog-wrist-watch", description: "Understated design, precise movement and a timeless profile that works with everything.", category: "Accessories", priceCents: 1599900, compareAtPriceCents: null, stock: 12, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&q=85", isFeatured: false },
  { name: "Desk Lamp One", slug: "desk-lamp-one", description: "Soft, focused lighting and a sculptural shape for a calmer, more considered workspace.", category: "Home", priceCents: 539900, compareAtPriceCents: null, stock: 21, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1000&q=85", isFeatured: false },
  { name: "Wireless Speaker", slug: "wireless-speaker", description: "Room-filling audio in a compact design, with simple controls and an easy setup.", category: "Electronics", priceCents: 1149900, compareAtPriceCents: 1349900, stock: 19, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=1000&q=85", isFeatured: false },
  { name: "Essential Tote", slug: "essential-tote", description: "A practical, structured tote made for daily essentials without the extra fuss.", category: "Fashion", priceCents: 429900, compareAtPriceCents: null, stock: 42, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1000&q=85", isFeatured: false }
];

async function main() {
  const adminEmail = "admin@nexa.store";
  const adminPassword = "Admin123!";
  const customerEmail = "customer@nexa.store";
  const customerPassword = "Customer123!";
  const [adminHash, customerHash] = await Promise.all([
    bcrypt.hash(adminPassword, 12),
    bcrypt.hash(customerPassword, 12),
  ]);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: "Nexa Admin", passwordHash: adminHash, role: "ADMIN" },
    create: { name: "Nexa Admin", email: adminEmail, passwordHash: adminHash, role: "ADMIN" },
  });
  await prisma.user.upsert({
    where: { email: customerEmail },
    update: { name: "Demo Customer", passwordHash: customerHash, role: "CUSTOMER" },
    create: { name: "Demo Customer", email: customerEmail, passwordHash: customerHash, role: "CUSTOMER" },
  });

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log(`Seeded ${products.length} products and demo accounts.`);
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
  console.log(`Customer: ${customerEmail} / ${customerPassword}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
