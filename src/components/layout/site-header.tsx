"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Tag } from "lucide-react";
import { useBagStore } from "@/store/bag-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const items = useBagStore((s) => s.items);
  const itemCount = hydrated
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display flex items-center gap-2 text-lg font-bold tracking-[-0.04em] text-ink sm:text-xl whitespace-nowrap"
          aria-label="SOLEFORM Home"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-[2px] bg-accent"
          />
          <span>SOLEFORM</span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className={cn(
              "inline-flex min-h-[40px] items-center px-3 text-sm font-medium transition-colors rounded-sm whitespace-nowrap",
              pathname === "/"
                ? "text-ink underline decoration-2 decoration-accent underline-offset-[6px]"
                : "text-muted hover:text-ink"
            )}
          >
            Shop
          </Link>

          <Link
            href="/coupons"
            className={cn(
              "hidden sm:inline-flex min-h-[40px] items-center gap-1.5 px-3 text-sm font-medium transition-colors rounded-sm whitespace-nowrap",
              pathname === "/coupons"
                ? "text-ink underline decoration-2 decoration-accent underline-offset-[6px]"
                : "text-muted hover:text-ink"
            )}
          >
            <Tag className="h-3.5 w-3.5" strokeWidth={1.8} />
            Offers
          </Link>

          <Link
            href="/bag"
            aria-label={`Shopping bag with ${itemCount} ${
              itemCount === 1 ? "item" : "items"
            }`}
            className={cn(
              "ml-1 inline-flex min-h-[40px] items-center gap-2 rounded-sm border px-3 text-sm font-medium transition-colors whitespace-nowrap",
              pathname === "/bag" || pathname === "/checkout"
                ? "border-ink bg-ink text-surface"
                : "border-line bg-surface text-ink hover:border-ink"
            )}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
            <span className="hidden xs:inline sm:inline">Bag</span>
            <span
              key={itemCount}
              aria-live="polite"
              className={cn(
                "inline-flex h-5 min-w-[20px] items-center justify-center rounded-[2px] px-1 text-[11px] font-semibold tabular-nums",
                itemCount > 0
                  ? "animate-sf-pop bg-accent text-ink"
                  : pathname === "/bag" || pathname === "/checkout"
                    ? "bg-surface/20 text-surface"
                    : "bg-product text-muted"
              )}
            >
              {itemCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
