"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Address, OrderSnapshot } from "@/types";
import { INITIAL_ADDRESSES } from "@/data/addresses";

interface OrderState {
  addresses: Address[];
  selectedAddressId: string | null;
  lastOrder: OrderSnapshot | null;
  addAddress: (address: Omit<Address, "id">) => Address;
  selectAddress: (id: string) => void;
  setLastOrder: (order: OrderSnapshot) => void;
  clearLastOrder: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      addresses: INITIAL_ADDRESSES,
      selectedAddressId: INITIAL_ADDRESSES[0]?.id ?? null,
      lastOrder: null,

      addAddress: (input) => {
        const newAddress: Address = {
          ...input,
          id: `addr-${Date.now()}`,
        };
        set({
          addresses: [newAddress, ...get().addresses],
          selectedAddressId: newAddress.id,
        });
        return newAddress;
      },

      selectAddress: (id) => {
        const exists = get().addresses.some((a) => a.id === id);
        if (exists) {
          set({ selectedAddressId: id });
        }
      },

      setLastOrder: (order) => {
        // OrderSnapshot intentionally excludes any sensitive payment details
        set({ lastOrder: order });
      },

      clearLastOrder: () => {
        set({ lastOrder: null });
      },
    }),
    {
      name: "soleform-order-v1",
      storage: createJSONStorage(() => localStorage),
      // Never persist sensitive card/CVV/UPI data — only mock addresses and order snapshot
      partialize: (state) => ({
        addresses: state.addresses,
        selectedAddressId: state.selectedAddressId,
        lastOrder: state.lastOrder,
      }),
    }
  )
);
