"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { ArrowLeft, Loader2, Lock, ShoppingBag } from "lucide-react";
import type { OrderSnapshot, PaymentMethod, UpiApp } from "@/types";
import { PRODUCT_MAP } from "@/data/products";
import { BANKS } from "@/data/banks";
import { getAppliedCoupon, useBagStore } from "@/store/bag-store";
import { useOrderStore } from "@/store/order-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { calculatePricing, COD_MAX_AMOUNT_PAISE } from "@/lib/pricing";
import {
  detectCardNetwork,
  validateCardFields,
  validateUpiId,
  type CardFieldsInput,
} from "@/lib/validations";
import {
  formatINR,
  generateOrderId,
  getEstimatedDeliveryRange,
} from "@/lib/utils";
import { CheckoutStepper } from "@/components/layout/checkout-stepper";
import { ProductImage } from "@/components/ui/product-image";
import { PriceBreakdownList } from "@/components/bag/price-breakdown-list";
import { AddressSection } from "@/components/checkout/address-section";
import { PaymentSection } from "@/components/checkout/payment-section";

const INITIAL_CARD_FIELDS: CardFieldsInput = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

export function CheckoutView() {
  const router = useRouter();
  const hydrated = useHydrated();

  const items = useBagStore((s) => s.items);
  const appliedCouponCode = useBagStore((s) => s.appliedCouponCode);
  const addresses = useOrderStore((s) => s.addresses);
  const selectedAddressId = useOrderStore((s) => s.selectedAddressId);
  const addAddress = useOrderStore((s) => s.addAddress);
  const selectAddress = useOrderStore((s) => s.selectAddress);
  const setLastOrder = useOrderStore((s) => s.setLastOrder);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [upiMode, setUpiMode] = useState<"app" | "id">("app");
  const [selectedUpiApp, setSelectedUpiApp] = useState<UpiApp | null>("Google Pay");
  const [upiId, setUpiId] = useState("");
  const [cardFields, setCardFields] = useState<CardFieldsInput>(INITIAL_CARD_FIELDS);
  const [cardTouched, setCardTouched] = useState<
    Partial<Record<keyof CardFieldsInput, boolean>>
  >({});
  const [selectedBankCode, setSelectedBankCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Ref guard blocks rapid double-clicks before React flushes disabled state
  const submittingRef = useRef(false);

  const appliedCoupon = getAppliedCoupon(appliedCouponCode);
  const pricing = useMemo(
    () => calculatePricing(items, appliedCoupon),
    [items, appliedCoupon]
  );

  const isCodEligible = pricing.amountPayablePaise < COD_MAX_AMOUNT_PAISE;
  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) ?? null;

  const upiError = upiMode === "id" ? validateUpiId(upiId) : null;
  const cardErrors = useMemo(() => validateCardFields(cardFields), [cardFields]);
  const isCardValid = Object.keys(cardErrors).length === 0;

  // Determine effective payment method validity
  const isPaymentValid = useMemo(() => {
    if (paymentMethod === "upi") {
      return upiMode === "app" ? Boolean(selectedUpiApp) : upiError === null;
    }
    if (paymentMethod === "card") {
      return isCardValid;
    }
    if (paymentMethod === "netbanking") {
      return BANKS.some((b) => b.code === selectedBankCode);
    }
    if (paymentMethod === "cod") {
      return isCodEligible;
    }
    return false;
  }, [
    paymentMethod,
    upiMode,
    selectedUpiApp,
    upiError,
    isCardValid,
    selectedBankCode,
    isCodEligible,
  ]);

  const canSubmit =
    items.length > 0 &&
    Boolean(selectedAddress) &&
    isPaymentValid &&
    !isProcessing;

  const handleMethodChange = (next: PaymentMethod) => {
    if (next === "cod" && !isCodEligible) return;
    setPaymentMethod(next);
  };

  const handlePlaceOrder = async () => {
    if (!canSubmit || submittingRef.current || !selectedAddress) return;
    submittingRef.current = true;
    setIsProcessing(true);

    // Build safe non-sensitive payment summary label (zero card/CVV/UPI data saved)
    let paymentLabel = "Cash on Delivery";
    if (paymentMethod === "upi") {
      paymentLabel =
        upiMode === "app" && selectedUpiApp
          ? `UPI (${selectedUpiApp})`
          : "UPI (Verified ID)";
    } else if (paymentMethod === "card") {
      const network = detectCardNetwork(cardFields.cardNumber);
      paymentLabel =
        network !== "Unknown" ? `Card (${network})` : "Credit / Debit Card";
    } else if (paymentMethod === "netbanking") {
      const bank = BANKS.find((b) => b.code === selectedBankCode);
      paymentLabel = bank ? `Net Banking (${bank.name})` : "Net Banking";
    }

    const now = new Date();
    const snapshot: OrderSnapshot = {
      orderId: generateOrderId(now),
      placedAt: now.toISOString(),
      estimatedDeliveryRange: getEstimatedDeliveryRange(now),
      items: items
        .map((item) => {
          const p = PRODUCT_MAP[item.productId];
          if (!p) return null;
          return {
            productId: p.id,
            name: p.name,
            brand: p.brand,
            image: p.image,
            imageBlendMultiply: p.imageBlendMultiply,
            size: item.size,
            colorway: p.colorway,
            quantity: item.quantity,
            unitPrice: p.price,
            unitMrp: p.mrp,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
      pricing,
      appliedCouponCode: appliedCoupon?.code ?? null,
      address: selectedAddress,
      paymentMethod,
      paymentLabel,
      isCod: paymentMethod === "cod",
    };

    // Clear ephemeral card input state immediately in memory
    setCardFields(INITIAL_CARD_FIELDS);

    // Short realistic mock processing delay
    await new Promise((resolve) => window.setTimeout(resolve, 1300));

    setLastOrder(snapshot);
    router.push("/success");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex min-h-[280px] items-center justify-center rounded-md border border-line bg-surface">
          <p className="text-sm font-medium text-muted">Loading checkout…</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
        <CheckoutStepper current="checkout" />
        <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-md border border-line bg-surface px-6 py-16 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-sm border border-line bg-canvas text-ink">
            <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
          </div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Nothing to check out yet
          </h1>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Your shopping bag is currently empty. Add at least one pair to continue to checkout.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-ink px-6 text-sm font-semibold text-surface hover:bg-ink/90 transition-colors"
          >
            Browse Footwear
          </Link>
        </div>
      </div>
    );
  }

  const ctaText = isProcessing
    ? "Processing payment…"
    : paymentMethod === "cod"
      ? `Place Order · ${formatINR(pricing.amountPayable)}`
      : `Pay ${formatINR(pricing.amountPayable)}`;

  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 py-6 pb-28 sm:px-6 sm:py-8 lg:px-8 lg:pb-10">
      <CheckoutStepper current="checkout" />

      <div className="mb-6">
        <Link
          href="/bag"
          className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to Bag
        </Link>
        <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink">
          Checkout & Payment
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left: Delivery Address + Payment Options */}
        <div className="space-y-6 lg:col-span-7 xl:col-span-8">
          <AddressSection
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            onSelectAddress={selectAddress}
            onAddAddress={addAddress}
          />

          <PaymentSection
            method={paymentMethod}
            onMethodChange={handleMethodChange}
            upiMode={upiMode}
            onUpiModeChange={setUpiMode}
            selectedUpiApp={selectedUpiApp}
            onSelectUpiApp={setSelectedUpiApp}
            upiId={upiId}
            onUpiIdChange={setUpiId}
            upiError={upiError}
            cardFields={cardFields}
            onCardFieldChange={(field, value) =>
              setCardFields((prev) => ({ ...prev, [field]: value }))
            }
            cardErrors={cardErrors}
            cardTouched={cardTouched}
            onCardFieldBlur={(field) =>
              setCardTouched((prev) => ({ ...prev, [field]: true }))
            }
            selectedBankCode={selectedBankCode}
            onSelectBankCode={setSelectedBankCode}
            isCodEligible={isCodEligible}
            amountPayable={pricing.amountPayable}
          />
        </div>

        {/* Right: Sticky Order Summary (Desktop) */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
          <div className="rounded-md border border-line bg-surface p-4 sm:p-5">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
              Order Summary ({pricing.itemCount}{" "}
              {pricing.itemCount === 1 ? "item" : "items"})
            </h2>

            <ul className="mb-4 max-h-[260px] space-y-3 overflow-y-auto border-b border-line pb-4 pr-1">
              {items.map((item) => {
                const product = PRODUCT_MAP[item.productId];
                if (!product) return null;
                return (
                  <li key={item.key} className="flex items-center gap-3">
                    <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-sm border border-line bg-product">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        blendMultiply={product.imageBlendMultiply}
                        sizes="64px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-ink">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-muted">
                        {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold tabular-nums text-ink">
                      {formatINR(product.price * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <PriceBreakdownList
              pricing={pricing}
              appliedCouponCode={appliedCoupon?.code}
              totalLabel={paymentMethod === "cod" ? "Payable on Delivery" : "Total Payable"}
            />

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={!canSubmit}
              className="mt-5 hidden min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-ink px-5 text-sm font-semibold text-surface transition-colors hover:bg-ink/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-ink/35 lg:inline-flex"
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-3.5 w-3.5" strokeWidth={2} />
              )}
              {ctaText}
            </button>

            {!isPaymentValid && !isProcessing && (
              <p className="mt-2.5 text-center text-[11px] text-muted">
                Complete valid payment details to enable checkout.
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Bottom Pay Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-muted">
              {paymentMethod === "cod" ? "Due on delivery" : "Total payable"}
            </p>
            <p className="font-display text-lg font-bold tabular-nums text-ink leading-tight">
              {formatINR(pricing.amountPayable)}
            </p>
          </div>
          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={!canSubmit}
            className="inline-flex min-h-[46px] flex-1 max-w-[230px] items-center justify-center gap-2 rounded-sm bg-ink px-4 text-sm font-semibold text-surface transition-colors hover:bg-ink/90 disabled:cursor-not-allowed disabled:bg-ink/35"
          >
            {isProcessing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Lock className="h-3.5 w-3.5" strokeWidth={2} />
            )}
            <span className="truncate">{ctaText}</span>
          </button>
        </div>
      </div>

      {/* Processing Modal Overlay */}
      {isProcessing && (
        <div
          role="status"
          aria-live="assertive"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4"
        >
          <div className="animate-sf-scale-in flex w-full max-w-xs flex-col items-center rounded-md border border-line bg-surface p-6 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-accent" strokeWidth={2} />
            <p className="font-display mt-4 text-base font-bold text-ink">
              Confirming your order
            </p>
            <p className="mt-1 text-xs text-muted">
              Please wait while we complete your demonstration checkout…
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
