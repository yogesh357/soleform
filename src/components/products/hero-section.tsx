"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import type { Product } from "@/types";
import { formatINR, getDiscountPercent } from "@/lib/utils";

interface HeroSectionProps {
  product: Product;
  onAddToBag: (product: Product) => void;
}

export function HeroSection({ product, onAddToBag }: HeroSectionProps) {
  const discount = getDiscountPercent(product.mrp, product.price);

  return (
    <section
      aria-label="Featured release"
      className="relative w-full overflow-hidden border-b border-line bg-canvas"
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-6 px-4 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10 md:grid-cols-12 lg:gap-6 lg:px-8 lg:pt-10 lg:pb-10">
        {/* Left Copy Column */}
        <div className="relative z-10 flex flex-col items-start md:col-span-5">
          <p
            className="animate-sf-fade-up font-display text-sm font-medium uppercase tracking-[0.14em] text-muted sm:text-base"
            style={{ animationDelay: "0ms" }}
          >
            {product.sku} · {product.category}
          </p>

          <h1
            className="animate-sf-fade-up font-display mt-2 text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[62px]"
            style={{ animationDelay: "60ms" }}
          >
            {product.name}
          </h1>

          <div
            className="animate-sf-fade-up mt-4 flex items-baseline gap-3"
            style={{ animationDelay: "120ms" }}
          >
            <span className="font-display text-2xl font-bold tabular-nums text-ink sm:text-[28px]">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-sm tabular-nums text-muted line-through sm:text-base">
                {formatINR(product.mrp)}
              </span>
            )}
            {discount > 0 && (
              <span className="rounded-[2px] bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.04em] text-ink tabular-nums">
                -{discount}%
              </span>
            )}
          </div>

          <p
            className="animate-sf-fade-up mt-4 max-w-[44ch] text-sm leading-relaxed text-muted"
            style={{ animationDelay: "180ms" }}
          >
            {product.description}
          </p>

          <div
            className="animate-sf-fade-up mt-6 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <button
              type="button"
              onClick={() => onAddToBag(product)}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm bg-ink px-6 text-sm font-semibold text-surface transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink/90 active:translate-y-0 active:scale-[0.98]"
            >
              Add to bag
            </button>

            <Link
              href={`/products/${product.id}`}
              className="group inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-line bg-surface px-5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink active:translate-y-0"
            >
              View details
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </div>

        {/* Right Featured Visual + Giant Vertical Accent Numeral */}
        <div className="relative flex items-center justify-center gap-2 sm:gap-4 md:col-span-7 md:justify-end">
          <Link
            href={`/products/${product.id}`}
            aria-label={`View ${product.name} details`}
            className="animate-sf-hero-shoe group relative block aspect-[4/3] w-full max-w-[460px] flex-1 cursor-pointer overflow-hidden rounded-md border border-line/70 bg-product lg:max-w-[510px]"
          >
            <Image
              src={product.image}
              alt={`${product.brand} ${product.name} in ${product.colorway}`}
              fill
              priority
              sizes="(max-width: 768px) 78vw, 510px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </Link>

          {/* Oversized vertical rotated numeral inspired by editorial lookbooks */}
          <span
            aria-hidden="true"
            className="animate-sf-numeral-in pointer-events-none select-none font-display shrink-0 text-[76px] font-bold leading-none tracking-[-0.06em] text-hero-gold sm:text-[118px] lg:text-[152px]"
            style={{ writingMode: "vertical-rl" }}
          >
            001
          </span>
        </div>
      </div>

      {/* Bottom Dark Trust Strip (echoing the reference layout) */}
      <div className="w-full bg-ink text-surface">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-surface/10 px-4 sm:grid-cols-3 sm:divide-y-0 sm:divide-x sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-1.5 py-5 text-center sm:px-6 sm:py-6">
            <Truck className="h-6 w-6 text-surface/90" strokeWidth={1.5} />
            <p className="font-display text-sm font-semibold">Free Delivery</p>
            <p className="max-w-[28ch] text-xs text-surface/65">
              Complimentary shipping on all orders strictly above ₹999.
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5 py-5 text-center sm:px-6 sm:py-6">
            <RefreshCw className="h-6 w-6 text-surface/90" strokeWidth={1.5} />
            <p className="font-display text-sm font-semibold">Indian Sizing</p>
            <p className="max-w-[28ch] text-xs text-surface/65">
              Accurate IND 6–11 fit guide with easy size switches in bag.
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5 py-5 text-center sm:px-6 sm:py-6">
            <ShieldCheck className="h-6 w-6 text-surface/90" strokeWidth={1.5} />
            <p className="font-display text-sm font-semibold">Safe Checkout</p>
            <p className="max-w-[28ch] text-xs text-surface/65">
              Simulated UPI, Cards, Net Banking & COD for safe demo testing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
