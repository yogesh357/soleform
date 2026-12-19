"use client";

import Link from "next/link";
import { useEffect } from "react";
import {
  AlertCircle,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { PRODUCT_MAP } from "@/data/products";
import { getAppliedCoupon, useBagStore } from "@/store/bag-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { calculatePricing } from "@/lib/pricing";
import { formatINR } from "@/lib/utils";
import type { ShoeSize } from "@/types";
import { CheckoutStepper } from "@/components/layout/checkout-stepper";
import { ProductImage } from "@/components/ui/product-image";
import { PriceBreakdownList } from "@/components/bag/price-breakdown-list";

export function ShoppingBagView() {
  const hydrated = useHydrated();
  const items = useBagStore((s) => s.items);
  const appliedCouponCode = useBagStore((s) => s.appliedCouponCode);
  const couponNotice = useBagStore((s) => s.couponNotice);
  const updateQuantity = useBagStore((s) => s.updateQuantity);
  const updateVariant = useBagStore((s) => s.updateVariant);
  const removeFromBag = useBagStore((s) => s.removeFromBag);
  const removeCoupon = useBagStore((s) => s.removeCoupon);
  const setCouponNotice = useBagStore((s) => s.setCouponNotice);
  const revalidateCoupon = useBagStore((s) => s.revalidateCoupon);

  // Ensure coupon validity stays current on page revisit (e.g., after date change)
  useEffect(() => {
    if (hydrated) {
      revalidateCoupon();
    }
  }, [hydrated, revalidateCoupon]);

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex min-h-[280px] items-center justify-center rounded-md border border-line bg-surface">
          <p className="text-sm font-medium text-muted">Loading shopping bag…</p>
        </div>
      </div>
    );
  }

  const appliedCoupon = getAppliedCoupon(appliedCouponCode);
  const pricing = calculatePricing(items, appliedCoupon);

  if (items.length === 0) {
    return (
      <div className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
        <CheckoutStepper current="bag" />
        <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-md border border-line bg-surface px-6 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-sm border border-line bg-canvas text-ink">
            <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
            Your bag is empty
          </h1>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Looks like you haven’t added any pairs yet. Explore the collection to pick your size and move forward.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-ink px-6 text-sm font-semibold text-surface hover:bg-ink/90 transition-colors"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <CheckoutStepper current="bag" />

      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink">
            Shopping Bag
          </h1>
          <p className="mt-1 text-sm text-muted tabular-nums">
            {pricing.itemCount} {pricing.itemCount === 1 ? "item" : "items"} selected
          </p>
        </div>
        <Link
          href="/"
          className="text-xs font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
        >
          Continue Shopping
        </Link>
      </div>

      {/* Coupon revalidation warning banner */}
      {couponNotice && (
        <div
          role="alert"
          className="mb-5 flex items-start justify-between gap-3 rounded-sm border border-warning/30 bg-warning-bg px-4 py-3 text-sm text-warning"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
            <p className="font-medium">{couponNotice}</p>
          </div>
          <button
            type="button"
            onClick={() => setCouponNotice(null)}
            aria-label="Dismiss notice"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm hover:bg-warning/10 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left: Bag items + free delivery meter */}
        <section aria-label="Items in shopping bag" className="space-y-4 lg:col-span-7 xl:col-span-8">
          {/* Free Delivery Progress Indicator */}
          <div className="rounded-md border border-line bg-surface p-4">
            <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-medium text-ink">
                <Truck className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.8} />
                {pricing.isFreeDelivery ? (
                  <span className="text-success font-semibold">
                    You unlocked free delivery
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="font-semibold tabular-nums">
                      {formatINR(pricing.amountNeededForFreeDelivery)}
                    </strong>{" "}
                    more for free delivery
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium tabular-nums text-muted">
                {pricing.freeDeliveryProgress}%
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={pricing.freeDeliveryProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Free delivery progress"
              className="mt-2.5 h-1.5 w-full overflow-hidden rounded-[1px] bg-product"
            >
              <div
                className={
                  pricing.isFreeDelivery
                    ? "h-full bg-success transition-[width] duration-300"
                    : "h-full bg-accent transition-[width] duration-300"
                }
                style={{ width: `${pricing.freeDeliveryProgress}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-muted">
              Free shipping applies to selling subtotals strictly above ₹999 (₹49 fee otherwise).
            </p>
          </div>

          {/* Bag Item Cards */}
          <ul className="space-y-3">
            {items.map((item) => {
              const product = PRODUCT_MAP[item.productId];
              if (!product) return null;
              const atMaxStock = item.quantity >= product.stockPerSize;
              const lineSellingTotal = product.price * item.quantity;
              const lineMrpTotal = product.mrp * item.quantity;

              return (
                <li
                  key={item.key}
                  className="flex flex-col gap-4 rounded-md border border-line bg-surface p-3.5 sm:flex-row sm:p-4"
                >
                  <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-sm border border-line bg-product sm:h-28 sm:w-32">
                    <ProductImage
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      blendMultiply={product.imageBlendMultiply}
                      sizes="(max-width: 640px) 100vw, 128px"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                          {product.brand}
                        </p>
                        <h2 className="font-display text-base font-semibold leading-snug text-ink sm:text-[17px]">
                          {product.name}
                        </h2>
                        <p className="mt-0.5 text-xs text-muted">
                          {product.colorway}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-base font-bold tabular-nums text-ink">
                          {formatINR(lineSellingTotal)}
                        </p>
                        {lineMrpTotal > lineSellingTotal && (
                          <p className="text-xs tabular-nums text-muted line-through">
                            {formatINR(lineMrpTotal)}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                      <div className="flex flex-wrap items-center gap-3">
                        {/* Variant (size) switcher */}
                        <div className="flex items-center gap-1.5">
                          <label
                            htmlFor={`size-${item.key}`}
                            className="text-xs text-muted"
                          >
                            Size
                          </label>
                          <select
                            id={`size-${item.key}`}
                            value={item.size}
                            onChange={(e) =>
                              updateVariant(item.key, e.target.value as ShoeSize)
                            }
                            className="min-h-[38px] rounded-sm border border-line bg-canvas px-2 text-xs font-medium text-ink hover:border-ink transition-colors"
                          >
                            {product.sizes.map((sz) => (
                              <option key={sz} value={sz}>
                                {sz}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Quantity Stepper */}
                        <div
                          className="inline-flex items-center rounded-sm border border-line bg-canvas"
                          aria-label={`Quantity for ${product.name} ${item.size}`}
                        >
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="inline-flex h-[38px] w-[38px] items-center justify-center text-ink transition-colors hover:bg-product disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                          </button>
                          <span
                            aria-live="polite"
                            className="min-w-[32px] text-center text-xs font-semibold tabular-nums text-ink"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            disabled={atMaxStock}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="inline-flex h-[38px] w-[38px] items-center justify-center text-ink transition-colors hover:bg-product disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromBag(item.key)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm px-2 text-xs font-medium text-muted transition-colors hover:bg-error-bg hover:text-error"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Right: Sticky Coupon + Price Summary */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
          {/* Coupon Box */}
          <div className="rounded-md border border-line bg-surface p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-ink" strokeWidth={1.8} />
                <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                  Coupons & Offers
                </h2>
              </div>
              {appliedCoupon && (
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-xs font-medium text-error underline underline-offset-4 hover:opacity-80"
                >
                  Remove
                </button>
              )}
            </div>

            {appliedCoupon ? (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-sm border border-success/30 bg-success-bg px-3 py-2.5">
                <div>
                  <p className="text-xs font-bold tracking-wider text-success uppercase">
                    {appliedCoupon.code} applied
                  </p>
                  <p className="text-xs text-ink">
                    You save {formatINR(pricing.couponDiscount)} on this order
                  </p>
                </div>
                <Link
                  href="/coupons"
                  className="shrink-0 text-xs font-semibold text-ink underline underline-offset-4 hover:opacity-80"
                >
                  Change
                </Link>
              </div>
            ) : (
              <Link
                href="/coupons"
                className="mt-3 flex min-h-[44px] w-full items-center justify-between rounded-sm border border-line bg-canvas px-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                <span>Apply Coupon</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Link>
            )}
          </div>

          {/* Price Summary Card */}
          <div className="rounded-md border border-line bg-surface p-4 sm:p-5">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
              Price Summary
            </h2>

            <PriceBreakdownList
              pricing={pricing}
              appliedCouponCode={appliedCoupon?.code}
            />

            <Link
              href="/checkout"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-ink px-5 text-sm font-semibold text-surface transition-colors hover:bg-ink/90 active:scale-[0.99]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>

            <p className="mt-2.5 text-center text-[11px] text-muted">
              Taxes included · Demonstration checkout only
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
