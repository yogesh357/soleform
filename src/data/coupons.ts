import type { Coupon } from "@/types";

export const COUPONS: Coupon[] = [
  {
    id: "cpn-first10",
    code: "FIRST10",
    title: "10% off up to ₹200",
    description: "Welcome savings on your first SOLEFORM order above ₹499.",
    discountType: "percentage",
    discountValue: 10,
    maxDiscount: 200,
    minOrderAmount: 499,
    expiryDate: "2027-06-30",
    terms: [
      "Valid on selling subtotal of ₹499 or more.",
      "Maximum discount capped at ₹200.",
      "Cannot be combined with another coupon.",
    ],
  },
  {
    id: "cpn-flat200",
    code: "FLAT200",
    title: "Flat ₹200 off",
    description: "Instant ₹200 deduction on orders of ₹999 or more.",
    discountType: "flat",
    discountValue: 200,
    minOrderAmount: 999,
    expiryDate: "2027-06-30",
    terms: [
      "Valid on selling subtotal of ₹999 or more.",
      "Applies once per order.",
    ],
  },
  {
    id: "cpn-move15",
    code: "MOVE15",
    title: "15% off up to ₹300",
    description: "Move further with 15% savings on footwear orders above ₹1,499.",
    discountType: "percentage",
    discountValue: 15,
    maxDiscount: 300,
    minOrderAmount: 1499,
    expiryDate: "2027-06-30",
    terms: [
      "Valid on selling subtotal of ₹1,499 or more.",
      "Maximum discount capped at ₹300.",
    ],
  },
  {
    id: "cpn-street500",
    code: "STREET500",
    title: "Flat ₹500 off",
    description: "Take ₹500 off when your bag reaches ₹2,999 or above.",
    discountType: "flat",
    discountValue: 500,
    minOrderAmount: 2999,
    expiryDate: "2027-06-30",
    terms: [
      "Valid on selling subtotal of ₹2,999 or more.",
      "Applicable on all categories and sizes.",
    ],
  },
  {
    id: "cpn-premium20",
    code: "PREMIUM20",
    title: "20% off up to ₹1,000",
    description: "Archive release offer: 20% off orders worth ₹4,999 or more.",
    discountType: "percentage",
    discountValue: 20,
    maxDiscount: 1000,
    minOrderAmount: 4999,
    expiryDate: "2027-06-30",
    terms: [
      "Valid on selling subtotal of ₹4,999 or more.",
      "Maximum discount capped at ₹1,000.",
    ],
  },
  {
    id: "cpn-earlybird",
    code: "EARLYBIRD",
    title: "Flat ₹350 off",
    description: "Seasonal launch offer for early-access members.",
    discountType: "flat",
    discountValue: 350,
    minOrderAmount: 1299,
    expiryDate: "2025-12-31",
    terms: [
      "Offer window ended on 31 Dec 2025.",
      "Retained for expiry validation demonstration.",
    ],
  },
];

export const COUPON_BY_CODE: Record<string, Coupon> = Object.fromEntries(
  COUPONS.map((c) => [c.code.toUpperCase(), c])
);
