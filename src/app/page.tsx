import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { services, whatsappUrl } from "@/lib/site";

export default function HomePage() {
  return <div className="home-page">
    <section className="home-hero">
      <div className="hero-photo home-photo" role="img" aria-label="A sunlit, welcoming beauty studio" />
      <div className="hero-copy"><span className="eyebrow">THE NEIGHBOURHOOD BEAUTY STUDIO · LATUR, MAHARASHTRA</span><h1>Good hair.<br />Good skin.<br /><em>Good energy.</em></h1><p>Room to exhale, expert hands to trust, and a little more you in the mirror. Beauty and grooming for every body.</p><div className="hero-actions"><Link className="button button-dark" href="/book">Find your appointment <span>↗</span></Link><Link className="text-link" href="/services">Explore the menu ↗</Link></div><div className="hero-note"><span>✳</span> Come for the cut.<br />Stay for the calm.</div></div>
      <div className="hero-stamp">YOUR<br />HOUR,<br /><em>YOUR WAY</em></div>
    </section>

    <section className="ticker"><div>THOUGHTFUL BY NATURE <span>✳</span> GOOD HAIR, GOOD MOOD <span>✳</span> YOUR KIND OF BEAUTY <span>✳</span> THOUGHTFUL BY NATURE <span>✳</span> GOOD HAIR, GOOD MOOD <span>✳</span></div></section>

    <section className="intro-section section-pad"><div className="section-kicker">01 / A STUDIO FOR EVERY YOU</div><div className="intro-content"><h2>More than a mirror.<br /><em>A moment to yourself.</em></h2><div><p>Glow House is a neighbourhood studio for the way you want to feel. Think good conversation, thoughtful products and talented people who listen before they lift a pair of scissors.</p><p>Whether it’s a first fade, a fresh colour, your monthly facial or just a reason to slow down — we’ll make room for you.</p><Link className="text-link" href="/about">Get to know us ↗</Link></div></div></section>

    <section className="duo-section"><Link className="duo-card mens-card" href="/mens"><span className="duo-index">02 / FOR HIM · FOR THEM</span><span className="duo-title">The men’s<br /><em>room.</em></span><span className="duo-desc">A proper cut, considered grooming, and the details that make all the difference.</span><span className="duo-link">Explore men’s studio ↗</span></Link><Link className="duo-card womens-card" href="/womens"><span className="duo-index">03 / FOR HER · FOR THEM</span><span className="duo-title">The women’s<br /><em>room.</em></span><span className="duo-desc">Expressive hair, feel-good skin and beauty that starts with feeling like yourself.</span><span className="duo-link">Explore women’s studio ↗</span></Link></section>

    <section className="menu-section section-pad"><div className="section-heading"><div><span className="eyebrow">04 / A FEW HOUSE FAVOURITES</span><h2>Good things,<br /><em>done thoughtfully.</em></h2></div><Link className="text-link" href="/services">See every service ↗</Link></div><div className="service-grid">{services.slice(0, 4).map((service, i) => <ServiceCard key={service.name} service={service} index={i} />)}</div></section>

    <section className="experience-section"><div className="experience-image" role="img" aria-label="A warm and relaxing salon interior"><span className="photo-caption">A SLOWER KIND OF SELF-CARE · LATUR, MAHARASHTRA</span></div><div className="experience-copy"><span className="eyebrow">05 / NOT JUST A SERVICE</span><h2>Come as you are.<br /><em>Leave a little lighter.</em></h2><p>We believe feeling good is personal. That’s why we make time to understand what you like, explain what we’re doing and share simple advice you can actually use at home.</p><div className="promise-list"><span><i>01</i> A real conversation before every service</span><span><i>02</i> Skilled hands and considered products</span><span><i>03</i> No pressure. No one-size-fits-all.</span></div><Link className="text-link" href="/about">Our studio, our story ↗</Link></div></section>

    <section className="reviews-section section-pad"><div className="section-kicker">06 / WORD AROUND THE MIRROR</div><h2>Nice things people<br /><em>have said.</em></h2><div className="review-grid"><blockquote>“Finally found someone who understood what I meant by ‘just a little off’. The cut is perfect and the coffee was lovely.”<footer>— ARJUN · THE RESET CUT <span>★★★★★</span></footer></blockquote><blockquote>“My colour looks natural, my skin feels amazing, and I didn’t feel rushed for a second. Already booked my next visit.”<footer>— MEERA · LIVED-IN COLOUR <span>★★★★★</span></footer></blockquote><blockquote>“Such a welcoming place. My partner and I both come here now, and it’s become our favourite little ritual.”<footer>— RHEA · THE HOUSE RITUAL <span>★★★★★</span></footer></blockquote></div></section>

    <section className="home-cta"><span className="eyebrow">07 / MAKE A LITTLE ROOM FOR YOU</span><h2>Your next good hour<br /><em>is right here.</em></h2><p>Tell us what you have in mind. We’ll help you find your service, your stylist and a time that works.</p><div className="hero-actions"><Link className="button button-light" href="/book">Let’s book your visit ↗</Link><a className="home-cta-whatsapp" href={whatsappUrl("Hi Glow House, I have a question before I book.")} target="_blank" rel="noreferrer">Or message us on WhatsApp</a></div></section>
  </div>;
}

