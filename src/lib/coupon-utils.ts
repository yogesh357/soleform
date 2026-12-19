import type { Coupon } from "@/types";
import { COUPON_BY_CODE } from "@/data/coupons";
import { calculateCouponDiscountPaise } from "@/lib/pricing";
import { formatINR } from "@/lib/utils";

export interface CouponEvaluation {
  coupon: Coupon;
  eligible: boolean;
  reason: string | null;
  savingsRupees: number;
  amountNeededRupees: number;
  isExpired: boolean;
}

/**
 * Check whether a YYYY-MM-DD coupon expiry date has passed.
 * Coupons remain valid through the end of their expiry date (23:59:59.999 local time).
 */
export function isCouponExpired(expiryDate: string, now: Date = new Date()): boolean {
  const [year, month, day] = expiryDate.split("-").map(Number);
  if (!year || !month || !day) return true;
  const expiryEnd = new Date(year, month - 1, day, 23, 59, 59, 999);
  return now.getTime() > expiryEnd.getTime();
}

/**
 * Evaluate a coupon's eligibility against the current selling subtotal (in paise).
 */
export function evaluateCoupon(
  coupon: Coupon,
  sellingSubtotalPaise: number,
  now: Date = new Date()
): CouponEvaluation {
  const expired = isCouponExpired(coupon.expiryDate, now);
  if (expired) {
    return {
      coupon,
      eligible: false,
      reason: "This coupon has expired.",
      savingsRupees: 0,
      amountNeededRupees: 0,
      isExpired: true,
    };
  }

  const minOrderPaise = coupon.minOrderAmount * 100;
  if (sellingSubtotalPaise < minOrderPaise) {
    const neededRupees = Math.ceil((minOrderPaise - sellingSubtotalPaise) / 100);
    return {
      coupon,
      eligible: false,
      reason: `Add ${formatINR(neededRupees)} more to unlock.`,
      savingsRupees: 0,
      amountNeededRupees: neededRupees,
      isExpired: false,
    };
  }

  const savingsPaise = calculateCouponDiscountPaise(sellingSubtotalPaise, coupon);
  return {
    coupon,
    eligible: true,
    reason: null,
    savingsRupees: Math.round(savingsPaise / 100),
    amountNeededRupees: 0,
    isExpired: false,
  };
}

export interface ManualCouponResult {
  ok: boolean;
  coupon?: Coupon;
  error?: string;
}

/**
 * Validate a manually entered coupon code (trimmed, case-insensitive).
 */
export function validateManualCouponCode(
  rawCode: string,
  sellingSubtotalPaise: number,
  currentlyAppliedCode: string | null,
  now: Date = new Date()
): ManualCouponResult {
  const code = rawCode.trim().toUpperCase();

  if (!code) {
    return { ok: false, error: "Enter a coupon code to apply." };
  }

  const coupon = COUPON_BY_CODE[code];
  if (!coupon) {
    return { ok: false, error: `"${code}" is not a valid coupon code.` };
  }

  if (
    currentlyAppliedCode &&
    currentlyAppliedCode.toUpperCase() === coupon.code.toUpperCase()
  ) {
    return { ok: false, error: `${coupon.code} is already applied.` };
  }

  const evaluation = evaluateCoupon(coupon, sellingSubtotalPaise, now);
  if (!evaluation.eligible) {
    return { ok: false, error: evaluation.reason ?? "This coupon cannot be applied." };
  }

  return { ok: true, coupon };
}

/**
 * Format a YYYY-MM-DD expiry date for readable display (e.g., "30 Jun 2027").
 */
export function formatExpiryDate(expiryDate: string): string {
  const [year, month, day] = expiryDate.split("-").map(Number);
  if (!year || !month || !day) return expiryDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}
