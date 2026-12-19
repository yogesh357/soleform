"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, Tag, AlertCircle } from "lucide-react";
import { COUPONS } from "@/data/coupons";
import { getAppliedCoupon, useBagStore } from "@/store/bag-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { calculatePricing } from "@/lib/pricing";
import {
  evaluateCoupon,
  formatExpiryDate,
  validateManualCouponCode,
} from "@/lib/coupon-utils";
import { cn, formatINR } from "@/lib/utils";
import { CheckoutStepper } from "@/components/layout/checkout-stepper";
import type { Coupon } from "@/types";

export function CouponsView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useBagStore((s) => s.items);
  const appliedCouponCode = useBagStore((s) => s.appliedCouponCode);
  const applyCoupon = useBagStore((s) => s.applyCoupon);
  const removeCoupon = useBagStore((s) => s.removeCoupon);

  const [manualCode, setManualCode] = useState("");
  const [manualError, setManualError] = useState<string | null>(null);

  const pricing = useMemo(() => {
    const active = getAppliedCoupon(appliedCouponCode);
    return calculatePricing(items, active);
  }, [items, appliedCouponCode]);

  const { available, unavailable } = useMemo(() => {
    const evaluated = COUPONS.map((coupon) =>
      evaluateCoupon(coupon, pricing.sellingSubtotalPaise)
    );
    return {
      available: evaluated.filter((e) => e.eligible),
      unavailable: evaluated.filter((e) => !e.eligible),
    };
  }, [pricing.sellingSubtotalPaise]);

  const handleApplyCoupon = (coupon: Coupon) => {
    applyCoupon(coupon);
    router.push("/bag");
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateManualCouponCode(
      manualCode,
      pricing.sellingSubtotalPaise,
      appliedCouponCode
    );
    if (!result.ok || !result.coupon) {
      setManualError(result.error ?? "Invalid coupon code.");
      return;
    }
    setManualError(null);
    applyCoupon(result.coupon);
    router.push("/bag");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-[1040px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex min-h-[240px] items-center justify-center rounded-md border border-line bg-surface">
          <p className="text-sm font-medium text-muted">Loading coupons…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1040px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <CheckoutStepper current="coupons" />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/bag"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
            Back to Bag
          </Link>
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink">
            Apply Coupon
          </h1>
          <p className="mt-1 text-sm text-muted">
            Current bag subtotal:{" "}
            <strong className="font-semibold tabular-nums text-ink">
              {formatINR(pricing.sellingSubtotal)}
            </strong>
            {items.length === 0 && " — Add items to unlock offers."}
          </p>
        </div>

        {appliedCouponCode && (
          <div className="flex items-center gap-3 rounded-sm border border-success/30 bg-success-bg px-3 py-2 text-xs">
            <span className="font-semibold text-success">
              Active: {appliedCouponCode}
            </span>
            <button
              type="button"
              onClick={removeCoupon}
              className="font-medium text-ink underline underline-offset-4 hover:opacity-80"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {/* Manual Coupon Entry Form */}
      <section
        aria-label="Enter coupon code manually"
        className="mb-8 rounded-md border border-line bg-surface p-4 sm:p-5"
      >
        <form onSubmit={handleManualSubmit} noValidate className="space-y-2">
          <label
            htmlFor="manual-coupon-input"
            className="block text-xs font-semibold uppercase tracking-[0.06em] text-ink"
          >
            Have a coupon code?
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="manual-coupon-input"
              type="text"
              value={manualCode}
              onChange={(e) => {
                setManualCode(e.target.value);
                if (manualError) setManualError(null);
              }}
              placeholder="e.g. FIRST10"
              autoComplete="off"
              className={cn(
                "min-h-[44px] flex-1 rounded-sm border bg-canvas px-3.5 text-sm font-medium uppercase tracking-wider text-ink placeholder:normal-case placeholder:tracking-normal placeholder:text-muted/80",
                manualError ? "border-error" : "border-line focus:border-ink"
              )}
              aria-invalid={Boolean(manualError)}
              aria-describedby={manualError ? "manual-coupon-error" : undefined}
            />
            <button
              type="submit"
              className="min-h-[44px] shrink-0 rounded-sm bg-ink px-6 text-sm font-semibold text-surface transition-colors hover:bg-ink/90 active:scale-[0.99]"
            >
              Apply
            </button>
          </div>
          {manualError && (
            <p
              id="manual-coupon-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-error"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              {manualError}
            </p>
          )}
        </form>
      </section>

      {/* Available Coupons */}
      <section aria-labelledby="available-coupons-heading" className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2
            id="available-coupons-heading"
            className="font-display text-lg font-bold text-ink"
          >
            Available Coupons ({available.length})
          </h2>
          <span className="text-xs text-muted">One coupon per order</span>
        </div>

        {available.length === 0 ? (
          <div className="rounded-md border border-line bg-surface px-5 py-8 text-center">
            <p className="text-sm font-medium text-ink">
              No coupons eligible for your current bag subtotal.
            </p>
            <p className="mt-1 text-xs text-muted">
              {items.length === 0
                ? "Add footwear to your bag to unlock discounts."
                : "Check the offers below to see how much more unlocks savings."}
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex min-h-[40px] items-center rounded-sm border border-ink px-4 text-xs font-semibold text-ink hover:bg-ink hover:text-surface transition-colors"
            >
              Browse Footwear
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {available.map(({ coupon, savingsRupees }) => {
              const isApplied =
                appliedCouponCode?.toUpperCase() === coupon.code.toUpperCase();

              return (
                <li
                  key={coupon.id}
                  className={cn(
                    "rounded-md border bg-surface p-4 sm:p-5 transition-colors",
                    isApplied ? "border-success" : "border-line"
                  )}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-dashed border-ink bg-canvas px-2.5 py-1 text-xs font-bold tracking-[0.08em] text-ink">
                          <Tag className="h-3 w-3 text-accent" strokeWidth={2.2} />
                          {coupon.code}
                        </span>
                        <span className="text-xs font-semibold text-success tabular-nums">
                          Save {formatINR(savingsRupees)}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-ink">
                        {coupon.title}
                      </h3>
                      <p className="text-sm text-muted">{coupon.description}</p>
                      <ul className="mt-2 space-y-0.5 text-xs text-muted">
                        {coupon.terms.map((term) => (
                          <li key={term}>• {term}</li>
                        ))}
                        <li>• Valid until {formatExpiryDate(coupon.expiryDate)}.</li>
                      </ul>
                    </div>

                    <div className="shrink-0">
                      {isApplied ? (
                        <span className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-sm border border-success bg-success-bg px-5 text-xs font-semibold text-success sm:w-auto">
                          <Check className="h-4 w-4" strokeWidth={2.2} />
                          Applied
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleApplyCoupon(coupon)}
                          className="min-h-[42px] w-full rounded-sm bg-ink px-5 text-xs font-semibold text-surface transition-colors hover:bg-ink/90 active:scale-[0.99] sm:w-auto"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Unavailable Coupons */}
      {unavailable.length > 0 && (
        <section aria-labelledby="unavailable-coupons-heading">
          <h2
            id="unavailable-coupons-heading"
            className="font-display mb-3 text-lg font-bold text-muted"
          >
            Unavailable Coupons ({unavailable.length})
          </h2>

          <ul className="space-y-3">
            {unavailable.map(({ coupon, reason, isExpired }) => (
              <li
                key={coupon.id}
                className="rounded-md border border-line bg-canvas p-4 opacity-85 sm:p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-[2px] border border-dashed border-line bg-surface px-2.5 py-1 text-xs font-bold tracking-[0.08em] text-muted">
                        {coupon.code}
                      </span>
                      <span
                        className={cn(
                          "text-xs font-medium",
                          isExpired ? "text-error" : "text-warning"
                        )}
                      >
                        {reason}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-ink/80">
                      {coupon.title}
                    </h3>
                    <p className="text-xs text-muted">{coupon.description}</p>
                    <p className="text-[11px] text-muted">
                      Min. order {formatINR(coupon.minOrderAmount)} ·{" "}
                      {isExpired
                        ? `Expired on ${formatExpiryDate(coupon.expiryDate)}`
                        : `Valid until ${formatExpiryDate(coupon.expiryDate)}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled
                    className="min-h-[40px] w-full shrink-0 cursor-not-allowed rounded-sm border border-line bg-surface px-5 text-xs font-semibold text-muted sm:w-auto"
                  >
                    {isExpired ? "Expired" : "Locked"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
