import { create } from 'zustand';
import { fetchProductsFromFirestore } from '../services/productService';
import type { Product } from './useCartStore';

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  getProductById: (id: string) => Product | undefined;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      console.log('🔄 Fetching products from Firestore...');
      const products = await fetchProductsFromFirestore();
      console.log(`✅ ${products.length} products loaded successfully`);
      set({ products, loading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch products';
      console.error('❌ Product fetch error:', errorMessage);
      set({ error: errorMessage, loading: false });
    }
  },

  getProductById: (id: string) => {
    return get().products.find((p) => p.id === id);
  },
}));
