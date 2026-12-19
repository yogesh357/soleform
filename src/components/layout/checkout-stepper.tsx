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

export function CheckoutStepper({ current }: CheckoutStepperProps) {
  const currentIndex = ORDER[current];

  return (
    <nav aria-label="Checkout progress" className="mb-6 sm:mb-8">
      <ol className="flex items-center gap-2 overflow-x-auto pb-1 sm:gap-3">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isNavigable = step.id !== "success" && current !== "success";

          const badge = (
            <span
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border text-[11px] font-semibold tabular-nums",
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
                "text-xs font-medium whitespace-nowrap sm:text-[13px]",
                isCurrent ? "text-ink font-semibold" : isCompleted ? "text-ink" : "text-muted"
              )}
            >
              {step.label}
            </span>
          );

          return (
            <li key={step.id} className="flex items-center gap-2 sm:gap-3">
              {isNavigable && !isCurrent ? (
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  {badge}
                  {label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? "step" : undefined}
                  className="inline-flex items-center gap-2"
                >
                  {badge}
                  {label}
                </span>
              )}

              {index < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px w-6 sm:w-10",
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
