"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/lib/types";

interface CartState {
  items: CartItem[];
  drawerOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, color: string, size: string) => void;
  setQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
}

function key(item: Pick<CartItem, "productId" | "color" | "size">) {
  return `${item.productId}:${item.color}:${item.size}`;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      drawerOpen: false,
      addItem: (item) =>
        set((state) => {
          const found = state.items.find((current) => key(current) === key(item));
          if (found) {
            return {
              items: state.items.map((current) =>
                key(current) === key(item)
                  ? { ...current, quantity: Math.min(10, current.quantity + item.quantity) }
                  : current
              ),
              drawerOpen: true
            };
          }
          return { items: [...state.items, item], drawerOpen: true };
        }),
      removeItem: (productId, color, size) =>
        set((state) => ({
          items: state.items.filter(
            (item) => key(item) !== key({ productId, color, size })
          )
        })),
      setQuantity: (productId, color, size, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            key(item) === key({ productId, color, size })
              ? { ...item, quantity: Math.max(1, Math.min(10, quantity)) }
              : item
          )
        })),
      clear: () => set({ items: [] }),
      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false })
    }),
    {
      name: "icant-cart",
      partialize: (state) => ({ items: state.items })
    }
  )
);
