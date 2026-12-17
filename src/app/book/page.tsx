import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { studio } from "@/lib/site";

export const metadata: Metadata = { title: "Book an Appointment" };

export default async function BookPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const params = await searchParams;
  return <div className="book-page">
    <section className="book-heading"><span className="eyebrow">YOUR TIME, YOUR WAY · APPOINTMENTS</span><h1>Let’s make a little<br /><em>room for you.</em></h1><p>Share your preferred date, time and service. We’ll pick up the conversation on WhatsApp and confirm your appointment personally.</p></section>
    <section className="booking-layout"><BookingForm initialService={params.service ?? ""} /><aside className="booking-aside"><span className="eyebrow">THE STUDIO DETAILS</span><h2>We’re right<br /><em>around here.</em></h2><p>{studio.address}</p><p>{studio.hours}</p><a href={"https://maps.google.com/?q=" + encodeURIComponent(studio.mapQuery)} target="_blank" rel="noreferrer">Get directions ↗</a><div className="booking-aside-note"><span>✳</span><p>First visit? Tell us a little about what you’re hoping for in the notes. Your stylist will take it from there.</p></div></aside></section>
    <section className="booking-expect section-pad"><span className="eyebrow">WHAT HAPPENS NEXT</span><div className="expect-steps"><article><b>01</b><h3>Share your request</h3><p>Choose your service and a preferred date and time. Your WhatsApp opens with all the details ready.</p></article><article><b>02</b><h3>We check the diary</h3><p>Our team replies on WhatsApp to confirm availability or find a nearby time that suits.</p></article><article><b>03</b><h3>Make yourself at home</h3><p>We’ll welcome you at the studio. If it’s your first visit, arrive a few minutes early to settle in.</p></article></div></section>
    <section className="booking-faq section-pad"><span className="eyebrow">A FEW QUICK ANSWERS</span><h2>Before you<br /><em>come by.</em></h2><div className="faq-list"><details><summary>Is my appointment confirmed when I submit this form?</summary><p>Your form opens a WhatsApp draft. Once you send it, our team will reply to confirm the requested time or suggest the closest available slot.</p></details><details><summary>What if I’m not sure which service to choose?</summary><p>Pick the closest match and describe your goals in the notes. We can help you choose the right service before confirming.</p></details><details><summary>Can I ask about a service or product before booking?</summary><p>Of course. Use the WhatsApp button or the product enquiry links and we’ll help you out.</p></details></div></section>
    <section className="booking-last section-pad"><span className="eyebrow">A LITTLE EXTRA TIME FOR YOU</span><h2>Good care starts<br /><em>before you arrive.</em></h2><div className="booking-last-grid"><p>Come in five minutes early, especially for a first visit. There’s time to settle in, meet your stylist and talk through what you’d like to get from your appointment.</p><p>Found a reference photo or have a question about your hair or skin routine? Bring it along or add a note to your WhatsApp request. We’re happy to start the conversation before your visit.</p></div></section>
  </div>;
}


