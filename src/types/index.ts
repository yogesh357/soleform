export type ProductCategory = "Lifestyle" | "Running" | "Training" | "Streetwear";

export type ShoeSize = "IND 6" | "IND 7" | "IND 8" | "IND 9" | "IND 10" | "IND 11";

export type SortOption = "featured" | "price-asc" | "price-desc" | "discount-desc";

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: ProductCategory;
  description: string;
  longDescription: string;
  image: string;
  imageBlendMultiply?: boolean;
  mrp: number; // Whole rupees
  price: number; // Whole rupees
  sizes: ShoeSize[];
  colorway: string;
  stockPerSize: number;
  weight: string;
  fitNote: string;
  materials: {
    upper: string;
    sole: string;
    lining: string;
  };
  highlights: string[];
  care: string;
}

export interface BagItem {
  key: string; // `${productId}__${size}`
  productId: string;
  size: ShoeSize;
  quantity: number;
}

export type DiscountType = "flat" | "percentage";

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: DiscountType;
  discountValue: number; // Rupees for flat, % (1-100) for percentage
  maxDiscount?: number; // Cap in whole rupees for percentage coupons
  minOrderAmount: number; // Minimum selling subtotal in whole rupees
  expiryDate: string; // YYYY-MM-DD (inclusive end of day IST)
  terms: string[];
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault?: boolean;
}

export type PaymentMethod = "upi" | "card" | "netbanking" | "cod";

export type UpiApp = "Google Pay" | "PhonePe" | "Paytm";

export type CardNetwork = "Visa" | "Mastercard" | "RuPay" | "Unknown";

export interface Bank {
  code: string;
  name: string;
  popular?: boolean;
}

export interface PricingBreakdown {
  itemCount: number;
  totalMrpPaise: number;
  sellingSubtotalPaise: number;
  productDiscountPaise: number;
  couponDiscountPaise: number;
  deliveryFeePaise: number;
  amountPayablePaise: number;
  totalMrp: number;
  sellingSubtotal: number;
  productDiscount: number;
  couponDiscount: number;
  deliveryFee: number;
  amountPayable: number;
  isFreeDelivery: boolean;
  amountNeededForFreeDelivery: number;
  freeDeliveryProgress: number; // 0 to 100
}

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  brand: string;
  image: string;
  imageBlendMultiply?: boolean;
  size: ShoeSize;
  colorway: string;
  quantity: number;
  unitPrice: number;
  unitMrp: number;
}

export interface OrderSnapshot {
  orderId: string;
  placedAt: string; // ISO string
  estimatedDeliveryRange: string;
  items: OrderItemSnapshot[];
  pricing: PricingBreakdown;
  appliedCouponCode: string | null;
  address: Address;
  paymentMethod: PaymentMethod;
  paymentLabel: string; // Non-sensitive summary, e.g., "UPI (Google Pay)" or "Card (Visa)"
  isCod: boolean;
}
