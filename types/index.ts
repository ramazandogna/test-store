export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface EventLog {
  id: string;
  timestamp: string;
  type: 'firebase' | 'adjust' | 'meta';
  status: 'success' | 'blocked';
  message: string;
}

export type Screen = 'store' | 'product-detail' | 'cart' | 'checkout' | 'cmp' | 'settings';
