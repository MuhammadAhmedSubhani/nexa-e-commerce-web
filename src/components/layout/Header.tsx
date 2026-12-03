"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";

export function Header() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="announcement">Thoughtful finds. Better everyday living. <span>Free shipping over Rs. 10,000</span></div>
      <div className="nav-wrap container">
        <button className="icon-button mobile-menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <Link href="/" className="brand-mark">nexa<span>.</span></Link>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          <Link href="/shop" onClick={() => setMenuOpen(false)}>Shop all</Link>
          <Link href="/shop?category=Electronics" onClick={() => setMenuOpen(false)}>Electronics</Link>
          <Link href="/shop?category=Fashion" onClick={() => setMenuOpen(false)}>Fashion</Link>
          <Link href="/shop?category=Home" onClick={() => setMenuOpen(false)}>Home & living</Link>
        </nav>
        <div className="nav-actions">
          <Link href="/shop" className="icon-button desktop-search" aria-label="Search products"><Search size={20} /></Link>
          <Link href="/account" className="nav-account">Account</Link>
          <Link href="/cart" className="cart-link" aria-label={`Shopping bag with ${itemCount} items`}>
            <ShoppingBag size={20} /><span>Bag</span><b>{itemCount}</b>
          </Link>
        </div>
      </div>
    </header>
  );
}
