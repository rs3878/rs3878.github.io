# AeroVance Aviation — Marketing Site

A professional marketing website for AeroVance Aviation Systems, an aviation equipment company selling helicopter helmets, professional drones, and night vision systems.

## Overview

The site is designed as a direct-sales marketing platform. There is no online checkout — all purchases and inquiries are handled via phone and email. The site showcases the product catalog, communicates the company's value proposition, and makes it easy for prospective customers to get in touch.

## Key Features

- **Hero section** with company positioning and headline statistics
- **Product catalog** with 3 featured aviation products (placeholders, easily replaced)
- **Individual product detail pages** with specifications table and direct contact CTAs
- **About section** highlighting the company's operator-led approach
- **Contact section** with phone, email, business hours, and procurement notes
- No payment processing — contact-first sales model

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (React 19, file-based routing) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS (CSS variables, animations) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Replacing Placeholder Content

Update the following to go live:

- **`src/data/products.ts`** — Replace product names, descriptions, specs, and swap `/placeholder.png` for real product images in `public/`
- **`src/routes/index.tsx`** — Update the phone number in the contact section (`+1 (555) 000-0000`) and email (`sales@aerovance.aero`)
- **`src/routes/products/$productId.tsx`** — Same phone/email updates
- **`src/routes/__root.tsx`** — Update the `<title>` meta tag if needed

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server (with Netlify feature emulation)
netlify dev

# Or plain Vite dev server
npm run dev
```

The dev server runs on **http://localhost:8888** (Netlify CLI) or **http://localhost:3000** (plain Vite).

## Building for Production

```bash
npm run build
```

Output goes to `dist/client/`. Netlify handles deployment automatically on push.
