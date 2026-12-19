# SOLEFORM — Make Your Move

A responsive, minimalist e-commerce checkout experience built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Zustand** for the Quickeee Software Development Intern Engineering Assignment.

> **Status:** Complete local implementation. Live Vercel URL, screen recording, and captured screenshots should be added after deployment.

## Overview

SOLEFORM is a fictional streetwear and athletic footwear storefront implementing the complete five-screen consumer shopping flow:

```text
Product Listing (/) → Shopping Bag (/bag) → Coupons (/coupons) → Shopping Bag (/bag) → Checkout (/checkout) → Order Success (/success) → Product Listing (/)
```

In accordance with the strict assignment scope, only **mandatory requirements** are implemented. Optional/nice-to-have features (wishlist, search, skeleton loaders, best-coupon recommendation, copy coupon code, expandable terms, saved cards, delivery slots, payment failure simulation, downloadable receipts, authentication, and backend services) are intentionally excluded.

## Features

### 1. Product Listing (`/`)
- 12 unique footwear products across **Lifestyle**, **Running**, **Training**, and **Streetwear**.
- Local optimized sneaker photography served via `next/image` with graceful fallback.
- Dynamic discount percentage calculated from original MRP and selling price.
- Combined filtering (**Category**, **UK Shoe Size**, **Max Price** slider) and sorting (**Featured**, **Price: Low to High**, **Price: High to Low**, **Highest Discount**).
- Clear matching product count, empty results state, and Reset Filters action.
- Accessible **Size Variant Selector** modal (bottom sheet on mobile) requiring a valid UK size before adding to bag, with stock limits and immediate feedback.

### 2. Shopping Bag (`/bag`)
- Two-column desktop layout with sticky price summary; responsive stacked mobile layout.
- Live item management: quantity stepper (`−`/`+`), remove item, and inline size switching.
- Same product with different sizes stays separate; changing size to match an existing entry merges quantities cleanly within stock limits.
- Real-time centralized pricing breakdown (**Total MRP**, **Product Discount**, **Coupon Discount**, **Delivery Fee**, **Amount Payable**).
- Free-delivery progress indicator with exact threshold logic (`> ₹999` free, `≤ ₹999` charges `₹49`).
- Automatic coupon revalidation when bag contents change, with a clear warning banner if an applied coupon becomes invalid and is removed.
- Polished empty-bag state preventing checkout.

### 3. Coupons (`/coupons`)
- 6 coupons (**5 active** matching the specification + **1 expired** `EARLYBIRD` coupon to demonstrate expiry handling).
- Separated into **Available Coupons** and **Unavailable Coupons** with clear unlock/expiry reasons.
- Manual coupon entry (trimmed, case-insensitive) with validation for empty code, invalid code, expired coupon, minimum order threshold, and already-applied coupon.
- Single active coupon per order; applying a coupon replaces any previous one and redirects back to `/bag`.

### 4. Checkout & Payment (`/checkout`)
- Handles direct navigation with an empty bag gracefully.
- Saved mock delivery addresses with selection and an **Add New Address** form validated via **React Hook Form + Zod** (Indian 10-digit mobile number starting 6–9 and 6-digit PIN code).
- All 4 required mock payment methods:
  - **UPI**: Google Pay, PhonePe, Paytm quick-select OR validated manual UPI ID (`name@bank`).
  - **Credit / Debit Card**: Auto-grouped card number (Luhn checksum + 13–19 digits), `MM/YY` expiry validation, non-expired check, 3–4 digit CVV, and prefix-based **Visa / Mastercard / RuPay** detection.
  - **Net Banking**: 5 popular bank quick-select buttons plus searchable dropdown of 15 mock Indian banks.
  - **Cash on Delivery**: Enabled strictly below `₹5,000`; disabled at `₹5,000` or above with explanation.
- Prominent demo notice instructing users not to enter real payment information.
- Double-click guarded mock processing state (`useRef` lock + disabled button + loading overlay).
- Mobile sticky bottom payment bar positioned above safe areas without overlapping form controls or the footer.

### 5. Order Success (`/success`)
- Independent persisted `OrderSnapshot` so confirmation details survive refreshes.
- Graceful fallback if visited directly without a completed order.
- CSS-animated confirmation checkmark and staggered detail entrance (respects `prefers-reduced-motion`).
- Displays Order ID (`SF-YYYYMMDD-XXXX`), order date/time, estimated delivery window (3–5 days), shipping address, payment method label, itemized summary with sizes and quantities, and full price breakdown.
- Distinguishes **Amount Paid** (prepaid) from **Amount Payable on Delivery** (COD).
- **Continue Shopping** resets the bag and applied coupon and navigates back to `/`.

## Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| Framework | Next.js 16 (App Router) | Clean file-based routing, `next/font`, `next/image`, and seamless Vercel deployment |
| Language | TypeScript (strict) | End-to-end type safety across pricing, coupons, forms, and store actions |
| Styling | Tailwind CSS v4 | Design-token variables with responsive utilities and minimal runtime overhead |
| State | Zustand + `persist` middleware | Lightweight client state with automatic LocalStorage sync and zero provider boilerplate |
| Forms | React Hook Form + Zod | Schema-based validation for address inputs with clear inline error states |
| Icons | Lucide React | Consistent stroke-based UI iconography |
| Testing | Node Test Runner (`node:test`) + `tsx` | Fast zero-config unit tests for pricing, coupons, and validations |

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Verification Commands

```bash
# Type check
npx tsc --noEmit

# Lint
npm run lint

# Unit tests (pricing, coupons, UPI, Luhn card validation)
npx tsx --test tests/business-logic.test.ts

# Production build
npm run build
```

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, header & persistent footer
│   ├── globals.css             # Design tokens, focus rules, CSS animations
│   ├── page.tsx                # Screen 1: Product Listing (/)
│   ├── bag/page.tsx            # Screen 2: Shopping Bag (/bag)
│   ├── coupons/page.tsx        # Screen 3: Coupons (/coupons)
│   ├── checkout/page.tsx       # Screen 4: Checkout & Payment (/checkout)
│   └── success/page.tsx        # Screen 5: Order Success (/success)
├── components/
│   ├── layout/                 # SiteHeader, SiteFooter, CheckoutStepper
│   ├── products/               # ProductCatalog, ProductCard, VariantModal
│   ├── bag/                    # ShoppingBagView, PriceBreakdownList
│   ├── coupons/                # CouponsView
│   ├── checkout/               # CheckoutView, AddressSection, PaymentSection
│   ├── success/                # OrderSuccessView
│   └── ui/                     # ProductImage with graceful fallback
├── data/                       # Mock products (12), coupons (6), addresses, banks
├── hooks/                      # useHydrated (useSyncExternalStore)
├── lib/                        # pricing.ts, coupon-utils.ts, validations.ts, utils.ts
├── store/                      # bag-store.ts, order-store.ts
└── types/                      # Shared TypeScript interfaces
public/images/products/         # Local optimized footwear assets (12 images)
tests/business-logic.test.ts    # Automated edge-case unit tests
docs/DESIGN_DECISIONS.md        # Short design thought-process document
```

## Design System

| Purpose | Value |
|---|---|
| Main background | `#F7F6F2` |
| Card / surface background | `#FFFFFF` |
| Product image background | `#ECEDE8` |
| Primary text | `#171717` |
| Secondary text | `#737373` |
| Borders | `#DCDDD6` |
| Brand accent | `#FF5C35` |
| Success | `#15803D` |
| Error | `#B91C1C` |
| Warning | `#B45309` |

Typography uses **Space Grotesk** (headings and branding) and **Inter** (body, UI, pricing, and forms) loaded via `next/font/google`. All monetary values use `Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" })`.

## Pricing & Coupon Logic

All pricing math in [`src/lib/pricing.ts`](src/lib/pricing.ts) runs in **integer paise** to avoid floating-point rounding drift:

- `Total MRP = Σ(mrp × quantity)`
- `Selling Subtotal = Σ(price × quantity)`
- `Product Discount = Total MRP − Selling Subtotal`
- `Coupon Discount = min(sellingSubtotal, roundedRupeeDiscount(coupon))` (capped by `maxDiscount` for percentage coupons)
- `Delivery Fee = 0` when bag is empty **or** `Selling Subtotal > ₹999`; otherwise `₹49`
- `Amount Payable = max(0, Selling Subtotal − Coupon Discount + Delivery Fee)`

### Assumptions & Trade-offs

1. **Delivery threshold evaluated before coupon discount:** Because the specification does not state whether coupons affect free delivery eligibility, `FREE_DELIVERY_THRESHOLD` (`> ₹999`) is checked against the **selling subtotal before coupon discounts**. An order at exactly `₹999` still incurs the `₹49` fee, so the UI prompts *"Add ₹1 more for free delivery"*.
2. **Whole-rupee coupon rounding:** Percentage coupon discounts (e.g., `10%` of `₹899 = ₹89.90`) are rounded to the nearest whole rupee (`₹90`) so every screen displays consistent, crisp INR integers with zero paise mismatch.
3. **Prefix-based card network detection:** Visa (`4`), Mastercard (`51–55`, `2221–2720`), and RuPay (`60`, `65`, `81`, `82`, `508`, `353`, `356`) use demonstration prefix checks rather than a full BIN database.
4. **No sensitive data persistence:** Cardholder name, card number, expiry, CVV, and manual UPI IDs live strictly in ephemeral React state and are cleared on order submission. Neither Zustand persist nor `localStorage` ever stores payment credentials.
5. **Hydration safety:** Persisted Zustand stores hydrate cleanly using `useSyncExternalStore` (`useHydrated`) instead of `setState` inside `useEffect`, eliminating React hydration mismatch warnings.
6. **Lightweight CSS motion over GSAP:** Because optional heavy animations are out of scope, the order-success checkmark reveal, sheet entrance, and bag-count pop use GPU-composited CSS `@keyframes` respecting `prefers-reduced-motion`, keeping the client bundle lean.

## Known Limitations

- All data (catalog, stock per size, coupons, addresses, banks, and order confirmation) is client-side mock data with no backend persistence or inventory locking across tabs.
- Card network detection covers standard demo prefixes only and does not validate issuing banks.
- Payment processing is simulated with a short asynchronous timeout and always succeeds once form validation passes.

## Future Improvements (Out of Scope for Current Submission)

- Automated Playwright E2E tests covering the full 5-screen flow across `360px` to `1440px`.
- Server-backed inventory, pricing verification, and real payment gateway integration (Razorpay/Stripe test mode).
- Multi-colorway product variants and URL-synced filter query parameters.

---

Made with ❤️ by Yogesh Dhakane
