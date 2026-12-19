"use client";

import { Check, Plus } from "lucide-react";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ui/product-image";
import { cn, formatINR, getDiscountPercent } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  recentlyAdded?: boolean;
  onSelectProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  priority = false,
  recentlyAdded = false,
  onSelectProduct,
}: ProductCardProps) {
  const discount = getDiscountPercent(product.mrp, product.price);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface transition-colors hover:border-ink/40">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-line bg-product">
        <ProductImage
          src={product.image}
          alt={`${product.brand} ${product.name} in ${product.colorway}`}
          blendMultiply={product.imageBlendMultiply}
          priority={priority}
        />
        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 rounded-[2px] bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.04em] text-ink tabular-nums sm:text-[11px]">
            -{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-muted sm:text-[11px]">
            {product.brand}
          </span>
          <span className="hidden text-[10px] font-medium text-muted sm:inline">
            {product.category}
          </span>
        </div>

        <h3 className="font-display mt-1 text-sm font-semibold leading-snug text-ink sm:text-[15px]">
          {product.name}
        </h3>

        <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
          {product.colorway}
        </p>

        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm font-bold tabular-nums text-ink sm:text-base">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-[11px] tabular-nums text-muted line-through sm:text-xs">
                {formatINR(product.mrp)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className={cn(
              "mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-sm border px-3 text-xs font-semibold transition-colors active:scale-[0.99] sm:text-[13px]",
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
                <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
