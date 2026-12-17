import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { services, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Women’s Studio" };

export default function WomensPage() {
  const items = services.filter((item) => item.category.startsWith("Women") || item.category.startsWith("All"));
  return <div className="audience-page womens-page">
    <section className="audience-hero"><div className="audience-hero-photo womens-photo" role="img" aria-label="Sunlight falling across a beauty studio" /><div className="audience-hero-copy"><span className="eyebrow">GLOW HOUSE · THE WOMEN’S STUDIO</span><h1>Come for a change.<br /><em>Stay for yourself.</em></h1><p>Colour with character, skin that feels like yours, and beauty without the rules. We make time for what makes you feel good.</p><Link className="button button-dark" href="/book">Book the women’s studio ↗</Link><span className="hero-micro">HAIR · COLOUR · SKIN · MAKEUP</span></div><span className="audience-number">02 — 04</span></section>
    <section className="audience-intro section-pad"><span className="eyebrow">01 / BEAUTY, YOUR WAY</span><h2>Bring the idea.<br /><em>We’ll make a plan.</em></h2><p>Maybe it’s a fresh shape, a softer colour, a facial before a big week or simply time out. We listen, talk through the options and make sure the final result feels like you.</p></section>
    <section className="audience-services section-pad"><div className="section-heading"><div><span className="eyebrow">02 / A MENU TO MAKE YOURS</span><h2>A little refresh.<br /><em>A full reset.</em></h2></div><Link className="text-link" href="/pricing">Full price list ↗</Link></div><div className="service-grid">{items.map((service, i) => <ServiceCard key={service.name} service={service} index={i} />)}</div></section>
    <section className="ritual-band womens-ritual"><div><span className="eyebrow">03 / LET’S TALK BEFORE WE BEGIN</span><h2>Every detail,<br /><em>considered.</em></h2><p>We’ll hear your inspiration, look at your hair and skin in their own light, and tell you what’s realistic. Expect honest guidance, lovely products and space to enjoy the process.</p><Link className="text-link" href="/about">The Glow House approach ↗</Link></div><div className="ritual-art womens-art"><span>FEEL<br /><em>GOOD</em><br />HERE</span></div></section>
    <section className="three-points section-pad"><div><b>01</b><h3>Beauty with breathing room</h3><p>No rush, no pressure to decide on the spot. We’ll answer the questions and help you feel at ease.</p></div><div><b>02</b><h3>Made for your features</h3><p>Thoughtful cuts and colour are designed around your texture, tone, day-to-day and personal style.</p></div><div><b>03</b><h3>Care that feels good</h3><p>We choose considered products and share simple ways to make the results last at home.</p></div></section>
    <section className="audience-quote"><span>“</span><blockquote>I went in for a trim and left feeling like myself again. The team really listened, and the studio is such a lovely place to be.</blockquote><cite>— ANANYA · GLOW HOUSE REGULAR</cite></section>
    <section className="audience-last-cta"><span className="eyebrow">04 / YOUR CHAIR IS WAITING</span><h2>Good things<br /><em>start with a hello.</em></h2><p>Tell us what you’re thinking, and we’ll help you find the right service.</p><div className="hero-actions"><Link className="button button-dark" href="/book">Choose a time ↗</Link><a className="text-link" href={whatsappUrl("Hello Glow House, can you recommend a women's beauty service for me?")} target="_blank" rel="noreferrer">Ask us on WhatsApp ↗</a></div></section>
  </div>;
}
