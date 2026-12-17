# Glow House Studio

A portfolio-ready, responsive beauty studio website for a fictional all-in-one men’s and women’s studio. Built with the Next.js App Router, React, TypeScript and custom CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/` — studio landing page
- `/mens` and `/womens` — dedicated grooming and beauty experiences
- `/services` — service menu by category
- `/pricing` — itemized starting prices and pricing notes
- `/products` — take-home product edit with WhatsApp enquiries
- `/about` — studio story, values and visit information
- `/book` — appointment request form with date and time preferences

Each page is a file-based route inside `src/app`. Shared navigation, footer, service cards, studio information and booking form live in `src/components` and `src/lib`.

## Customize before presenting

Studio contact details are configured in src/lib/site.ts: Latur, Maharashtra, phone and WhatsApp +91 98607 52536, and shri22498@gmail.com.

Service prices are sample portfolio content. Update them to match your actual menu before launch. The photography and fonts load from Unsplash and Google Fonts, so those elements need an internet connection.



