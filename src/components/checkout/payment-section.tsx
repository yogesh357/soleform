"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Banknote,
  Building2,
  CreditCard,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { CardNetwork, PaymentMethod, UpiApp } from "@/types";
import { BANKS } from "@/data/banks";
import {
  detectCardNetwork,
  formatCardNumber,
  formatExpiryInput,
  type CardFieldsInput,
  type CardValidationErrors,
} from "@/lib/validations";
import { COD_MAX_AMOUNT_RUPEES } from "@/lib/pricing";
import { cn, formatINR } from "@/lib/utils";

const UPI_APPS: UpiApp[] = ["Google Pay", "PhonePe", "Paytm"];

export interface PaymentSelectionProps {
  method: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
  // UPI
  upiMode: "app" | "id";
  onUpiModeChange: (mode: "app" | "id") => void;
  selectedUpiApp: UpiApp | null;
  onSelectUpiApp: (app: UpiApp) => void;
  upiId: string;
  onUpiIdChange: (value: string) => void;
  upiError: string | null;
  // Card (ephemeral in React state only — never persisted)
  cardFields: CardFieldsInput;
  onCardFieldChange: (field: keyof CardFieldsInput, value: string) => void;
  cardErrors: CardValidationErrors;
  cardTouched: Partial<Record<keyof CardFieldsInput, boolean>>;
  onCardFieldBlur: (field: keyof CardFieldsInput) => void;
  // Net Banking
  selectedBankCode: string;
  onSelectBankCode: (code: string) => void;
  // COD
  isCodEligible: boolean;
  amountPayable: number;
}

export function PaymentSection({
  method,
  onMethodChange,
  upiMode,
  onUpiModeChange,
  selectedUpiApp,
  onSelectUpiApp,
  upiId,
  onUpiIdChange,
  upiError,
  cardFields,
  onCardFieldChange,
  cardErrors,
  cardTouched,
  onCardFieldBlur,
  selectedBankCode,
  onSelectBankCode,
  isCodEligible,
  amountPayable,
}: PaymentSelectionProps) {
  const [bankFilter, setBankFilter] = useState("");
  const cardNetwork: CardNetwork = detectCardNetwork(cardFields.cardNumber);
  const popularBanks = useMemo(() => BANKS.filter((b) => b.popular), []);
  const filteredBanks = useMemo(() => {
    const q = bankFilter.trim().toLowerCase();
    if (!q) return BANKS;
    return BANKS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) || b.code.toLowerCase().includes(q)
    );
  }, [bankFilter]);

  const paymentOptions: Array<{
    id: PaymentMethod;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    disabled?: boolean;
  }> = [
    {
      id: "upi",
      title: "UPI",
      subtitle: "Google Pay, PhonePe, Paytm or UPI ID",
      icon: <Smartphone className="h-4 w-4" strokeWidth={1.8} />,
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      subtitle: "Visa, Mastercard, RuPay (mock only)",
      icon: <CreditCard className="h-4 w-4" strokeWidth={1.8} />,
    },
    {
      id: "netbanking",
      title: "Net Banking",
      subtitle: "All major Indian banks (simulated)",
      icon: <Building2 className="h-4 w-4" strokeWidth={1.8} />,
    },
    {
      id: "cod",
      title: "Cash on Delivery",
      subtitle: isCodEligible
        ? "Pay when your order arrives"
        : `Unavailable for orders of ${formatINR(COD_MAX_AMOUNT_RUPEES)} or more`,
      icon: <Banknote className="h-4 w-4" strokeWidth={1.8} />,
      disabled: !isCodEligible,
    },
  ];

  return (
    <section
      aria-labelledby="payment-method-heading"
      className="rounded-md border border-line bg-surface p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-ink" strokeWidth={1.8} />
          <h2
            id="payment-method-heading"
            className="font-display text-lg font-bold text-ink"
          >
            Payment Method
          </h2>
        </div>
        <span className="rounded-[2px] border border-line bg-canvas px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted">
          Demo Checkout
        </span>
      </div>

      {/* Prominent Demo Safety Notice */}
      <div className="mb-4 flex items-start gap-2.5 rounded-sm border border-warning/30 bg-warning-bg px-3.5 py-2.5 text-xs text-warning">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
        <p>
          <strong>Demonstration checkout only.</strong> Do not enter real card
          numbers, CVVs, or banking credentials. No payment details are stored.
        </p>
      </div>

      <div className="space-y-3" role="radiogroup" aria-label="Payment method">
        {paymentOptions.map((opt) => {
          const isSelected = method === opt.id;
          return (
            <div
              key={opt.id}
              className={cn(
                "overflow-hidden rounded-sm border transition-colors",
                isSelected
                  ? "border-ink bg-surface"
                  : opt.disabled
                    ? "border-line bg-canvas opacity-70"
                    : "border-line bg-surface hover:border-ink/50"
              )}
            >
              <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={opt.disabled}
                onClick={() => onMethodChange(opt.id)}
                className={cn(
                  "flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3 text-left",
                  opt.disabled ? "cursor-not-allowed" : "cursor-pointer"
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border",
                      isSelected
                        ? "border-ink bg-ink text-surface"
                        : "border-line bg-canvas text-ink"
                    )}
                  >
                    {opt.icon}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{opt.title}</p>
                    <p
                      className={cn(
                        "text-xs",
                        opt.disabled ? "font-medium text-error" : "text-muted"
                      )}
                    >
                      {opt.subtitle}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                    isSelected ? "border-ink" : "border-muted/60"
                  )}
                >
                  {isSelected && (
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  )}
                </span>
              </button>

              {/* Expanded Details: UPI */}
              {isSelected && opt.id === "upi" && (
                <div className="border-t border-line bg-canvas p-4 space-y-4">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onUpiModeChange("app")}
                      className={cn(
                        "min-h-[38px] flex-1 rounded-sm border text-xs font-semibold transition-colors",
                        upiMode === "app"
                          ? "border-ink bg-ink text-surface"
                          : "border-line bg-surface text-ink hover:border-ink"
                      )}
                    >
                      Select UPI App
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpiModeChange("id")}
                      className={cn(
                        "min-h-[38px] flex-1 rounded-sm border text-xs font-semibold transition-colors",
                        upiMode === "id"
                          ? "border-ink bg-ink text-surface"
                          : "border-line bg-surface text-ink hover:border-ink"
                      )}
                    >
                      Enter UPI ID
                    </button>
                  </div>

                  {upiMode === "app" ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {UPI_APPS.map((app) => {
                        const active = selectedUpiApp === app;
                        return (
                          <button
                            key={app}
                            type="button"
                            onClick={() => onSelectUpiApp(app)}
                            className={cn(
                              "min-h-[44px] rounded-sm border px-3 text-xs font-semibold transition-colors",
                              active
                                ? "border-ink bg-surface text-ink ring-1 ring-ink"
                                : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
                            )}
                          >
                            {app}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="upi-id-input"
                        className="mb-1.5 block text-xs font-medium text-ink"
                      >
                        UPI ID (e.g. aarav@okaxis)
                      </label>
                      <input
                        id="upi-id-input"
                        type="text"
                        autoComplete="off"
                        value={upiId}
                        onChange={(e) => onUpiIdChange(e.target.value)}
                        placeholder="name@bank"
                        className={cn(
                          "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm text-ink",
                          upiError && upiId.trim().length > 0
                            ? "border-error"
                            : "border-line focus:border-ink"
                        )}
                        aria-invalid={Boolean(upiError && upiId.trim().length > 0)}
                      />
                      {upiError && upiId.trim().length > 0 && (
                        <p role="alert" className="mt-1 text-xs font-medium text-error">
                          {upiError}
                        </p>
                      )}
                    </div>
                  )}
                  <p className="text-[11px] text-muted">
                    Simulated payment — no external UPI app will be opened.
                  </p>
                </div>
              )}

              {/* Expanded Details: Credit / Debit Card */}
              {isSelected && opt.id === "card" && (
                <div className="border-t border-line bg-canvas p-4 space-y-4">
                  <div>
                    <label
                      htmlFor="card-name"
                      className="mb-1.5 block text-xs font-medium text-ink"
                    >
                      Cardholder Name
                    </label>
                    <input
                      id="card-name"
                      type="text"
                      autoComplete="off"
                      value={cardFields.cardholderName}
                      onChange={(e) =>
                        onCardFieldChange("cardholderName", e.target.value)
                      }
                      onBlur={() => onCardFieldBlur("cardholderName")}
                      placeholder="Aarav Kulkarni"
                      className={cn(
                        "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm text-ink",
                        cardTouched.cardholderName && cardErrors.cardholderName
                          ? "border-error"
                          : "border-line focus:border-ink"
                      )}
                    />
                    {cardTouched.cardholderName && cardErrors.cardholderName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-error">
                        {cardErrors.cardholderName}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="card-number"
                        className="text-xs font-medium text-ink"
                      >
                        Card Number
                      </label>
                      {cardNetwork !== "Unknown" && (
                        <span className="rounded-[2px] border border-ink bg-surface px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
                          {cardNetwork}
                        </span>
                      )}
                    </div>
                    <input
                      id="card-number"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={23}
                      value={cardFields.cardNumber}
                      onChange={(e) =>
                        onCardFieldChange(
                          "cardNumber",
                          formatCardNumber(e.target.value)
                        )
                      }
                      onBlur={() => onCardFieldBlur("cardNumber")}
                      placeholder="4242 4242 4242 4242"
                      className={cn(
                        "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm font-medium tracking-wider tabular-nums text-ink",
                        cardTouched.cardNumber && cardErrors.cardNumber
                          ? "border-error"
                          : "border-line focus:border-ink"
                      )}
                    />
                    {cardTouched.cardNumber && cardErrors.cardNumber && (
                      <p role="alert" className="mt-1 text-xs font-medium text-error">
                        {cardErrors.cardNumber}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="card-expiry"
                        className="mb-1.5 block text-xs font-medium text-ink"
                      >
                        Expiry (MM/YY)
                      </label>
                      <input
                        id="card-expiry"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={5}
                        value={cardFields.expiry}
                        onChange={(e) =>
                          onCardFieldChange(
                            "expiry",
                            formatExpiryInput(e.target.value)
                          )
                        }
                        onBlur={() => onCardFieldBlur("expiry")}
                        placeholder="08/29"
                        className={cn(
                          "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm tabular-nums text-ink",
                          cardTouched.expiry && cardErrors.expiry
                            ? "border-error"
                            : "border-line focus:border-ink"
                        )}
                      />
                      {cardTouched.expiry && cardErrors.expiry && (
                        <p role="alert" className="mt-1 text-xs font-medium text-error">
                          {cardErrors.expiry}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="card-cvv"
                        className="mb-1.5 block text-xs font-medium text-ink"
                      >
                        CVV
                      </label>
                      <input
                        id="card-cvv"
                        type="password"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={4}
                        value={cardFields.cvv}
                        onChange={(e) =>
                          onCardFieldChange(
                            "cvv",
                            e.target.value.replace(/\D/g, "").slice(0, 4)
                          )
                        }
                        onBlur={() => onCardFieldBlur("cvv")}
                        placeholder="123"
                        className={cn(
                          "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm tabular-nums text-ink",
                          cardTouched.cvv && cardErrors.cvv
                            ? "border-error"
                            : "border-line focus:border-ink"
                        )}
                      />
                      {cardTouched.cvv && cardErrors.cvv && (
                        <p role="alert" className="mt-1 text-xs font-medium text-error">
                          {cardErrors.cvv}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] text-muted">
                    Supports Visa, Mastercard & RuPay prefix detection. Demo test card:{" "}
                    <span className="font-mono text-ink">4242 4242 4242 4242</span>
                  </p>
                </div>
              )}

              {/* Expanded Details: Net Banking */}
              {isSelected && opt.id === "netbanking" && (
                <div className="border-t border-line bg-canvas p-4 space-y-4">
                  <div>
                    <p className="mb-2 text-xs font-medium text-ink">
                      Popular Banks
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {popularBanks.map((bank) => {
                        const active = selectedBankCode === bank.code;
                        return (
                          <button
                            key={bank.code}
                            type="button"
                            onClick={() => onSelectBankCode(bank.code)}
                            className={cn(
                              "min-h-[42px] rounded-sm border px-2.5 text-xs font-medium transition-colors text-left truncate",
                              active
                                ? "border-ink bg-surface font-semibold text-ink ring-1 ring-ink"
                                : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
                            )}
                          >
                            {bank.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="bank-search"
                      className="block text-xs font-medium text-ink"
                    >
                      Or select from all banks
                    </label>
                    <input
                      id="bank-search"
                      type="text"
                      value={bankFilter}
                      onChange={(e) => setBankFilter(e.target.value)}
                      placeholder="Filter bank list…"
                      className="min-h-[40px] w-full rounded-sm border border-line bg-surface px-3 text-xs text-ink focus:border-ink"
                    />
                    <select
                      aria-label="Choose a bank"
                      value={selectedBankCode}
                      onChange={(e) => onSelectBankCode(e.target.value)}
                      className="min-h-[42px] w-full rounded-sm border border-line bg-surface px-3 text-sm text-ink focus:border-ink"
                    >
                      <option value="">Select a bank…</option>
                      {filteredBanks.map((bank) => (
                        <option key={bank.code} value={bank.code}>
                          {bank.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Expanded Details: Cash on Delivery */}
              {isSelected && opt.id === "cod" && isCodEligible && (
                <div className="border-t border-line bg-canvas px-4 py-3 text-xs text-muted">
                  Pay <strong className="text-ink tabular-nums">{formatINR(amountPayable)}</strong>{" "}
                  in cash or UPI upon delivery at your doorstep. Available on orders strictly below{" "}
                  {formatINR(COD_MAX_AMOUNT_RUPEES)}.
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isCodEligible && (
        <p className="mt-3 text-xs text-muted">
          Cash on Delivery is disabled because your final payable amount (
          <span className="font-semibold tabular-nums text-ink">
            {formatINR(amountPayable)}
          </span>
          ) is {formatINR(COD_MAX_AMOUNT_RUPEES)} or more.
        </p>
      )}
    </section>
  );
}
