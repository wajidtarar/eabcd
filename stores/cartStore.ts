// frontend/stores/cartStore.ts
import { create } from 'zustand';
import { apiFetch } from '@/lib/api';

interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    price: number;
    image_url: string;
  };
}

interface CartState {
  items: CartItem[];
  total_items: number;
  total_price: number;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addItem: (productId: number, quantity?: number) => Promise<void>;
  updateItem: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total_items: 0,
  total_price: 0,
  isLoading: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const data = await apiFetch<any>('/cart/');
      set({
        items: data.items || [],
        total_items: data.total_items || 0,
        total_price: data.total_price || 0,
        isLoading: false,
      });
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      set({ isLoading: false });
    }
  },

  addItem: async (productId: number, quantity: number = 1) => {
    try {
      await apiFetch('/cart/items', {
        method: 'POST',
        body: JSON.stringify({ product_id: productId, quantity }),
      });
      await get().fetchCart(); // Refresh cart
    } catch (error) {
      console.error('Failed to add item:', error);
      throw error;
    }
  },

  updateItem: async (itemId: number, quantity: number) => {
    try {
      await apiFetch(`/cart/items/${itemId}?quantity=${quantity}`, {
        method: 'PATCH',
      });
      await get().fetchCart();
    } catch (error) {
      console.error('Failed to update item:', error);
      throw error;
    }
  },

  removeItem: async (itemId: number) => {
    try {
      await apiFetch(`/cart/items/${itemId}`, {
        method: 'DELETE',
      });
      await get().fetchCart();
    } catch (error) {
      console.error('Failed to remove item:', error);
      throw error;
    }
  },

  clearCart: async () => {
    try {
      await apiFetch('/cart/clear', { method: 'DELETE' });
      await get().fetchCart();
    } catch (error) {
      console.error('Failed to clear cart:', error);
      throw error;
    }
  },
}));