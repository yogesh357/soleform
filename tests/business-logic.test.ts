import assert from "node:assert/strict";
import test from "node:test";
import { calculatePricing } from "../src/lib/pricing.ts";
import {
  evaluateCoupon,
  validateManualCouponCode,
} from "../src/lib/coupon-utils.ts";
import {
  detectCardNetwork,
  isValidLuhn,
  validateCardFields,
  validateUpiId,
} from "../src/lib/validations.ts";
import { COUPON_BY_CODE } from "../src/data/coupons.ts";
import { getDiscountPercent } from "../src/lib/utils.ts";

test("empty bag has zero totals and zero delivery fee", () => {
  const pricing = calculatePricing([], null);
  assert.equal(pricing.itemCount, 0);
  assert.equal(pricing.totalMrp, 0);
  assert.equal(pricing.sellingSubtotal, 0);
  assert.equal(pricing.productDiscount, 0);
  assert.equal(pricing.couponDiscount, 0);
  assert.equal(pricing.deliveryFee, 0);
  assert.equal(pricing.amountPayable, 0);
});

test("delivery fee is ₹49 below ₹999 (₹899)", () => {
  const pricing = calculatePricing(
    [{ key: "sf-01__UK 8", productId: "sf-01", size: "UK 8", quantity: 1 }],
    null
  );
  assert.equal(pricing.sellingSubtotal, 899);
  assert.equal(pricing.isFreeDelivery, false);
  assert.equal(pricing.deliveryFee, 49);
  assert.equal(pricing.amountNeededForFreeDelivery, 101);
  assert.equal(pricing.amountPayable, 948);
});

test("delivery fee is ₹49 at EXACTLY ₹999 (strictly above rule)", () => {
  const pricing = calculatePricing(
    [{ key: "sf-02__UK 8", productId: "sf-02", size: "UK 8", quantity: 1 }],
    null
  );
  assert.equal(pricing.sellingSubtotal, 999);
  assert.equal(pricing.isFreeDelivery, false);
  assert.equal(pricing.deliveryFee, 49);
  assert.equal(pricing.amountNeededForFreeDelivery, 1);
  assert.equal(pricing.amountPayable, 1048);
});

test("delivery fee is FREE above ₹999 (₹1,699)", () => {
  const pricing = calculatePricing(
    [{ key: "sf-10__UK 9", productId: "sf-10", size: "UK 9", quantity: 1 }],
    null
  );
  assert.equal(pricing.sellingSubtotal, 1699);
  assert.equal(pricing.isFreeDelivery, true);
  assert.equal(pricing.deliveryFee, 0);
  assert.equal(pricing.amountNeededForFreeDelivery, 0);
  assert.equal(pricing.amountPayable, 1699);
});

test("percentage coupon FIRST10 rounds cleanly and caps at ₹200", () => {
  // ₹899 -> 10% = ₹89.90 -> rounded to ₹90
  const small = calculatePricing(
    [{ key: "sf-01__UK 8", productId: "sf-01", size: "UK 8", quantity: 1 }],
    COUPON_BY_CODE["FIRST10"]
  );
  assert.equal(small.couponDiscount, 90);
  assert.equal(small.amountPayable, 899 - 90 + 49);

  // ₹2,999 -> 10% = ₹299.90 -> capped at ₹200
  const capped = calculatePricing(
    [{ key: "sf-03__UK 8", productId: "sf-03", size: "UK 8", quantity: 1 }],
    COUPON_BY_CODE["FIRST10"]
  );
  assert.equal(capped.couponDiscount, 200);
  assert.equal(capped.amountPayable, 2799);
});

test("flat coupon FLAT200 applies at exact minOrder ₹999 and keeps delivery at ₹49", () => {
  const pricing = calculatePricing(
    [{ key: "sf-02__UK 8", productId: "sf-02", size: "UK 8", quantity: 1 }],
    COUPON_BY_CODE["FLAT200"]
  );
  assert.equal(pricing.sellingSubtotal, 999);
  assert.equal(pricing.couponDiscount, 200);
  assert.equal(pricing.deliveryFee, 49);
  assert.equal(pricing.amountPayable, 848);
});

test("PREMIUM20 caps at ₹1,000 on orders above ₹5,000", () => {
  const pricing = calculatePricing(
    [{ key: "sf-12__UK 9", productId: "sf-12", size: "UK 9", quantity: 1 }],
    COUPON_BY_CODE["PREMIUM20"]
  );
  // 20% of ₹5,499 = ₹1,099.80 -> capped at ₹1,000
  assert.equal(pricing.couponDiscount, 1000);
  assert.equal(pricing.amountPayable, 4499);
});

test("coupon validation handles empty, unknown, expired, duplicate, and case-insensitive codes", () => {
  const now = new Date("2026-12-20T10:00:00+05:30");

  assert.equal(validateManualCouponCode("   ", 200000, null, now).ok, false);
  assert.equal(validateManualCouponCode("NOPE99", 200000, null, now).ok, false);
  assert.equal(
    validateManualCouponCode("earlybird", 200000, null, now).error,
    "This coupon has expired."
  );
  assert.equal(
    validateManualCouponCode("  first10 ", 200000, "FIRST10", now).error,
    "FIRST10 is already applied."
  );
  assert.equal(
    validateManualCouponCode("  move15  ", 200000, null, now).ok,
    true
  );

  const locked = evaluateCoupon(COUPON_BY_CODE["FLAT200"], 89900, now);
  assert.equal(locked.eligible, false);
  assert.equal(locked.amountNeededRupees, 100);
});

test("dynamic discount percent calculates accurately", () => {
  assert.equal(getDiscountPercent(1499, 899), 40);
  assert.equal(getDiscountPercent(1299, 999), 23);
  assert.equal(getDiscountPercent(1000, 1000), 0);
});

test("UPI validation accepts valid handles and rejects invalid ones", () => {
  assert.equal(validateUpiId("aarav@okaxis"), null);
  assert.equal(validateUpiId("name.123@ybl"), null);
  assert.notEqual(validateUpiId(""), null);
  assert.notEqual(validateUpiId("invalid-upi"), null);
  assert.notEqual(validateUpiId("a@123"), null);
});

test("card validation enforces Luhn, expiry, CVV, and network detection", () => {
  assert.equal(detectCardNetwork("4242 4242 4242 4242"), "Visa");
  assert.equal(detectCardNetwork("5555 5555 5555 4444"), "Mastercard");
  assert.equal(detectCardNetwork("6074 8400 0000 0000"), "RuPay");
  assert.equal(isValidLuhn("4242424242424242"), true);
  assert.equal(isValidLuhn("4242424242424241"), false);

  const now = new Date("2026-12-20T10:00:00+05:30");
  const validErrs = validateCardFields(
    {
      cardholderName: "Aarav Kulkarni",
      cardNumber: "4242 4242 4242 4242",
      expiry: "12/28",
      cvv: "123",
    },
    now
  );
  assert.equal(Object.keys(validErrs).length, 0);

  const expiredErrs = validateCardFields(
    {
      cardholderName: "Aarav Kulkarni",
      cardNumber: "4242 4242 4242 4242",
      expiry: "11/26",
      cvv: "12",
    },
    now
  );
  assert.equal(expiredErrs.expiry, "This card has expired.");
  assert.equal(expiredErrs.cvv, "Enter a valid 3 or 4-digit CVV.");
});
