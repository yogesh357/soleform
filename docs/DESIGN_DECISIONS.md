# SOLEFORM — Design Decisions & Trade-offs

## 1. Visual Direction
SOLEFORM pairs a warm monochrome canvas (`#F7F6F2`), crisp white surfaces (`#FFFFFF`), neutral studio wells (`#ECEDE8`), near-black editorial typography (`#171717`), and disciplined signal-orange accents (`#FF5C35`).

- **Above-the-fold product discovery:** Instead of a tall promotional hero that pushes sneakers off screen, the catalog opens with a compact editorial header (*"Find Your Next Move."*) followed immediately by category tabs, sorting, and the product grid.
- **Controlled geometry:** Borders (`1px solid #DCDDD6`) and subtle corner radii (`2px–6px`) replace heavy drop shadows and oversized pill buttons so pricing, sizes, and actions remain crisp and scannable.
- **Color contrast:** Text placed on `#FF5C35` uses near-black `#171717` rather than white to maintain strong WCAG AA legibility.

## 2. State & Pricing Architecture
- **Single source of truth:** Zustand stores only raw source state (`items` and `appliedCouponCode`). Derived totals (`Total MRP`, `Product Discount`, `Coupon Discount`, `Delivery Fee`, `Amount Payable`) are always computed via `calculatePricing()` in integer paise.
- **Variant merging:** Changing an item's size in `/bag` to match an existing entry merges quantities and enforces `stockPerSize` so the bag never contains duplicate rows for the same `(productId, size)` pair.
- **Automatic coupon revalidation:** Removing items or decreasing quantity re-runs coupon eligibility immediately and surfaces a clear warning banner when a coupon is dropped.
- **Independent order snapshot:** `/success` reads from `lastOrder` rather than live bag state, ensuring the confirmation screen never blanks out on refresh or when **Continue Shopping** clears the bag.

## 3. UX & Edge-Case Trade-offs
- **Strict delivery boundary (`> ₹999`):** Product `sf-02` (`Drift Recovery Slide`) is intentionally priced at exactly `₹999` so reviewers can easily verify that `₹999` still incurs the `₹49` delivery fee, while `sf-01` (`₹899`) tests `< ₹999` and `sf-09`/`sf-12` (`₹5,199`/`₹5,499`) test the `>= ₹5,000` Cash on Delivery cutoff.
- **Expired coupon transparency:** An expired coupon (`EARLYBIRD`, ended 31 Dec 2025) is included under Unavailable Coupons so reviewers can confirm both visual rejection and manual code validation.
- **Privacy by design:** Card inputs live exclusively in React component state, clear immediately upon submission, and never reach `localStorage` or the order snapshot.
- **Lean animation footprint:** Pure CSS transitions and `@keyframes` (gated by `prefers-reduced-motion`) handle the order-success checkmark draw, bottom-sheet modal transition, and bag badge feedback without adding GSAP to the runtime bundle.
