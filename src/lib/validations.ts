import { z } from "zod";
import type { CardNetwork } from "@/types";

export const addressSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Enter a full name (at least 2 characters).")
    .max(80, "Full name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  addressLine: z
    .string()
    .trim()
    .min(6, "Enter house/flat number, street, and locality.")
    .max(180, "Address line is too long."),
  city: z
    .string()
    .trim()
    .min(2, "Enter a valid city name.")
    .max(60, "City name is too long."),
  state: z.string().trim().min(2, "Select a state."),
  pinCode: z
    .string()
    .trim()
    .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit Indian PIN code."),
});

export type AddressFormValues = z.infer<typeof addressSchema>;

/**
 * Validate UPI ID format: local handle + '@' + bank handle (e.g., name@okaxis).
 */
export function validateUpiId(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "Enter your UPI ID or select a UPI app.";
  const upiRegex = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/;
  if (!upiRegex.test(value)) {
    return "Enter a valid UPI ID (e.g. aarav@okaxis).";
  }
  return null;
}

/**
 * Strip all non-digit characters from a card number string.
 */
export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Format card digits into groups of 4 for clean input readability.
 */
export function formatCardNumber(value: string): string {
  const digits = digitsOnly(value).slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

/**
 * Format expiry input as MM/YY.
 */
export function formatExpiryInput(value: string): string {
  const digits = digitsOnly(value).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

/**
 * Luhn checksum validation for credit/debit card numbers.
 */
export function isValidLuhn(cardDigits: string): boolean {
  if (!/^\d{13,19}$/.test(cardDigits)) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = cardDigits.length - 1; i >= 0; i--) {
    let digit = Number(cardDigits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

/**
 * Demonstration prefix-based card network detection.
 * Note: Real-world BIN tables are more granular; this covers common Visa,
 * Mastercard, and RuPay prefixes for demonstration purposes only.
 */
export function detectCardNetwork(value: string): CardNetwork {
  const digits = digitsOnly(value);
  if (!digits) return "Unknown";

  // Visa: starts with 4
  if (/^4/.test(digits)) return "Visa";

  // Mastercard: 51-55 or 2221-2720
  if (/^5[1-5]/.test(digits)) return "Mastercard";
  const prefix4 = Number(digits.slice(0, 4));
  if (digits.length >= 4 && prefix4 >= 2221 && prefix4 <= 2720) {
    return "Mastercard";
  }

  // RuPay: common prefixes 60, 65, 81, 82, 508, 353, 356
  if (/^(60|65|81|82|508|353|356)/.test(digits)) return "RuPay";

  return "Unknown";
}

export interface CardValidationErrors {
  cardholderName?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
}

export interface CardFieldsInput {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

/**
 * Validate card payment fields completely without persisting or logging them.
 */
export function validateCardFields(
  fields: CardFieldsInput,
  now: Date = new Date()
): CardValidationErrors {
  const errors: CardValidationErrors = {};

  const name = fields.cardholderName.trim();
  if (name.length < 2) {
    errors.cardholderName = "Enter the name shown on the card.";
  }

  const numberDigits = digitsOnly(fields.cardNumber);
  if (!numberDigits) {
    errors.cardNumber = "Enter a card number.";
  } else if (numberDigits.length < 13 || numberDigits.length > 19) {
    errors.cardNumber = "Card number must be 13 to 19 digits.";
  } else if (!isValidLuhn(numberDigits)) {
    errors.cardNumber = "Card number failed checksum validation.";
  }

  const expiry = fields.expiry.trim();
  const expiryMatch = /^(\d{2})\/(\d{2})$/.exec(expiry);
  if (!expiryMatch) {
    errors.expiry = "Use MM/YY format.";
  } else {
    const month = Number(expiryMatch[1]);
    const year = 2000 + Number(expiryMatch[2]);
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    if (month < 1 || month > 12) {
      errors.expiry = "Month must be between 01 and 12.";
    } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
      errors.expiry = "This card has expired.";
    }
  }

  const cvvDigits = digitsOnly(fields.cvv);
  if (!/^\d{3,4}$/.test(cvvDigits)) {
    errors.cvv = "Enter a valid 3 or 4-digit CVV.";
  }

  return errors;
}
