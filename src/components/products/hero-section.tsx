"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      aria-label="SOLEFORM hero"
      className="relative w-full overflow-hidden border-b border-line bg-[#f6ebe1]"
    >
      {/* Subtle warm editorial wash & left-corner botanical shadow hint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#d8c3b2]/35 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f8efe7] via-[#f6ebe1]/90 to-[#f5e7dc]/40"
      />

      {/* Right Full-Bleed Editorial Visual (Desktop) with Seamless Left Fade */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] md:block lg:w-[58%]">
        <div className="animate-sf-hero-shoe relative h-full w-full">
          <Image
            src="/images/hero-sneaker.jpg"
            alt="Minimalist cream and black sneaker perched on a sculpted limestone pedestal"
            fill
            priority
            sizes="(max-width: 1024px) 60vw, 58vw"
            className="object-cover object-left-bottom"
          />
          {/* Seamless left gradient feather into hero canvas */}
          <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#f6ebe1] via-[#f6ebe1]/75 to-transparent lg:w-44" />
        </div>
      </div>

      {/* Foreground Coded Content */}
      <div className="relative z-10 mx-auto flex min-h-[480px] max-w-[1360px] flex-col justify-center px-4 pt-10 pb-10 sm:px-6 sm:pt-12 sm:pb-12 md:min-h-[calc(100dvh-64px)] lg:px-8">
        <div className="max-w-[520px]">
          {/* Eyebrow + Accent Rule */}
          <div
            className="animate-sf-fade-up flex items-center gap-3"
            style={{ animationDelay: "0ms" }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/85 sm:text-xs">
              Premium Footwear
            </span>
            <span
              aria-hidden="true"
              className="h-[1.5px] w-12 bg-[#e86d21] sm:w-16"
            />
          </div>

          {/* Coded Editorial Headline */}
          <h1
            className="animate-sf-fade-up font-display mt-4 text-[42px] font-bold leading-[1.03] tracking-[-0.04em] text-ink sm:text-[54px] lg:text-[66px]"
            style={{ animationDelay: "70ms" }}
          >
            Step Into
            <br />
            Your{" "}
            <em className="not-italic italic text-[#e86d21] pr-1 pb-1">
              Style
            </em>
          </h1>

          {/* Subtext */}
          <p
            className="animate-sf-fade-up mt-4 max-w-[38ch] text-sm leading-relaxed text-[#524943] sm:text-base"
            style={{ animationDelay: "140ms" }}
          >
            Trendy, comfortable and durable footwear for every walk of life.
          </p>

          {/* Coded Action Buttons */}
          <div
            className="animate-sf-fade-up mt-7 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "210ms" }}
          >
            <a
              href="#collection"
              className="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[#e86d21] px-6 text-sm font-semibold text-surface transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d25e17] active:translate-y-0 active:scale-[0.98]"
            >
              Shop Collection
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>

            <Link
              href="/coupons"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-md border border-ink/20 bg-surface/55 px-6 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-surface active:translate-y-0"
            >
              View Offers
            </Link>
          </div>
        </div>

        {/* Mobile Hero Visual (Stacked Cleanly Below Buttons) */}
        <div className="animate-sf-fade-up relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-md border border-[#e3d2c3] md:hidden" style={{ animationDelay: "240ms" }}>
          <Image
            src="/images/hero-sneaker.jpg"
            alt="Minimalist cream and black sneaker perched on a sculpted limestone pedestal"
            fill
            priority
            sizes="94vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
