"use client";

import Image from "next/image";
import { useState } from "react";
import { Footprints } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductImageProps {
  src: string;
  alt: string;
  blendMultiply?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Optimized product image with graceful fallback if an asset fails to load.
 */
export function ProductImage({
  src,
  alt,
  blendMultiply = false,
  priority = false,
  sizes = "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw",
  className,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-2 bg-product text-muted",
          className
        )}
      >
        <Footprints className="h-8 w-8 opacity-45" strokeWidth={1.5} />
        <span className="text-[11px] font-medium uppercase tracking-wider">
          Image unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={cn(
        blendMultiply
          ? "object-contain p-0.5 mix-blend-multiply scale-[1.12]"
          : "object-cover",
        className
      )}
    />
  );
}
