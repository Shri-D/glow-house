export const studio = {
  name: "Glow House",
  phoneDisplay: "+91 98607 52536",
  phoneTel: "+919860752536",
  email: "shri22498@gmail.com",
  whatsappNumber: "919860752536",
  address: "Latur, Maharashtra, India",
  mapQuery: "Latur, Maharashtra, India",
  hours: "Tue–Sun, 10:00 AM–8:00 PM · Monday by appointment",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Men", href: "/mens" },
  { label: "Women", href: "/womens" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Shop", href: "/products" },
];

export const services = [
  { name: "The Reset Cut", category: "Men · Hair", price: "₹850", duration: "45 min", note: "Consultation, precision cut, wash and finish." },
  { name: "Signature Fade", category: "Men · Grooming", price: "₹1,100", duration: "50 min", note: "A tailored fade, hot towel and detailed beard line-up." },
  { name: "Scalp Ritual", category: "Men · Care", price: "₹1,800", duration: "60 min", note: "Clarifying cleanse, scalp massage and hydration." },
  { name: "The Lived-in Colour", category: "Women · Hair", price: "₹6,500", duration: "2 hr 30 min", note: "Soft dimension and gloss, designed around your natural tone." },
  { name: "Cut & Form", category: "Women · Hair", price: "₹1,600", duration: "60 min", note: "A shape-led cut with a considered wash and blow-dry." },
  { name: "Glass Skin Facial", category: "Women · Skin", price: "₹3,200", duration: "75 min", note: "A calming facial with gentle exfoliation and barrier care." },
  { name: "The House Ritual", category: "All · Wellness", price: "₹4,800", duration: "90 min", note: "A slow, restorative treatment with a custom skin finish." },
  { name: "Event, Your Way", category: "All · Styling", price: "From ₹2,500", duration: "60 min", note: "Polished hair and makeup for the plans you are making." },
];

export const products = [
  { name: "Daily Ritual Cleanser", type: "Face · 150 ml", price: "₹1,250", image: "photo-1556229010-6c3f2c9ca5f8", tone: "peach" },
  { name: "Soft Hold Styling Cream", type: "Hair · 100 ml", price: "₹980", image: "photo-1600612253971-422e7f7faeb6", tone: "blue" },
  { name: "Cloud Nine Hair Mask", type: "Hair · 200 ml", price: "₹1,650", image: "photo-1608248543803-ba4f8c70ae0b", tone: "lilac" },
  { name: "Sunday Skin Oil", type: "Face · 30 ml", price: "₹1,900", image: "photo-1601049541289-9b1b7bbbfe19", tone: "green" },
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${studio.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

