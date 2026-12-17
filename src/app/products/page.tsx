import type { Metadata } from "next";
import Link from "next/link";
import { products, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { title: "The Shop" };

export default function ProductsPage() {
  return <div className="products-page">
    <section className="page-hero products-hero"><span className="eyebrow">GOOD THINGS TO TAKE HOME</span><h1>Your routine,<br /><em>with a little more glow.</em></h1><p>A small edit of the products our team loves using in the studio — and thinks you’ll love using at home.</p><Link className="button button-dark" href="/book">Ask us what suits you ↗</Link><span className="page-hero-note">THOUGHTFULLY CHOSEN · TESTED AT THE STUDIO</span></section>
    <section className="shop-intro section-pad"><span className="eyebrow">01 / THE HOUSE EDIT</span><h2>Less shelf clutter.<br /><em>More good hair days.</em></h2><p>We believe in finding a few reliable favourites and learning how to use them well. Our team can walk you through what suits your hair, skin and routine.</p></section>
    <section className="product-grid-section section-pad"><div className="product-grid">{products.map((product, i) => <article className="product-card" key={product.name}><div className={`product-image product-${product.tone}`} style={{ backgroundImage: `url(https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=1000&q=85)` }}><span>HOUSE FAVOURITE · 0{i + 1}</span></div><div className="product-info"><div><span>{product.type}</span><h3>{product.name}</h3></div><strong>{product.price}</strong></div><a href={whatsappUrl(`Hello Glow House! I'm interested in the ${product.name} (${product.price}). Is it available, and could you tell me if it suits my routine?`)} target="_blank" rel="noreferrer" className="product-inquiry">Ask about this product ↗</a></article>)}</div></section>
    <section className="shop-how section-pad"><div><span className="eyebrow">02 / A NOTE FROM YOUR STYLIST</span><h2>Let’s find your<br /><em>kind of good.</em></h2><p>Not sure if a product is right for you? Tell us what your hair or skin is doing lately. We’ll help you choose something that feels useful, not overwhelming.</p><Link className="text-link" href="/book">Book a product consultation ↗</Link></div><div className="shop-note-card"><span>THE GLOW HOUSE RULE</span><p>“The best product is the one you’ll actually enjoy using.”</p><i>✳</i></div></section>
    <section className="products-bottom-cta"><span className="eyebrow">TRY BEFORE YOU TAKE IT HOME</span><h2>Meet your next<br /><em>routine favourite.</em></h2><p>Visit the studio and we’ll show you how our house edit works in real life.</p><Link className="button button-dark" href="/book">Come by the studio ↗</Link></section>
  </div>;
}
