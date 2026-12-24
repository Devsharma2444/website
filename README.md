# Gard Electromech — Official Business Website

A modern, responsive business website for **Gard Electro-Mech** (1st Floor Plot A-35, GEMA F-10, GIDC Rd, Sector 25, Gandhinagar, Gujarat 382016 — Est. 2015), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For a production build:

```bash
npm run build
npm run start
```

## Updating Business Details & Placeholders

All editable business details live in two files:

1. **`src/data/siteConfig.ts`**
   - Phone number (`contact.phoneDisplay`, `contact.phoneHref`)
   - WhatsApp Business number (`contact.whatsappNumber`)
   - Email address (`contact.email`)
   - Social media links (`socialLinks` — set `enabled: true` with your real URL)
   - Google Maps embed / directions links (`maps`)

2. **`src/data/products.ts`**
   - Add new products by placing an image inside `public/images/` and appending an entry to `products`.
   - Replace the editable placeholder strings inside each product's `specifications` array once verified factory datasheets are ready.
   - All catalogue filters, product detail pages (`/products/[slug]`), enquiry form dropdown options, and `sitemap.xml` update automatically.

## Enquiry Form Backend

Form submissions go to **`POST /api/enquiries`** (`src/app/api/enquiries/route.ts`):

- Validates all fields server-side with Zod and includes a hidden spam honeypot.
- Generates a unique reference ID (`GEM-YYYY-XXXX`).
- Persists submissions locally to `data/enquiries.json` (ignored by Git) so the form works immediately out of the box.
- Optional email delivery via **Resend** or webhook forwarding — copy `.env.example` to `.env.local` and set:
  - `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`
  - or `ENQUIRY_WEBHOOK_URL`
- Set `ENQUIRY_SAVE_LOCAL=false` when deploying to read-only serverless hosting with email/webhook delivery enabled.

## Pages Included

- `/` — Homepage (Hero, Highlights, Product Catalogue, About Us, Why Choose Us, Industries Preview, Contact & Enquiry Form)
- `/about` — About Gard Electromech
- `/products` — Searchable & Filterable Product Catalogue
- `/products/[slug]` — Individual Product Detail Pages
- `/industries` — Industries & Applications Guide
- `/contact` — Contact Details, Google Maps & Enquiry Form
- Custom 404 page, `sitemap.xml`, `robots.txt`, and `icon.svg`
