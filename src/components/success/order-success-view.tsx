"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar, MapPin, PackageCheck, CreditCard } from "lucide-react";
import { useBagStore } from "@/store/bag-store";
import { useOrderStore } from "@/store/order-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { formatINR, formatOrderDateTime } from "@/lib/utils";
import { CheckoutStepper } from "@/components/layout/checkout-stepper";
import { ProductImage } from "@/components/ui/product-image";
import { PriceBreakdownList } from "@/components/bag/price-breakdown-list";

export function OrderSuccessView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const lastOrder = useOrderStore((s) => s.lastOrder);
  const clearBag = useBagStore((s) => s.clearBag);

  const handleContinueShopping = () => {
    clearBag();
    router.push("/");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-[820px] px-4 py-8 sm:px-6">
        <div className="flex min-h-[260px] items-center justify-center rounded-md border border-line bg-surface">
          <p className="text-sm font-medium text-muted">Loading order details…</p>
        </div>
      </div>
    );
  }

  if (!lastOrder) {
    return (
      <div className="mx-auto w-full max-w-[820px] px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-center rounded-md border border-line bg-surface px-6 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-sm border border-line bg-canvas text-ink">
            <PackageCheck className="h-6 w-6" strokeWidth={1.6} />
          </div>
          <h1 className="font-display text-2xl font-bold text-ink">
            No recent order found
          </h1>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Complete a checkout flow to view your order confirmation here.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-ink px-6 text-sm font-semibold text-surface hover:bg-ink/90 transition-colors"
          >
            Browse Footwear
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[880px] px-4 py-6 sm:px-6 sm:py-10">
      <CheckoutStepper current="success" />

      {/* Confirmation Banner */}
      <section className="rounded-md border border-line bg-surface p-6 text-center sm:p-8">
        <div className="animate-sf-scale-in mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-success bg-success-bg">
          <svg
            viewBox="0 0 32 32"
            className="h-8 w-8 text-success"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 16.5L13.5 22L24 10.5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-sf-check"
            />
          </svg>
        </div>

        <p className="animate-sf-fade-up text-xs font-semibold uppercase tracking-[0.1em] text-success">
          {lastOrder.isCod ? "Order Confirmed" : "Payment Confirmed"}
        </p>
        <h1
          className="animate-sf-fade-up font-display mt-1.5 text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl"
          style={{ animationDelay: "60ms" }}
        >
          Thank you for your order
        </h1>
        <p
          className="animate-sf-fade-up mx-auto mt-2 max-w-md text-sm text-muted"
          style={{ animationDelay: "120ms" }}
        >
          {lastOrder.isCod
            ? `Your order has been placed. Please keep ${formatINR(
                lastOrder.pricing.amountPayable
              )} ready on delivery.`
            : "Your demonstration order is confirmed and being prepared for dispatch."}
        </p>

        {/* Key Meta Grid */}
        <div
          className="animate-sf-fade-up mt-6 grid grid-cols-1 gap-3 border-t border-line pt-6 text-left sm:grid-cols-3"
          style={{ animationDelay: "180ms" }}
        >
          <div className="rounded-sm border border-line bg-canvas p-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              Order ID
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-ink">
              {lastOrder.orderId}
            </p>
          </div>

          <div className="rounded-sm border border-line bg-canvas p-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              {lastOrder.isCod ? "Amount Payable on Delivery" : "Amount Paid"}
            </p>
            <p className="mt-1 font-display text-base font-bold tabular-nums text-ink">
              {formatINR(lastOrder.pricing.amountPayable)}
            </p>
          </div>

          <div className="rounded-sm border border-line bg-canvas p-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              Estimated Delivery
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {lastOrder.estimatedDeliveryRange}
            </p>
          </div>
        </div>
      </section>

      {/* Details & Summary */}
      <div
        className="animate-sf-fade-up mt-6 grid grid-cols-1 gap-6 md:grid-cols-12"
        style={{ animationDelay: "240ms" }}
      >
        <div className="space-y-4 md:col-span-7">
          {/* Purchased Items */}
          <section className="rounded-md border border-line bg-surface p-4 sm:p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
              Items Ordered ({lastOrder.pricing.itemCount})
            </h2>
            <ul className="divide-y divide-line">
              {lastOrder.items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border border-line bg-product">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      blendMultiply={item.imageBlendMultiply}
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
                      {item.brand}
                    </p>
                    <p className="truncate font-display text-sm font-semibold text-ink">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted">
                      {item.size} · Qty {item.quantity} · {item.colorway}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-bold tabular-nums text-ink">
                    {formatINR(item.unitPrice * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* Shipping & Payment Meta */}
          <section className="grid grid-cols-1 gap-4 rounded-md border border-line bg-surface p-4 sm:grid-cols-2 sm:p-5">
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
                Delivery Address
              </div>
              <p className="text-sm font-semibold text-ink">
                {lastOrder.address.fullName}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                {lastOrder.address.addressLine}
                <br />
                {lastOrder.address.city}, {lastOrder.address.state} –{" "}
                {lastOrder.address.pinCode}
                <br />
                +91 {lastOrder.address.phone}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                  <CreditCard className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Payment Method
                </div>
                <p className="text-sm font-medium text-ink">
                  {lastOrder.paymentLabel}
                </p>
              </div>
              <div>
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                  <Calendar className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Order Placed
                </div>
                <p className="text-xs text-muted">
                  {formatOrderDateTime(lastOrder.placedAt)}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right: Pricing Snapshot + CTA */}
        <aside className="space-y-4 md:col-span-5">
          <div className="rounded-md border border-line bg-surface p-4 sm:p-5">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
              Price Summary
            </h2>
            <PriceBreakdownList
              pricing={lastOrder.pricing}
              appliedCouponCode={lastOrder.appliedCouponCode}
              totalLabel={
                lastOrder.isCod ? "Payable on Delivery" : "Total Paid"
              }
            />

            <button
              type="button"
              onClick={handleContinueShopping}
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-ink px-5 text-sm font-semibold text-surface transition-colors hover:bg-ink/90 active:scale-[0.99]"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>

            <p className="mt-2.5 text-center text-[11px] text-muted">
              Continuing resets your shopping bag and applied coupon.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
