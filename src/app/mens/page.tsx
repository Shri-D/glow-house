import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { services, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Men’s Studio" };

export default function MensPage() {
  const items = services.filter((item) => item.category.startsWith("Men") || item.category.startsWith("All"));
  return <div className="audience-page mens-page">
    <section className="audience-hero"><div className="audience-hero-photo mens-photo" role="img" aria-label="A modern men's grooming studio" /><div className="audience-hero-copy"><span className="eyebrow">GLOW HOUSE · THE MEN’S STUDIO</span><h1>Good grooming.<br /><em>Great feeling.</em></h1><p>Less fuss. More you. Find the cut, care and everyday rituals that fit your life — with a stylist who takes the time to listen.</p><Link className="button button-dark" href="/book">Book the men’s studio ↗</Link><span className="hero-micro">HAIR · BEARD · SKIN · WELLNESS</span></div><span className="audience-number">01 — 04</span></section>
    <section className="audience-intro section-pad"><span className="eyebrow">01 / THE DETAILS MAKE IT</span><h2>Good style shouldn’t<br /><em>need a special occasion.</em></h2><p>We’re here for the reliable monthly trim, the big change you’ve been considering and the care rituals you’ll be glad you started. Come in as you are — leave feeling more like yourself.</p></section>
    <section className="audience-services section-pad"><div className="section-heading"><div><span className="eyebrow">02 / MADE FOR YOUR ROUTINE</span><h2>Find your<br /><em>kind of reset.</em></h2></div><Link className="text-link" href="/pricing">Full price list ↗</Link></div><div className="service-grid">{items.map((service, i) => <ServiceCard key={service.name} service={service} index={i} />)}</div></section>
    <section className="ritual-band mens-ritual"><div><span className="eyebrow">03 / A LITTLE MORE THAN A HAIRCUT</span><h2>Your chair.<br /><em>Your hour.</em></h2><p>Settle in. We’ll start with what you want, check in as we go and finish with advice that works outside the studio too. Add a hot towel, take a breath, and let the week wait a minute.</p><Link className="text-link" href="/services">Explore all studio rituals ↗</Link></div><div className="ritual-art mens-art"><span>THE<br />GOOD<br /><em>RESET</em></span></div></section>
    <section className="three-points section-pad"><div><b>01</b><h3>Start with a chat</h3><p>Tell us how you wear it and what you’re after. We’ll shape a plan around your hair, not a trend.</p></div><div><b>02</b><h3>Keep the good stuff</h3><p>From scalp care to beard finishing, our team can help you build a routine that feels doable.</p></div><div><b>03</b><h3>Make it a ritual</h3><p>Your appointment is a moment to switch off, get looked after and head out feeling ready.</p></div></section>
    <section className="audience-quote"><span>“</span><blockquote>It’s the first time I’ve left a barber with the cut I actually asked for. Calm, friendly and really good at what they do.</blockquote><cite>— KABIR · GLOW HOUSE REGULAR</cite></section>
    <section className="audience-last-cta"><span className="eyebrow">04 / READY WHEN YOU ARE</span><h2>Let’s get you<br /><em>feeling fresh.</em></h2><p>Pick a service or message us if you’d like a recommendation.</p><div className="hero-actions"><Link className="button button-dark" href="/book">Choose a time ↗</Link><a className="text-link" href={whatsappUrl("Hello Glow House, can you recommend a men's grooming service for me?")} target="_blank" rel="noreferrer">Ask us on WhatsApp ↗</a></div></section>
  </div>;
}
