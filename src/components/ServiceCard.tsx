import Link from "next/link";
import { services } from "@/lib/site";

export function ServiceCard({ service, index = 0 }: { service: (typeof services)[number]; index?: number }) {
  return <article className="service-card">
    <div className="service-card-top"><span className="service-index">0{index + 1}</span><span className="service-category">{service.category}</span></div>
    <h3>{service.name}</h3><p>{service.note}</p>
    <div className="service-card-bottom"><span><strong>{service.price}</strong><small>{service.duration}</small></span><Link href={`/book?service=${encodeURIComponent(service.name)}`} aria-label={`Book ${service.name}`}>↗</Link></div>
  </article>;
}
