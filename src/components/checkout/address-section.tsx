"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, MapPin, Plus } from "lucide-react";
import type { Address } from "@/types";
import { INDIAN_STATES } from "@/data/addresses";
import { addressSchema, type AddressFormValues } from "@/lib/validations";
import { cn } from "@/lib/utils";

interface AddressSectionProps {

  addresses: Address[];
  selectedAddressId: string | null;

  onSelectAddress: (id: string) => void;
  onAddAddress: (address: Omit<Address, "id">) => void;
}

export function AddressSection({

  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
}: AddressSectionProps) {
  const [showNewForm, setShowNewForm] = useState(addresses.length === 0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },

  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      addressLine: "",
      city: "",
      state: "Maharashtra",
      pinCode: "",
    },
  });


  const onSubmit = (data: AddressFormValues) => {
    onAddAddress(data);
    reset();
    setShowNewForm(false);
  };

  return (

    <section
      aria-labelledby="delivery-address-heading"
      className="rounded-md border border-line bg-surface p-4 sm:p-6"
    >

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-ink" strokeWidth={1.8} />
          <h2
            id="delivery-address-heading"
            className="font-display text-lg font-bold text-ink"
          >
            Delivery Address
          </h2>
        </div>


        <button
          type="button"
          onClick={() => setShowNewForm((prev) => !prev)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-line bg-canvas px-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
          {showNewForm ? "Cancel" : "Add New Address"}
        </button>
      </div>

      {/* Saved Addresses List */}
      {addresses.length > 0 && (
        <div role="radiogroup" aria-label="Saved delivery addresses" className="space-y-2.5">
          {addresses.map((addr) => {
            const isSelected = addr.id === selectedAddressId;
            return (
              <button
                key={addr.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectAddress(addr.id)}
                className={cn(
                  "flex w-full items-start justify-between gap-3 rounded-sm border p-3.5 text-left transition-colors",
                  isSelected
                    ? "border-ink bg-canvas"
                    : "border-line bg-surface hover:border-ink/50"
                )}
              >
                <div className="space-y-0.5 text-sm">
                  <p className="font-semibold text-ink">
                    {addr.fullName}{" "}
                    <span className="ml-1 text-xs font-normal text-muted">
                      · +91 {addr.phone}
                    </span>
                  </p>
                  <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                    {addr.addressLine}, {addr.city}, {addr.state} –{" "}
                    <span className="tabular-nums font-medium text-ink">
                      {addr.pinCode}
                    </span>
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border",
                    isSelected
                      ? "border-ink bg-ink text-surface"
                      : "border-line bg-surface"
                  )}
                >
                  {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Add New Address Form */}
      {showNewForm && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="animate-sf-fade-up mt-4 space-y-4 rounded-sm border border-line bg-canvas p-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink">
            New Delivery Address (Demo Data Only)
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="addr-fullName"
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                Full Name *
              </label>
              <input
                id="addr-fullName"
                type="text"
                autoComplete="name"
                {...register("fullName")}
                className={cn(
                  "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm text-ink",
                  errors.fullName ? "border-error" : "border-line focus:border-ink"
                )}
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs font-medium text-error">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="addr-phone"
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                Mobile Number (10 digits) *
              </label>
              <input
                id="addr-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel-national"
                placeholder="9876543210"
                {...register("phone")}
                className={cn(
                  "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm tabular-nums text-ink",
                  errors.phone ? "border-error" : "border-line focus:border-ink"
                )}
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs font-medium text-error">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="addr-line"
              className="mb-1.5 block text-xs font-medium text-ink"
            >
              Address Line *
            </label>
            <input
              id="addr-line"
              type="text"
              autoComplete="street-address"
              placeholder="House / Flat, Street, Locality"
              {...register("addressLine")}
              className={cn(
                "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm text-ink",
                errors.addressLine ? "border-error" : "border-line focus:border-ink"
              )}
            />
            {errors.addressLine && (
              <p role="alert" className="mt-1 text-xs font-medium text-error">
                {errors.addressLine.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="addr-city"
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                City *
              </label>
              <input
                id="addr-city"
                type="text"
                autoComplete="address-level2"
                {...register("city")}
                className={cn(
                  "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm text-ink",
                  errors.city ? "border-error" : "border-line focus:border-ink"
                )}
              />
              {errors.city && (
                <p role="alert" className="mt-1 text-xs font-medium text-error">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="addr-state"
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                State *
              </label>
              <select
                id="addr-state"
                autoComplete="address-level1"
                {...register("state")}
                className={cn(
                  "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm text-ink",
                  errors.state ? "border-error" : "border-line focus:border-ink"
                )}
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              {errors.state && (
                <p role="alert" className="mt-1 text-xs font-medium text-error">
                  {errors.state.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="addr-pin"
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                PIN Code *
              </label>
              <input
                id="addr-pin"
                type="text"
                inputMode="numeric"
                maxLength={6}
                autoComplete="postal-code"
                placeholder="411045"
                {...register("pinCode")}
                className={cn(
                  "min-h-[42px] w-full rounded-sm border bg-surface px-3 text-sm tabular-nums text-ink",
                  errors.pinCode ? "border-error" : "border-line focus:border-ink"
                )}
              />
              {errors.pinCode && (
                <p role="alert" className="mt-1 text-xs font-medium text-error">
                  {errors.pinCode.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center justify-center rounded-sm bg-ink px-5 text-xs font-semibold text-surface transition-colors hover:bg-ink/90"
          >
            Save & Use Address
          </button>
        </form>
      )}
    </section>
  );
}
