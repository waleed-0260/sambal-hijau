"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/data/menu";

export type CartLine = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const SERVICE_CHARGE_RATE = 0.05;

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  addItem: (item: MenuItem, quantity?: number) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((line) => line.id === item.id);
          if (existing) {
            return {
              lines: state.lines.map((line) =>
                line.id === item.id
                  ? { ...line, quantity: line.quantity + quantity }
                  : line
              ),
            };
          }
          return {
            lines: [
              ...state.lines,
              {
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity,
              },
            ],
          };
        }),
      removeItem: (id) =>
        set((state) => ({ lines: state.lines.filter((line) => line.id !== id) })),
      setQuantity: (id, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((line) => line.id !== id)
              : state.lines.map((line) =>
                  line.id === id ? { ...line, quantity } : line
                ),
        })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: "sambal-hijau-cart",
      partialize: (state) => ({ lines: state.lines }),
    }
  )
);

export function cartTotals(lines: CartLine[]) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const serviceCharge = subtotal * SERVICE_CHARGE_RATE;
  const total = subtotal + serviceCharge;
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  return { subtotal, serviceCharge, total, itemCount };
}
