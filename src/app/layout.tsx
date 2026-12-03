import type { Metadata } from "next";
import { CartProvider } from "@/components/providers/CartProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Nexa — Thoughtful finds for everyday living", template: "%s | Nexa" },
  description: "Shop considered essentials across technology, fashion, accessories and home living.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CartProvider>{children}</CartProvider></body></html>;
}
