import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  const groups = ["Men", "Women", "All"];
  return <div className="pricing-page">
    <section className="page-hero pricing-hero"><span className="eyebrow">CLEAR PRICES · GOOD FEELINGS</span><h1>Know what to expect.<br /><em>Enjoy the rest.</em></h1><p>Thoughtful services, transparent starting prices and time to talk through the details before we begin.</p><Link className="button button-dark" href="/book">Find your appointment ↗</Link><span className="page-hero-note">FROM OUR STUDIO IN LATUR · MAHARASHTRA</span></section>
    <section className="pricing-intro section-pad"><span className="eyebrow">01 / THE HOUSE MENU</span><h2>Care that fits.<br /><em>Prices that make sense.</em></h2><p>Every visit starts with a conversation. The prices below are our guide for a standard appointment; longer hair, extra product or additional time may change the final quote.</p></section>
    {groups.map((group, g) => <section className={`price-group price-group-${g}`} key={group}><div className="price-group-title"><span>0{g + 2}</span><h2>{group}<br /><em>{group === "All" ? "& wellness" : "studio"}</em></h2><p>{group === "Men" ? "Hair, beard and scalp care made for your everyday." : group === "Women" ? "Hair, colour and skin services with room to make them yours." : "Good things that everyone can enjoy."}</p></div><div className="price-list">{services.filter((service) => service.category.startsWith(group)).map((service) => <div className="price-row" key={service.name}><div><h3>{service.name}</h3><span>{service.note}</span><small>{service.duration} · {service.category}</small></div><strong>{service.price}</strong><Link href={`/book?service=${encodeURIComponent(service.name)}`} aria-label={`Book ${service.name}`}>↗</Link></div>)}</div></section>)}
    <section className="pricing-extras section-pad"><span className="eyebrow">05 / THE DETAILS</span><h2>A little more<br /><em>to make it easy.</em></h2><div className="extras-grid"><article><span>01 / GOOD TO KNOW</span><h3>Complimentary consultation</h3><p>Let’s talk through your ideas, routine and preferences. Your first conversation is always on us.</p></article><article><span>02 / COLOUR APPOINTMENTS</span><h3>Personalised quotes</h3><p>Colour depends on length, history and the result you’re after. We’ll confirm the quote before we mix a thing.</p></article><article><span>03 / GROUP VISITS</span><h3>Make it a shared ritual</h3><p>Getting ready with your people? Message us about event styling and group appointments.</p></article></div></section>
    <section className="pricing-bottom-cta"><span className="eyebrow">NEXT STEP / SAY HELLO</span><h2>Sounds good?<br /><em>Let’s make a plan.</em></h2><p>Choose a time or drop us a note with what you’re looking for.</p><Link className="button button-dark" href="/book">Book a visit ↗</Link></section>
  </div>;
}

