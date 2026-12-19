"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Ruler,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import type { Product, ShoeSize } from "@/types";
import { INDIAN_SIZE_GUIDE } from "@/data/products";
import { useBagStore } from "@/store/bag-store";
import { cn, formatINR, getDiscountPercent } from "@/lib/utils";
import { ProductImage } from "@/components/ui/product-image";
import { ProductCard } from "@/components/products/product-card";
import { VariantModal } from "@/components/products/variant-modal";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const addToBag = useBagStore((s) => s.addToBag);

  const [selectedSize, setSelectedSize] = useState<ShoeSize | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const discount = getDiscountPercent(product.mrp, product.price);

  const handleAdd = () => {
    if (!selectedSize) {
      setError("Please select an Indian shoe size before adding to bag.");
      return;
    }
    const result = addToBag(product.id, selectedSize);
    if (!result.ok) {
      setError(result.reason ?? "Could not add this size to your bag.");
      return;
    }
    setError(null);
    setAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setAdded(false);
    }, 1800);
  };

  const handleQuickAddConfirm = (item: Product, size: ShoeSize) => {
    const result = addToBag(item.id, size);
    if (result.ok) {
      setRecentlyAddedId(item.id);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setRecentlyAddedId(null);
      }, 1500);
    }
    return result;
  };

  return (
    <div className="mx-auto w-full max-w-[1360px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Breadcrumb Back Navigation */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink sm:text-[13px]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
          Back to Collection
        </Link>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          SKU: {product.sku}
        </span>
      </div>

      {/* Main Two-Column Product Showcase */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left: Large Studio Image */}
        <div className="animate-sf-fade-up lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-product">
            <ProductImage
              src={product.image}
              alt={`${product.brand} ${product.name} in ${product.colorway}`}
              blendMultiply={product.imageBlendMultiply}
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="transition-transform duration-500 ease-out hover:scale-[1.04]"
            />
            {discount > 0 && (
              <span className="absolute top-3.5 left-3.5 rounded-[2px] bg-accent px-2.5 py-1 text-xs font-bold uppercase tracking-[0.04em] text-ink tabular-nums">
                -{discount}% OFF
              </span>
            )}
          </div>

          {/* Materials & Care Specs Grid */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-line bg-surface p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
                Upper
              </p>
              <p className="mt-1 text-xs leading-relaxed font-medium text-ink">
                {product.materials.upper}
              </p>
            </div>
            <div className="rounded-md border border-line bg-surface p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
                Outsole
              </p>
              <p className="mt-1 text-xs leading-relaxed font-medium text-ink">
                {product.materials.sole}
              </p>
            </div>
            <div className="rounded-md border border-line bg-surface p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
                Weight
              </p>
              <p className="mt-1 text-xs leading-relaxed font-medium text-ink">
                {product.weight}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Details, Indian Size Selector, Add to Bag */}
        <div
          className="animate-sf-fade-up space-y-6 lg:sticky lg:top-24 lg:col-span-5"
          style={{ animationDelay: "80ms" }}
        >
          <div className="border-b border-line pb-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
            </div>

            <h1 className="font-display mt-2 text-3xl font-bold leading-tight tracking-[-0.03em] text-ink sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-1 text-sm text-muted">{product.colorway}</p>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-bold tabular-nums text-ink">
                {formatINR(product.price)}
              </span>
              {product.mrp > product.price && (
                <span className="text-base tabular-nums text-muted line-through">
                  {formatINR(product.mrp)}
                </span>
              )}
              {discount > 0 && (
                <span className="text-xs font-semibold text-success">
                  Save {formatINR(product.mrp - product.price)}
                </span>
              )}
            </div>
            <p className="mt-1 text-[11px] text-muted">
              Inclusive of all taxes · Free delivery above ₹999
            </p>
          </div>

          <p className="text-sm leading-relaxed text-ink/85">
            {product.longDescription}
          </p>

          {/* Indian Size Selector */}
          <div>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                Select Size (Indian)
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
              >
                <Ruler className="h-3.5 w-3.5" strokeWidth={1.8} />
                Size Guide
              </button>
            </div>

            <div
              role="radiogroup"
              aria-label="Indian shoe size"
              className="grid grid-cols-3 gap-2"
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
                      "min-h-[46px] cursor-pointer rounded-sm border text-sm font-medium transition-all duration-150 active:scale-[0.98]",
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

            <p className="mt-2 text-xs text-muted">
              {product.fitNote} ({product.stockPerSize} pairs left per size)
            </p>

            {/* Expandable Indian Size Guide Table */}
            {showSizeGuide && (
              <div className="animate-sf-fade-up mt-3 rounded-sm border border-line bg-surface p-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink">
                    Indian Size Chart (Foot Length)
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide(false)}
                    aria-label="Close size guide"
                    className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm text-muted hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-line text-[11px] text-muted">
                      <th className="py-1.5 font-medium">IND</th>
                      <th className="py-1.5 font-medium">EU</th>
                      <th className="py-1.5 font-medium">Foot Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line tabular-nums">
                    {INDIAN_SIZE_GUIDE.map((row) => (
                      <tr key={row.ind}>
                        <td className="py-1.5 font-semibold text-ink">{row.ind}</td>
                        <td className="py-1.5 text-muted">{row.eu}</td>
                        <td className="py-1.5 text-muted">{row.cm} cm</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="mt-3 rounded-sm border border-error/25 bg-error-bg px-3 py-2 text-xs font-medium text-error"
              >
                {error}
              </p>
            )}
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={handleAdd}
              className={cn(
                "inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm px-6 text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
                added
                  ? "bg-success text-surface"
                  : "bg-ink text-surface hover:bg-ink/90"
              )}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2.4} />
                  Added {selectedSize} to Bag
                </>
              ) : selectedSize ? (
                `Add ${selectedSize} to Bag · ${formatINR(product.price)}`
              ) : (
                "Add to Bag"
              )}
            </button>

            <Link
              href="/bag"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-line bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              View Bag
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>

          {/* Highlights & Care */}
          <div className="space-y-4 rounded-md border border-line bg-surface p-4 sm:p-5">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                Highlights
              </h2>
              <ul className="mt-2 space-y-1.5 text-xs text-muted">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-3.5 text-xs text-muted">
              <p>
                <strong className="font-semibold text-ink">Lining:</strong>{" "}
                {product.materials.lining}
              </p>
              <p className="mt-1">
                <strong className="font-semibold text-ink">Care:</strong>{" "}
                {product.care}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-line pt-3.5 text-[11px] font-medium text-ink">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-muted" strokeWidth={1.8} />
                Free delivery over ₹999
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-muted" strokeWidth={1.8} />
                Demo checkout only
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mt-14 border-t border-line pt-10"
        >
          <div className="mb-5 flex items-end justify-between gap-2">
            <h2
              id="related-heading"
              className="font-display text-2xl font-bold tracking-[-0.03em] text-ink"
            >
              More to Rotate
            </h2>
            <Link
              href="/"
              className="text-xs font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              View all pairs
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-5">
            {relatedProducts.map((item, idx) => (
              <ProductCard
                key={item.id}
                product={item}
                index={idx}
                recentlyAdded={recentlyAddedId === item.id}
                onSelectProduct={setQuickAddProduct}
              />
            ))}
          </div>
        </section>
      )}

      {quickAddProduct && (
        <VariantModal
          key={quickAddProduct.id}
          product={quickAddProduct}
          onClose={() => setQuickAddProduct(null)}
          onConfirmAdd={handleQuickAddConfirm}
        />
      )}
    </div>
  );
}
