"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { BagItem, Coupon, ShoeSize } from "@/types";
import { PRODUCT_MAP } from "@/data/products";
import { COUPON_BY_CODE } from "@/data/coupons";
import { calculatePricing } from "@/lib/pricing";
import { evaluateCoupon } from "@/lib/coupon-utils";
import { formatINR } from "@/lib/utils";

export function makeBagKey(productId: string, size: ShoeSize): string {
  return `${productId}__${size}`;
}

interface AddToBagResult {
  ok: boolean;
  reason?: string;
}

interface BagState {
  items: BagItem[];
  appliedCouponCode: string | null;
  couponNotice: string | null;
  addToBag: (productId: string, size: ShoeSize) => AddToBagResult;
  removeFromBag: (key: string) => void;
  updateQuantity: (key: string, nextQty: number) => void;
  updateVariant: (key: string, nextSize: ShoeSize) => AddToBagResult;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  setCouponNotice: (notice: string | null) => void;
  revalidateCoupon: () => void;
  clearBag: () => void;
}

function getRevalidatedCouponState(
  items: BagItem[],
  appliedCouponCode: string | null
): { appliedCouponCode: string | null; couponNotice: string | null } {
  if (!appliedCouponCode) {
    return { appliedCouponCode: null, couponNotice: null };
  }

  const coupon = COUPON_BY_CODE[appliedCouponCode.toUpperCase()];
  if (!coupon) {
    return {
      appliedCouponCode: null,
      couponNotice: `Coupon ${appliedCouponCode} is no longer available and was removed.`,
    };
  }

  if (items.length === 0) {
    return {
      appliedCouponCode: null,
      couponNotice: null,
    };
  }

  const { sellingSubtotalPaise } = calculatePricing(items, null);
  const evaluation = evaluateCoupon(coupon, sellingSubtotalPaise);

  if (!evaluation.eligible) {
    const notice = evaluation.isExpired
      ? `${coupon.code} was removed because it has expired.`
      : `${coupon.code} was removed because your order dropped below ${formatINR(
          coupon.minOrderAmount
        )}.`;
    return { appliedCouponCode: null, couponNotice: notice };
  }

  return { appliedCouponCode: coupon.code, couponNotice: null };
}

export const useBagStore = create<BagState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedCouponCode: null,
      couponNotice: null,

      addToBag: (productId, size) => {
        const product = PRODUCT_MAP[productId];
        if (!product) {
          return { ok: false, reason: "Product not found." };
        }
        if (!product.sizes.includes(size)) {
          return { ok: false, reason: "Select a valid shoe size." };
        }

        const key = makeBagKey(productId, size);
        const current = get().items;
        const existing = current.find((item) => item.key === key);

        if (existing && existing.quantity >= product.stockPerSize) {
          return {
            ok: false,
            reason: `Only ${product.stockPerSize} left in ${size}.`,
          };
        }

        const nextItems = existing
          ? current.map((item) =>
              item.key === key
                ? { ...item, quantity: Math.min(product.stockPerSize, item.quantity + 1) }
                : item
            )
          : [...current, { key, productId, size, quantity: 1 }];

        set({ items: nextItems });
        return { ok: true };
      },

      removeFromBag: (key) => {
        const nextItems = get().items.filter((item) => item.key !== key);
        const reval = getRevalidatedCouponState(
          nextItems,
          get().appliedCouponCode
        );
        set({
          items: nextItems,
          appliedCouponCode: reval.appliedCouponCode,
          couponNotice: reval.couponNotice ?? get().couponNotice,
        });
      },

      updateQuantity: (key, nextQty) => {
        const current = get().items;
        const target = current.find((item) => item.key === key);
        if (!target) return;

        const product = PRODUCT_MAP[target.productId];
        if (!product) return;

        // Ignore invalid or negative numbers; clamp to [1, stockPerSize]
        const sanitized = Math.floor(nextQty);
        if (!Number.isFinite(sanitized) || sanitized < 1) {
          return;
        }
        const clamped = Math.min(product.stockPerSize, sanitized);
        if (clamped === target.quantity) return;

        const nextItems = current.map((item) =>
          item.key === key ? { ...item, quantity: clamped } : item
        );
        const reval = getRevalidatedCouponState(
          nextItems,
          get().appliedCouponCode
        );

        set({
          items: nextItems,
          appliedCouponCode: reval.appliedCouponCode,
          couponNotice: reval.couponNotice ?? (reval.appliedCouponCode ? null : get().couponNotice),
        });
      },

      updateVariant: (key, nextSize) => {
        const current = get().items;
        const target = current.find((item) => item.key === key);
        if (!target) return { ok: false, reason: "Item not found in bag." };
        if (target.size === nextSize) return { ok: true };

        const product = PRODUCT_MAP[target.productId];
        if (!product || !product.sizes.includes(nextSize)) {
          return { ok: false, reason: "Selected size is unavailable." };
        }

        const nextKey = makeBagKey(target.productId, nextSize);
        const existingMatch = current.find((item) => item.key === nextKey);

        let nextItems: BagItem[];
        if (existingMatch) {
          // Merge quantities into the existing variant entry, clamped to stock limit
          const mergedQty = Math.min(
            product.stockPerSize,
            existingMatch.quantity + target.quantity
          );
          nextItems = current
            .filter((item) => item.key !== key)
            .map((item) =>
              item.key === nextKey ? { ...item, quantity: mergedQty } : item
            );
        } else {
          nextItems = current.map((item) =>
            item.key === key ? { ...item, key: nextKey, size: nextSize } : item
          );
        }

        const reval = getRevalidatedCouponState(
          nextItems,
          get().appliedCouponCode
        );
        set({
          items: nextItems,
          appliedCouponCode: reval.appliedCouponCode,
          couponNotice: reval.couponNotice ?? get().couponNotice,
        });
        return { ok: true };
      },

      applyCoupon: (coupon) => {
        set({
          appliedCouponCode: coupon.code.toUpperCase(),
          couponNotice: null,
        });
      },

      removeCoupon: () => {
        set({ appliedCouponCode: null, couponNotice: null });
      },

      setCouponNotice: (notice) => {
        set({ couponNotice: notice });
      },

      revalidateCoupon: () => {
        const { items, appliedCouponCode } = get();
        const reval = getRevalidatedCouponState(items, appliedCouponCode);
        if (reval.appliedCouponCode !== appliedCouponCode) {
          set({
            appliedCouponCode: reval.appliedCouponCode,
            couponNotice: reval.couponNotice,
          });
        }
      },

      clearBag: () => {
        set({ items: [], appliedCouponCode: null, couponNotice: null });
      },
    }),
    {
      name: "soleform-bag-v1",
      storage: createJSONStorage(() => localStorage),
      // Persist only source state: bag items and coupon code (never derived totals)
      partialize: (state) => ({
        items: state.items,
        appliedCouponCode: state.appliedCouponCode,
      }),
    }
  )
);

/**
 * Helper selector to resolve the active Coupon object from its persisted code.
 */
export function getAppliedCoupon(code: string | null): Coupon | null {
  if (!code) return null;
  return COUPON_BY_CODE[code.toUpperCase()] ?? null;
}
