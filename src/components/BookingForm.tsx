"use client";

import { FormEvent, useEffect, useState } from "react";
import { services, studio, whatsappUrl } from "@/lib/site";

export function BookingForm({ initialService = "" }: { initialService?: string }) {
  const [sent, setSent] = useState(false);
  const [today, setToday] = useState("");
  const selectedService = services.find((item) => initialService && item.name.toLowerCase() === initialService.toLowerCase());
  useEffect(() => {
    const localDate = new Date();
    localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());
    setToday(localDate.toISOString().slice(0, 10));
  }, []);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const phone = data.get("phone");
    const service = data.get("service");
    const date = data.get("date");
    const time = data.get("time");
    const preference = data.get("preference");
    const note = data.get("note");
    const message = `Hello ${studio.name}! I'd like to request an appointment.\n\nName: ${name}\nPhone: ${phone}\nService: ${service}\nPreferred date: ${date}\nPreferred time: ${time}\nStudio experience: ${preference}\nNotes: ${note || "None"}\n\nPlease confirm availability. Thank you!`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return <form className="booking-form" onSubmit={submit}>
    <div className="form-intro"><span className="eyebrow">YOUR NEXT GOOD HOUR</span><h2>Let’s find you<br /><em>a time.</em></h2><p>Share a few details and your WhatsApp opens with a ready-to-send appointment request. We’ll confirm the slot personally.</p></div>
    <div className="form-grid">
      <label>Your name<input name="name" placeholder="How should we say hello?" required autoComplete="name" /></label>
      <label>Mobile number<input name="phone" type="tel" placeholder="+91 98607 52536" required autoComplete="tel" /></label>
      <label className="form-wide">What are you in the mood for?<select name="service" defaultValue={selectedService ? `${selectedService.name} (${selectedService.price})` : ""} required><option value="" disabled>Choose a service</option>{services.map((item) => <option key={item.name} value={`${item.name} (${item.price})`}>{item.name} · {item.price}</option>)}</select></label>
      <label>Preferred date<input name="date" type="date" min={today || undefined} required /></label>
      <label>Preferred time<select name="time" defaultValue="" required><option value="" disabled>Choose a time</option>{["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM"].map((time) => <option key={time}>{time}</option>)}</select></label>
      <label className="form-wide">How would you like us to tailor your visit?<select name="preference" defaultValue="Just me"><option>Just me</option><option>Men’s grooming</option><option>Women’s beauty</option><option>A little bit of everything</option><option>Not sure yet — help me choose</option></select></label>
      <label className="form-wide">Anything we should know? <span className="optional">optional</span><textarea name="note" rows={3} placeholder="Your hair goals, a special occasion, accessibility needs…" /></label>
    </div>
    <button className="button button-dark form-submit" type="submit">{sent ? "Open WhatsApp again ↗" : "Request this appointment ↗"}</button>
    <p className="form-footnote">Your request is sent only when you press send in WhatsApp. Appointment times are confirmed by our team.</p>
  </form>;
}

