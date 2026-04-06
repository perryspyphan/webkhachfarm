// src/store/useCart.ts
'use client'

/**
 * Zustand Shopping Cart Store.
 * Ported from Old Web (output_webban) but optimized with 
 * local storage persistence and TypeScript 5.x safety.
 */

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type { CartItem, Product } from '@/types'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  
  // Actions
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQty: (productId: string, quantity: number) => void
  clear: () => void
  openCart: () => void
  closeCart: () => void
  
  // Derived View Helpers
  total: () => number
  itemCount: () => number
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product) => {
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
              isOpen: true, // Open cart on add
            }
          }
          return {
            items: [...state.items, { ...product, quantity: 1 }],
            isOpen: true,
          }
        })
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        }))
      },

      updateQty: (productId: string, quantity: number) => {
        set((state) => ({
          items: state.items
            .map((i) => (i.id === productId ? { ...i, quantity: Math.max(0, quantity) } : i))
            .filter((i) => i.quantity > 0),
        }))
      },

      clear: () => set({ items: [] }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      total: () => {
        return get().items.reduce((sum, item) => sum + item.sell_price * item.quantity, 0)
      },

      itemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    {
      name: 'shopping-cart-storage',
      storage: createJSONStorage(() => localStorage),
      // Skip persistence for isOpen state
      partialize: (state) => ({ items: state.items }),
    }
  )
)
