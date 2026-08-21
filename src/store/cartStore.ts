import { create } from 'zustand';
import { CartItem } from '../types/cart';
import { Product } from '../types/product';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (product, size, quantity = 1) => set((state) => {
    const existing = state.items.find(item => item.product.id === product.id && item.size === size);
    if (existing) {
      return {
        items: state.items.map(item => 
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      };
    }
    return { items: [...state.items, { product, quantity, size }] };
  }),
  removeItem: (productId, size) => set((state) => ({
    items: state.items.filter(item => !(item.product.id === productId && item.size === size))
  })),
  updateQuantity: (productId, size, quantity) => set((state) => ({
    items: state.items.map(item =>
      item.product.id === productId && item.size === size ? { ...item, quantity } : item
    )
  })),
  clearCart: () => set({ items: [] }),
}));
