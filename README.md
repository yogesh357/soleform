# SOLEFORM — Make Your Move

A responsive frontend e-commerce checkout app built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Zustand** for the Quickeee Engineering Assignment.

> **Live Demo:** _Add Vercel URL after deployment_

## Flow

```text
/ (Listing) → /products/[id] (Detail) → /bag (Bag) → /coupons (Offers) → /checkout (Payment) → /success (Confirmation)
```

## Features

- **Product Listing (`/`) & Detail (`/products/[id]`):** Full-height editorial hero, 12 footwear items across 4 categories, dynamic discount percentages, category/size/price filters, sorting, Indian sizing (`IND 6–11`) with size guide, and animated loading screens.
- **Shopping Bag (`/bag`):** Persistent Zustand + `localStorage` state, quantity steppers, inline size switching (merges duplicate variants), free-delivery progress bar, real-time price breakdown, and automatic coupon revalidation.
- **Coupons (`/coupons`):** 5 active coupons + 1 expired coupon (`EARLYBIRD`), split into Available and Unavailable with unlock/expiry reasons and case-insensitive manual entry.
- **Checkout (`/checkout`):** Mock delivery addresses with React Hook Form + Zod validation (Indian phone & PIN code), plus 4 simulated payment methods: **UPI**, **Credit/Debit Card** (Luhn + expiry + Visa/Mastercard/RuPay detection), **Net Banking**, and **Cash on Delivery** (disabled at `₹5,000+`). No card/CVV/UPI details are persisted.
- **Order Success (`/success`):** Independent order snapshot with generated Order ID (`SF-YYYYMMDD-XXXX`), delivery estimate (3–5 days), itemized summary, animated checkmark, and **Continue Shopping** reset.

## Tech Stack

- Next.js 16 (App Router) & TypeScript
- Tailwind CSS v4
- Zustand (`persist` middleware)
- React Hook Form & Zod
- Lucide React

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Checks

```bash
npm run lint
npm run build
npx tsx --test tests/business-logic.test.ts
```

## Key Pricing & Coupon Rules

- Calculations use **integer paise** internally (`src/lib/pricing.ts`).
- **Delivery:** Free strictly above `₹999` (checked on selling subtotal before coupon discount); `₹49` at `₹999` or below; `₹0` when bag is empty.
- **Coupons:** Only one active coupon per order. Percentage discounts are rounded to the nearest whole rupee and capped at each coupon's `maxDiscount`.
- **COD Limit:** Enabled strictly below `₹5,000`.

## Notes

- All products, coupons, addresses, banks, and payments are mocked client-side — do not enter real payment details.
- Card network detection uses basic prefix checks for demo purposes only.

---

Made with ❤️ by Yogesh Dhakane
