import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="brand-mark footer-brand">nexa<span>.</span></Link>
          <p>Considered essentials for the way you live, work and move.</p>
          <a className="social-link" href="mailto:hello@nexa.store"><Mail size={16} /> hello@nexa.store</a>
        </div>
        <div className="footer-links"><h4>Explore</h4><Link href="/shop">All products</Link><Link href="/shop?category=Fashion">Fashion</Link><Link href="/shop?category=Home">Home & living</Link></div>
        <div className="footer-links"><h4>Help</h4><Link href="/account">Your account</Link><Link href="/cart">Shopping bag</Link><Link href="/login">Sign in</Link></div>
        <div className="footer-note"><span className="eyebrow">THE NEXA STANDARD</span><p>Good design. Useful details. Things worth keeping.</p><span className="footer-arrow"><ArrowUpRight size={20} /></span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Nexa Commerce</span><span>Made for everyday.</span></div>
    </footer>
  );
}
