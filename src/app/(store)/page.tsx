import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PackageCheck, ShieldCheck } from "lucide-react";
import { listProducts } from "@/features/products/queries";
import { ProductGrid } from "@/components/store/ProductGrid";

export const dynamic = "force-dynamic";


export default async function HomePage() {
  const products = await listProducts();
  const featured = products.filter((product) => product.isFeatured).slice(0, 4);
  return <>
    <section className="hero container">
      <div className="hero-panel">
        <div className="hero-copy"><span className="eyebrow">THE EVERYDAY EDIT · VOL. 01</span><h1>Good things.<br /><em>Better living.</em></h1><p>Thoughtful essentials, practical design and the little details that make everyday life feel considered.</p><Link href="/shop" className="button button-dark">Explore the collection <ArrowRight size={17} /></Link></div>
        <div className="hero-visual"><Image src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=90" alt="A curated selection of modern lifestyle essentials" fill priority unoptimized sizes="(max-width: 700px) 100vw, 50vw" /><div className="hero-stamp">DESIGNED<br />FOR DAILY<br />LIVING ✳</div></div>
      </div>
      <div className="hero-note"><span>Objects with purpose</span><span>Quality in the details</span><span>Made to be lived with</span></div>
    </section>
    <section className="container section">
      <div className="section-heading-row"><div><span className="eyebrow">FIND YOUR NEXT FAVOURITE</span><h2>Shop by category</h2><p>Considered picks across the things you use every day.</p></div><Link className="text-link" href="/shop">View everything ↗</Link></div>
      <div className="category-strip">{[{name:"Technology",category:"Electronics",number:"01"},{name:"Wear it well",category:"Fashion",number:"02"},{name:"Home rituals",category:"Home",number:"03"},{name:"Finishing touches",category:"Accessories",number:"04"}].map((item)=><Link className="category-card" href={`/shop?category=${item.category}`} key={item.category}><span>COLLECTION {item.number}</span><strong>{item.name}</strong><b>↗</b></Link>)}</div>
    </section>
    <section className="container section">
      <div className="section-heading-row"><div><span className="eyebrow">A FEW GOOD PICKS</span><h2>Made for your everyday</h2><p>Useful, beautiful and easy to make your own.</p></div><Link className="text-link" href="/shop">Shop all products ↗</Link></div>
      <ProductGrid products={featured.length ? featured : products.slice(0,4)} />
      <div className="feature-band"><div><span className="eyebrow">THE NEXA PROMISE</span><h2>Less noise. More of what matters.</h2><p>We bring together useful products with thoughtful design, so you can spend less time searching and more time enjoying the things you choose.</p></div><Link href="/shop" className="button button-dark">Discover Nexa <ArrowRight size={16}/></Link></div>
    </section>
    <section className="container section"><div className="section-heading-row"><div><span className="eyebrow">SHOP WITH CONFIDENCE</span><h2>The details, taken care of</h2></div></div><div className="category-strip"><div className="category-card"><span><PackageCheck size={19}/></span><strong>Careful delivery</strong><span>Clear updates from order to doorstep.</span></div><div className="category-card"><span><ShieldCheck size={19}/></span><strong>Secure accounts</strong><span>Your customer account stays protected.</span></div><div className="category-card"><span><CheckCircle2 size={19}/></span><strong>Simple checkout</strong><span>Easy ordering with cash on delivery.</span></div><div className="category-card"><span>✳</span><strong>Considered picks</strong><span>Useful things chosen for daily life.</span></div></div></section>
  </>;
}
