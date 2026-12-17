import Link from "next/link";
import { navigation, studio, whatsappUrl } from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      <div className="announcement">A little time for yourself goes a long way <span>·</span> Appointments now open</div>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Glow House home">glow<span>house</span><i>®</i></Link>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="header-book" href="/book">Book a visit <span>↗</span></Link>
      </header>
      <div className="mobile-nav" aria-label="Quick navigation">
        {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
      </div>
      <a className="whatsapp-float" href={whatsappUrl(`Hello ${studio.name}, I'd love to enquire about an appointment.`)} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp">
        <span className="wa-icon">◉</span><span>Let’s talk</span>
      </a>
    </>
  );
}
