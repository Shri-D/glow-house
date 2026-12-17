import Link from "next/link";
import { navigation, studio, whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div><span className="eyebrow">A GOOD PLACE TO LAND</span><h2>Come as you are.<br /><em>Leave a little lighter.</em></h2></div>
        <Link className="round-link" href="/book" aria-label="Book an appointment">↗</Link>
      </div>
      <div className="footer-grid">
        <div><Link className="wordmark footer-mark" href="/">glow<span>house</span><i>®</i></Link><p>Thoughtful hair, skin and grooming<br />for every version of you.</p></div>
        <div><span className="footer-label">EXPLORE</span>{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
        <div><span className="footer-label">FIND US</span><p>{studio.address}</p><p>{studio.hours}</p></div>
        <div><span className="footer-label">SAY HELLO</span><a href={whatsappUrl("Hello Glow House!")} target="_blank" rel="noreferrer">WhatsApp us ↗</a><a href={"tel:" + studio.phoneTel}>{studio.phoneDisplay}</a><a href={"mailto:" + studio.email}>{studio.email}</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Glow House Studio</span><span>Made for your everyday glow.</span><Link href="/book">Bookings & enquiries ↗</Link></div>
    </footer>
  );
}

