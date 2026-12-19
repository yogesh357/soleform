"use client";

import Link from "next/link";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ui/product-image";
import { cn, formatINR, getDiscountPercent } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
  priority?: boolean;
  recentlyAdded?: boolean;
  onSelectProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  index = 0,
  priority = false,
  recentlyAdded = false,
  onSelectProduct,
}: ProductCardProps) {
  const discount = getDiscountPercent(product.mrp, product.price);
  const staggerMs = Math.min(index * 45, 360);

  return (
    <article
      className="animate-sf-fade-up group flex h-full cursor-pointer flex-col overflow-hidden rounded-md border border-line bg-surface transition-all duration-300 ease-out hover:-translate-y-1 hover:border-ink/50 hover:shadow-[0_12px_28px_-14px_rgba(23,23,23,0.18)]"
      style={{ animationDelay: `${staggerMs}ms` }}
    >
      <Link
        href={`/products/${product.id}`}
        className="flex flex-1 cursor-pointer flex-col focus-visible:outline-none"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-product">
          <ProductImage
            src={product.image}
            alt={`${product.brand} ${product.name} in ${product.colorway}`}
            blendMultiply={product.imageBlendMultiply}
            priority={priority}
            className={cn(
              "transition-transform duration-500 ease-out",
              product.imageBlendMultiply
                ? "group-hover:scale-[1.18]"
                : "group-hover:scale-[1.07]"
            )}
          />
          {discount > 0 && (
            <span className="absolute top-2.5 left-2.5 rounded-[2px] bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.04em] text-ink tabular-nums sm:text-[11px]">
              -{discount}%
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-3 pb-0 sm:p-4 sm:pb-0">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-muted sm:text-[11px]">
              {product.brand}
            </span>
            <span className="hidden text-[10px] font-medium text-muted sm:inline">
              {product.category}
            </span>
          </div>

          <h3 className="font-display mt-1 text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-ink/80 sm:text-[15px]">
            {product.name}
          </h3>

          <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
            {product.colorway}
          </p>

          <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-3">
            <span className="text-sm font-bold tabular-nums text-ink sm:text-base">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-[11px] tabular-nums text-muted line-through sm:text-xs">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="p-3 pt-3 sm:p-4 sm:pt-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product);
          }}
          className={cn(
            "inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm border px-3 text-xs font-semibold transition-all duration-200 active:scale-[0.98] sm:text-[13px]",
            recentlyAdded
              ? "border-success bg-success text-surface"
              : "border-ink bg-ink text-surface hover:bg-ink/90"
          )}
        >
          {recentlyAdded ? (
            <>
              <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
              Added
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" strokeWidth={2.2} />
              Add to Bag
            </>
          )}
        </button>
      </div>
    </article>
  );
}
