import type { BagItem, Coupon, PricingBreakdown, Product } from "@/types";
import { PRODUCT_MAP } from "@/data/products";

/** Strictly above ₹999 qualifies for free delivery (₹999 still incurs ₹49). */
export const FREE_DELIVERY_THRESHOLD_RUPEES = 999;
export const FREE_DELIVERY_THRESHOLD_PAISE = FREE_DELIVERY_THRESHOLD_RUPEES * 100;
export const DELIVERY_FEE_RUPEES = 49;
export const DELIVERY_FEE_PAISE = DELIVERY_FEE_RUPEES * 100;

/** Cash on Delivery is allowed strictly below ₹5,000. */
export const COD_MAX_AMOUNT_RUPEES = 5000;
export const COD_MAX_AMOUNT_PAISE = COD_MAX_AMOUNT_RUPEES * 100;

/**
 * Calculate coupon discount in integer paise rounded to the nearest whole rupee
 * so displayed subtotals and payable amounts stay exact across every screen.
 */
export function calculateCouponDiscountPaise(
  sellingSubtotalPaise: number,
  coupon: Coupon | null
): number {
  if (!coupon || sellingSubtotalPaise <= 0) return 0;

  const minOrderPaise = coupon.minOrderAmount * 100;
  if (sellingSubtotalPaise < minOrderPaise) return 0;

  let rawDiscountPaise = 0;

  if (coupon.discountType === "flat") {
    rawDiscountPaise = coupon.discountValue * 100;
  } else {
    // Percentage discount computed in integer paise, rounded to nearest rupee
    const pctPaise = (sellingSubtotalPaise * coupon.discountValue) / 100;
    const roundedRupees = Math.round(pctPaise / 100);
    rawDiscountPaise = roundedRupees * 100;

    if (coupon.maxDiscount !== undefined) {
      const capPaise = coupon.maxDiscount * 100;
      rawDiscountPaise = Math.min(rawDiscountPaise, capPaise);
    }
  }

  // Never allow coupon discount to exceed selling subtotal
  return Math.max(0, Math.min(rawDiscountPaise, sellingSubtotalPaise));
}

/**
 * Centralized pricing calculation using integer paise internally to avoid
 * floating-point currency rounding bugs.
 *
 * Formulas:
 * - Total MRP = Sum(original MRP × quantity)
 * - Selling subtotal = Sum(selling price × quantity)
 * - Product discount = Total MRP − Selling subtotal
 * - Delivery fee = ₹0 if empty OR sellingSubtotal > ₹999, else ₹49
 *   (Assumed: delivery eligibility checks selling subtotal BEFORE coupon discount.)
 * - Amount payable = max(0, Selling subtotal − Coupon discount + Delivery fee)
 */
export function calculatePricing(
  items: BagItem[],
  coupon: Coupon | null = null,
  productLookup: Record<string, Product> = PRODUCT_MAP
): PricingBreakdown {
  let itemCount = 0;
  let totalMrpPaise = 0;
  let sellingSubtotalPaise = 0;

  for (const item of items) {
    const product = productLookup[item.productId];
    if (!product || item.quantity <= 0) continue;

    itemCount += item.quantity;
    totalMrpPaise += Math.round(product.mrp * 100) * item.quantity;
    sellingSubtotalPaise += Math.round(product.price * 100) * item.quantity;
  }

  const productDiscountPaise = Math.max(0, totalMrpPaise - sellingSubtotalPaise);
  const couponDiscountPaise = calculateCouponDiscountPaise(
    sellingSubtotalPaise,
    coupon
  );

  // Empty bag never incurs a delivery fee
  const hasItems = itemCount > 0;
  const isFreeDelivery =
    hasItems && sellingSubtotalPaise > FREE_DELIVERY_THRESHOLD_PAISE;
  const deliveryFeePaise =
    !hasItems || isFreeDelivery ? 0 : DELIVERY_FEE_PAISE;

  const amountPayablePaise = Math.max(
    0,
    sellingSubtotalPaise - couponDiscountPaise + deliveryFeePaise
  );

  // Since free delivery is strictly above ₹999, target integer rupee is ₹1,000
  const targetFreeDeliveryPaise = FREE_DELIVERY_THRESHOLD_PAISE + 100;
  const amountNeededPaise = isFreeDelivery
    ? 0
    : Math.max(0, targetFreeDeliveryPaise - sellingSubtotalPaise);

  const freeDeliveryProgress = !hasItems
    ? 0
    : isFreeDelivery
      ? 100
      : Math.min(
          99,
          Math.round((sellingSubtotalPaise / targetFreeDeliveryPaise) * 100)
        );

  return {
    itemCount,
    totalMrpPaise,
    sellingSubtotalPaise,
    productDiscountPaise,
    couponDiscountPaise,
    deliveryFeePaise,
    amountPayablePaise,
    totalMrp: Math.round(totalMrpPaise / 100),
    sellingSubtotal: Math.round(sellingSubtotalPaise / 100),
    productDiscount: Math.round(productDiscountPaise / 100),
    couponDiscount: Math.round(couponDiscountPaise / 100),
    deliveryFee: Math.round(deliveryFeePaise / 100),
    amountPayable: Math.round(amountPayablePaise / 100),
    isFreeDelivery,
    amountNeededForFreeDelivery: Math.round(amountNeededPaise / 100),
    freeDeliveryProgress,
  };
}
