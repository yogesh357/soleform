"use client";

import { useMemo, useRef, useState } from "react";
import { RotateCcw, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import type { Product, ProductCategory, ShoeSize, SortOption } from "@/types";
import {
  ALL_CATEGORIES,
  ALL_SIZES,
  MAX_PRODUCT_PRICE,
  MIN_PRODUCT_PRICE,
} from "@/data/products";
import { useBagStore } from "@/store/bag-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn, formatINR, getDiscountPercent } from "@/lib/utils";
import { HeroSection } from "@/components/products/hero-section";
import { ProductCard } from "@/components/products/product-card";
import { VariantModal } from "@/components/products/variant-modal";
import { PageLoader } from "@/components/ui/page-loader";

interface ProductCatalogProps {
  products: Product[];
}

export function ProductCatalog({ products }: ProductCatalogProps) {
  const hydrated = useHydrated();
  const addToBag = useBagStore((s) => s.addToBag);

  const [category, setCategory] = useState<ProductCategory | "All">("All");
  const [selectedSize, setSelectedSize] = useState<ShoeSize | "All">("All");
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRODUCT_PRICE);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");
  const toastTimerRef = useRef<number | null>(null);

  const featuredProduct = products[0];

  const activeFilterCount =
    (category !== "All" ? 1 : 0) +
    (selectedSize !== "All" ? 1 : 0) +
    (maxPrice < MAX_PRODUCT_PRICE ? 1 : 0);

  const filteredAndSorted = useMemo(() => {
    const filtered = products.filter((product) => {
      if (category !== "All" && product.category !== category) return false;
      if (selectedSize !== "All" && !product.sizes.includes(selectedSize)) {
        return false;
      }
      if (product.price > maxPrice) return false;
      return true;
    });

    const sorted = [...filtered];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "discount-desc") {
      sorted.sort(
        (a, b) =>
          getDiscountPercent(b.mrp, b.price) -
          getDiscountPercent(a.mrp, a.price)
      );
    }
    return sorted;
  }, [products, category, selectedSize, maxPrice, sortBy]);

  const clearFilters = () => {
    setCategory("All");
    setSelectedSize("All");
    setMaxPrice(MAX_PRODUCT_PRICE);
    setSortBy("featured");
  };

  const handleConfirmAdd = (product: Product, size: ShoeSize) => {
    const result = addToBag(product.id, size);
    if (result.ok) {
      setRecentlyAddedId(product.id);
      setAnnouncement(`Added ${product.name}, size ${size}, to shopping bag.`);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setRecentlyAddedId(null);
      }, 1500);
    }
    return result;
  };

  if (!hydrated) {
    return <PageLoader label="Loading collection…" />;
  }

  return (
    <div className="w-full">
      {/* Screen-reader live region for bag feedback */}
      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>

      {/* Reference-inspired Editorial Hero Section */}
      {featuredProduct && (
        <HeroSection
          product={featuredProduct}
          onAddToBag={setActiveProduct}
        />
      )}

      {/* Main Catalogue Section */}
      <div
        id="collection"
        className="mx-auto w-full max-w-[1360px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
              The Collection
            </h2>
            <p className="mt-1 text-sm text-muted">
              Explore all silhouettes in Indian sizing (IND 6–11). Click any pair for full specs.
            </p>
          </div>
          <span className="text-xs font-medium tabular-nums text-muted">
            {filteredAndSorted.length}{" "}
            {filteredAndSorted.length === 1 ? "pair" : "pairs"} available
          </span>
        </div>

        {/* Toolbar: Category Tabs, Filter Toggle, Sort Control */}
        <section aria-label="Product filters and sorting" className="mb-6 space-y-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Category Quick Filters */}
            <div
              role="tablist"
              aria-label="Filter by category"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0"
            >
              {(["All", ...ALL_CATEGORIES] as const).map((cat) => {
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "min-h-[40px] shrink-0 cursor-pointer rounded-sm border px-3.5 text-xs font-medium transition-colors whitespace-nowrap sm:text-[13px]",
                      isActive
                        ? "border-ink bg-ink text-surface"
                        : "border-line bg-surface text-ink hover:border-ink"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Right Controls: Filters Toggle + Sort Select */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFiltersOpen((prev) => !prev)}
                aria-expanded={filtersOpen}
                aria-controls="catalog-filter-panel"
                className={cn(
                  "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm border px-3 text-xs font-medium transition-colors whitespace-nowrap sm:text-[13px]",
                  filtersOpen || activeFilterCount > 0
                    ? "border-ink bg-surface text-ink"
                    : "border-line bg-surface text-ink hover:border-ink"
                )}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.8} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-[2px] bg-accent px-1 text-[10px] font-bold text-ink">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="relative flex flex-1 items-center sm:flex-initial">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-muted"
                  strokeWidth={1.8}
                />
                <label htmlFor="sort-products" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[40px] w-full cursor-pointer rounded-sm border border-line bg-surface pl-8 pr-7 text-xs font-medium text-ink transition-colors hover:border-ink sm:w-auto sm:text-[13px]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount-desc">Highest Discount</option>
                </select>
              </div>
            </div>
          </div>

          {/* Expandable Size & Price Filter Panel */}
          {filtersOpen && (
            <div
              id="catalog-filter-panel"
              className="animate-sf-fade-up grid grid-cols-1 gap-5 rounded-md border border-line bg-surface p-4 sm:grid-cols-2 sm:p-5"
            >
              <div>
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-ink">
                  Shoe Size (IND)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(["All", ...ALL_SIZES] as const).map((sz) => {
                    const isActive = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={cn(
                          "min-h-[38px] cursor-pointer rounded-sm border px-3 text-xs font-medium transition-colors",
                          isActive
                            ? "border-ink bg-ink text-surface"
                            : "border-line bg-canvas text-ink hover:border-ink"
                        )}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <label
                    htmlFor="max-price-range"
                    className="text-xs font-semibold uppercase tracking-[0.06em] text-ink"
                  >
                    Max Price
                  </label>
                  <span className="text-xs font-semibold tabular-nums text-ink">
                    Up to {formatINR(maxPrice)}
                  </span>
                </div>
                <input
                  id="max-price-range"
                  type="range"
                  min={MIN_PRODUCT_PRICE}
                  max={MAX_PRODUCT_PRICE}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="sf-range mt-2 w-full cursor-pointer"
                />
                <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums text-muted">
                  <span>{formatINR(MIN_PRODUCT_PRICE)}</span>
                  <span>{formatINR(MAX_PRODUCT_PRICE)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Active count + Clear Filters */}
          <div className="flex items-center justify-between text-xs text-muted">
            <p className="tabular-nums">
              Showing{" "}
              <strong className="font-semibold text-ink">
                {filteredAndSorted.length}
              </strong>{" "}
              of {products.length} products
            </p>
            {(activeFilterCount > 0 || sortBy !== "featured") && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink transition-colors"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={2} />
                Clear filters
              </button>
            )}
          </div>
        </section>

        {filteredAndSorted.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-md border border-line bg-surface px-6 py-16 text-center">
            <p className="font-display text-lg font-semibold text-ink">
              No footwear matches your filters
            </p>
            <p className="mt-1.5 max-w-sm text-sm text-muted">
              Try choosing a different category, Indian shoe size, or expanding your maximum price range.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm bg-ink px-5 text-sm font-semibold text-surface hover:bg-ink/90 transition-colors"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
              Reset Filters
            </button>
          </div>
        ) : (
          <section
            aria-label="Footwear collection"
            className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5"
          >
            {filteredAndSorted.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                priority={index < 4}
                recentlyAdded={recentlyAddedId === product.id}
                onSelectProduct={setActiveProduct}
              />
            ))}
          </section>
        )}
      </div>

      {/* Size Variant Selection Modal / Bottom Sheet */}
      {activeProduct && (
        <VariantModal
          key={activeProduct.id}
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onConfirmAdd={handleConfirmAdd}
        />
      )}
    </div>
  );
}
