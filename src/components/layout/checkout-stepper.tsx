import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type StepId = "bag" | "coupons" | "checkout" | "success";

const STEPS: Array<{ id: StepId; label: string; href: string }> = [
  { id: "bag", label: "Bag", href: "/bag" },
  { id: "coupons", label: "Coupons", href: "/coupons" },
  { id: "checkout", label: "Checkout", href: "/checkout" },
  { id: "success", label: "Done", href: "/success" },
];

const ORDER: Record<StepId, number> = {
  bag: 0,
  coupons: 1,
  checkout: 2,
  success: 3,
};

interface CheckoutStepperProps {
  current: StepId;
}

/**
 * Fully responsive checkout progress stepper — fits cleanly inside 360px
 * mobile viewports with zero horizontal scrolling.
 */
export function CheckoutStepper({ current }: CheckoutStepperProps) {
  const currentIndex = ORDER[current];

  return (
    <nav aria-label="Checkout progress" className="mb-6 w-full sm:mb-8">
      <ol className="flex w-full items-center justify-between gap-1 sm:w-auto sm:justify-start sm:gap-3">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isNavigable = step.id !== "success" && current !== "success";

          const badge = (
            <span
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border text-[11px] font-semibold tabular-nums transition-colors",
                isCurrent
                  ? "border-ink bg-ink text-surface"
                  : isCompleted
                    ? "border-ink bg-accent text-ink"
                    : "border-line bg-surface text-muted"
              )}
            >
              {isCompleted ? (
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              ) : (
                index + 1
              )}
            </span>
          );

          const label = (
            <span
              className={cn(
                "text-[11px] font-medium leading-tight sm:text-[13px]",
                isCurrent
                  ? "font-semibold text-ink"
                  : isCompleted
                    ? "text-ink"
                    : "text-muted"
              )}
            >
              {step.label}
            </span>
          );

          const content = (
            <span className="inline-flex flex-col items-center gap-1 sm:flex-row sm:gap-2">
              {badge}
              {label}
            </span>
          );

          return (
            <li
              key={step.id}
              className={cn(
                "flex items-center",
                index < STEPS.length - 1 ? "flex-1 sm:flex-initial" : "shrink-0"
              )}
            >
              {isNavigable && !isCurrent ? (
                <Link
                  href={step.href}
                  className="shrink-0 cursor-pointer transition-opacity hover:opacity-80"
                >
                  {content}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  className="shrink-0"
                >
                  {content}
                </span>
              )}

              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "mx-1.5 h-px flex-1 -translate-y-2.5 sm:mx-3 sm:w-10 sm:flex-none sm:translate-y-0",
                    index < currentIndex ? "bg-ink" : "bg-line"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
