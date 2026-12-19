const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/**
 * Format whole rupees using Indian numbering system (e.g., ₹1,299, ₹1,25,000).
 */
export function formatINR(rupees: number): string {
  const safe = Number.isFinite(rupees) ? Math.round(rupees) : 0;
  return inrFormatter.format(safe);
}

/**
 * Format integer paise into rounded whole-rupee INR display string.
 */
export function formatPaiseINR(paise: number): string {
  return formatINR(Math.round(paise / 100));
}

/**
 * Calculate dynamic discount percentage from original MRP and selling price.
 */
export function getDiscountPercent(mrp: number, price: number): number {
  if (mrp <= 0 || price >= mrp) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

/**
 * Format a compact ISO timestamp into a readable IST-friendly string.
 */
export function formatOrderDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

/**
 * Generate a readable order ID, e.g. SF-20261220-4821.
 */
export function generateOrderId(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `SF-${y}${m}${d}-${rand}`;
}

/**
 * Compute estimated delivery window: 3 to 5 days from order date.
 */
export function getEstimatedDeliveryRange(date: Date = new Date()): string {
  const start = new Date(date);
  start.setDate(start.getDate() + 3);
  const end = new Date(date);
  end.setDate(end.getDate() + 5);

  const fmt = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
  });
  return `${fmt.format(start)} – ${fmt.format(end)}`;
}

/**
 * Compose conditional class names cleanly without external dependency.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
