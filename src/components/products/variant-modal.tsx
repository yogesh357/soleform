"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import type { Product, ShoeSize } from "@/types";
import { ProductImage } from "@/components/ui/product-image";
import { cn, formatINR, getDiscountPercent } from "@/lib/utils";

interface VariantModalProps {
  product: Product | null;
  onClose: () => void;
  onConfirmAdd: (product: Product, size: ShoeSize) => { ok: boolean; reason?: string };
}

export function VariantModal({
  product,
  onClose,
  onConfirmAdd,
}: VariantModalProps) {
  const [selectedSize, setSelectedSize] = useState<ShoeSize | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  // Focus close button on mount and clear pending auto-close timer on unmount
  useEffect(() => {
    closeBtnRef.current?.focus();
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  // Escape key dismissal and body scroll lock
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const discount = getDiscountPercent(product.mrp, product.price);

  const handleConfirm = () => {
    if (!selectedSize) {
      setError("Please select a shoe size to add this pair.");
      return;
    }
    const result = onConfirmAdd(product, selectedSize);
    if (!result.ok) {
      setError(result.reason ?? "Could not add item to bag.");
      return;
    }
    setError(null);
    setAddedSuccess(true);
    timerRef.current = window.setTimeout(() => {
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 sm:items-center sm:p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="variant-modal-title"
        className="animate-sf-sheet-up relative w-full max-w-md rounded-t-lg border border-line bg-surface p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:rounded-md sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border border-line bg-product">
              <ProductImage
                src={product.image}
                alt={product.name}
                blendMultiply={product.imageBlendMultiply}
                sizes="80px"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                {product.brand}
              </p>
              <h2
                id="variant-modal-title"
                className="font-display text-lg font-bold leading-tight text-ink"
              >
                {product.name}
              </h2>
              <div className="mt-1 flex items-center gap-2 text-sm">
                <span className="font-semibold tabular-nums text-ink">
                  {formatINR(product.price)}
                </span>
                <span className="text-xs tabular-nums text-muted line-through">
                  {formatINR(product.mrp)}
                </span>
                {discount > 0 && (
                  <span className="text-xs font-semibold text-accent">
                    {discount}% off
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close size selector"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-line text-ink hover:border-ink transition-colors"
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mb-1 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ink">
            Select Size (IND)
          </span>
          <span className="text-xs text-muted">{product.colorway}</span>
        </div>

        <div
          role="radiogroup"
          aria-label="Shoe size"
          className="mt-2.5 grid grid-cols-3 gap-2"
        >
          {product.sizes.map((size) => {
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setSelectedSize(size);
                  setError(null);
                }}
                className={cn(
                  "min-h-[44px] cursor-pointer rounded-sm border text-sm font-medium transition-colors",
                  isSelected
                    ? "border-ink bg-ink text-surface"
                    : "border-line bg-surface text-ink hover:border-ink"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>

        <p className="mt-2 text-[11px] text-muted">
          Up to {product.stockPerSize} pairs available per size.
        </p>

        {error && (
          <p
            role="alert"
            className="mt-3 rounded-sm border border-error/25 bg-error-bg px-3 py-2 text-xs font-medium text-error"
          >
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleConfirm}
          disabled={addedSuccess}
          className={cn(
            "mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm px-4 text-sm font-semibold transition-colors active:scale-[0.99]",
            addedSuccess
              ? "bg-success text-surface"
              : "bg-ink text-surface hover:bg-ink/90"
          )}
        >
          {addedSuccess ? (
            <>
              <Check className="h-4 w-4" strokeWidth={2.5} />
              Added to Bag
            </>
          ) : selectedSize ? (
            `Add ${selectedSize} to Bag · ${formatINR(product.price)}`
          ) : (
            "Select a Size to Add"
          )}
        </button>
      </div>
    </div>
  );
}
