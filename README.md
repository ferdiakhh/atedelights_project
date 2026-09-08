# ATE Bakehouse — Modern Patisserie Lookbook

A luxury digital lookbook and concierge ordering web application for **ATE Bakehouse**, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Pixel-Perfect Editorial Aesthetics:** 100% fidelity to the original high-end design with curated Material 3 design tokens.
- **Editorial Typography:** Google Fonts `Playfair Display` (serif) & `Inter` (sans-serif) loaded via `next/font` for zero Cumulative Layout Shift (CLS).
- **Concierge Ritual:** Direct WhatsApp inquiry flow for morning drops and custom pastry orders.
- **Verified Order Logs:** Real customer feedback cards with delivery specifications and chat bubbles.
- **Modular Architecture:** Clean separation of data (`products.ts`, `testimonials.ts`, `journal.ts`), TypeScript definitions (`types/`), and reusable components (`components/`).

## Project Structure

```text
atedelights_project/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Google fonts & SEO metadata
│   │   ├── page.tsx           # Main lookbook page
│   │   └── globals.css        # Tailwind directives & Material Symbols
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky header with brand logo & links
│   │   ├── Hero.tsx           # Arch frame pastry showcase
│   │   ├── CuratedSelection.tsx # Curated bakery items & WhatsApp order CTA
│   │   ├── AtelierRitual.tsx  # 3-step order ritual
│   │   ├── ConciergeLogs.tsx  # Verified customer testimonials
│   │   ├── JournalGrid.tsx    # Instagram lifestyle gallery
│   │   └── Footer.tsx         # Editorial brand footer
│   ├── data/
│   │   ├── products.ts        # Bakery products data
│   │   ├── testimonials.ts    # Concierge chat feedback
│   │   └── journal.ts         # Journal gallery photos
│   └── types/
│       └── index.ts           # TypeScript interfaces
├── tailwind.config.ts         # Custom palette, typography, and spacing
└── next.config.mjs            # Remote image patterns
```

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm run start
```
