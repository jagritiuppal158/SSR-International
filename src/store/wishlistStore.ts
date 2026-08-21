import { create } from 'zustand';
import { Product } from '../types/product';

interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  addItem: (product) => set((state) => {
    if (state.items.find(p => p.id === product.id)) return state;
    return { items: [...state.items, product] };
  }),
  removeItem: (productId) => set((state) => ({
    items: state.items.filter(p => p.id !== productId)
  })),
  isInWishlist: (productId) => {
    return get().items.some(p => p.id === productId);
  },
}));
