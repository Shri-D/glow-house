import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  const categories = ["Men · Hair", "Men · Grooming", "Men · Care", "Women · Hair", "Women · Skin", "All · Wellness", "All · Styling"];
  return <div className="services-page">
    <section className="page-hero services-hero"><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h1>The service menu.<br /><em>Make it yours.</em></h1><p>Explore thoughtful hair, skin, grooming and wellness services, each with a little room to make it your own.</p><Link className="button button-dark" href="/book">Let’s find your service ↗</Link><span className="page-hero-note">HAVE A QUESTION? <a href="/book">WE’RE ONE MESSAGE AWAY ↗</a></span></section>
    <section className="service-intro section-pad"><span className="eyebrow">01 / START WITH WHAT YOU NEED</span><h2>Good work begins<br /><em>with a good conversation.</em></h2><p>Not sure what to book? That’s okay. Choose the service that sounds closest, share your goals in the booking note or message the studio and we’ll help you decide.</p></section>
    {categories.map((category, cIndex) => {
      const grouped = services.filter((service) => service.category === category);
      if (!grouped.length) return null;
      return <section className={`category-section category-${cIndex % 3}`} key={category}><div className="category-head"><span className="eyebrow">0{cIndex + 2} / {category.toUpperCase()}</span><h2>{category.split(" · ")[1]} <em>rituals.</em></h2><p>Considered services, tailored to you. Each begins with a conversation and ends with time for the finishing details.</p></div><div className="service-grid">{grouped.map((service, i) => <ServiceCard service={service} index={i + cIndex} key={service.name} />)}</div></section>;
    })}
    <section className="services-note section-pad"><span className="eyebrow">A NOTE ON YOUR VISIT</span><div><h2>Good to know<br /><em>before you go.</em></h2><div className="note-grid"><p><b>Timing</b><br />The durations shown are a guide. For colour corrections or a first visit, allow a little extra time and share a photo when you enquire.</p><p><b>Pricing</b><br />Prices are starting points. Length, density and product choices can affect the final quote. We’ll always talk through any change before we begin.</p><p><b>Getting here</b><br />Find us in Latur, Maharashtra. We recommend arriving five minutes early so you can settle in with a cup of something nice.</p></div><Link className="text-link" href="/pricing">View full pricing details ↗</Link></div></section>
    <section className="services-bottom-cta"><span className="eyebrow">YOUR ROUTINE STARTS HERE</span><h2>Pick a service.<br /><em>We’ll take it from there.</em></h2><Link className="button button-dark" href="/book">Find an appointment ↗</Link></section>
  </div>;
}

