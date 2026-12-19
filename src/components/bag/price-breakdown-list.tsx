import type { PricingBreakdown } from "@/types";
import { formatINR } from "@/lib/utils";

interface PriceBreakdownListProps {
  pricing: PricingBreakdown;
  appliedCouponCode?: string | null;
  totalLabel?: string;
}

export function PriceBreakdownList({
  pricing,
  appliedCouponCode,
  totalLabel = "Amount Payable",
}: PriceBreakdownListProps) {
  return (
    <dl className="space-y-2.5 text-sm">
      <div className="flex items-center justify-between">
        <dt className="text-muted">Total MRP</dt>
        <dd className="font-medium tabular-nums text-ink">
          {formatINR(pricing.totalMrp)}
        </dd>
      </div>

      <div className="flex items-center justify-between">
        <dt className="text-muted">Product Discount</dt>
        <dd className="font-medium tabular-nums text-success">
          −{formatINR(pricing.productDiscount)}
        </dd>
      </div>

      <div className="flex items-center justify-between">
        <dt className="text-muted">
          Coupon Discount
          {appliedCouponCode ? (
            <span className="ml-1.5 rounded-[2px] border border-line bg-canvas px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink">
              {appliedCouponCode}
            </span>
          ) : null}
        </dt>
        <dd
          className={
            pricing.couponDiscount > 0
              ? "font-medium tabular-nums text-success"
              : "font-medium tabular-nums text-muted"
          }
        >
          {pricing.couponDiscount > 0
            ? `−${formatINR(pricing.couponDiscount)}`
            : "₹0"}
        </dd>
      </div>

      <div className="flex items-center justify-between">
        <dt className="text-muted">Delivery Fee</dt>
        <dd className="font-medium tabular-nums">
          {pricing.itemCount === 0 ? (
            <span className="text-muted">₹0</span>
          ) : pricing.isFreeDelivery ? (
            <span className="text-success">FREE</span>
          ) : (
            <span className="text-ink">{formatINR(pricing.deliveryFee)}</span>
          )}
        </dd>
      </div>

      <div className="border-t border-line pt-3 flex items-baseline justify-between">
        <dt className="font-display text-base font-bold text-ink">
          {totalLabel}
        </dt>
        <dd className="font-display text-xl font-bold tabular-nums text-ink">
          {formatINR(pricing.amountPayable)}
        </dd>
      </div>
    </dl>
  );
}
