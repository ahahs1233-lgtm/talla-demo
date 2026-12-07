export type ProductCategory = 'women' | 'men' | 'accessories';

export type ProductSize = 'S' | 'M' | 'L' | 'XL';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type OrderStatus = 'قيد المراجعة' | 'تم التجهيز' | 'تم التوصيل';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: string;
  description: string;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: ProductSize;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  region: string;
  phone: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface FlyingItem {
  id: number;
  image: string;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
}

export type AppView =
  | { type: 'home' }
  | { type: 'shop'; category?: ProductCategory | 'all' }
  | { type: 'product'; productId: string }
  | { type: 'admin' };
