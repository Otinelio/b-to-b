export interface RestaurantInfo {
  name: string;
  tagline: string;
  whatsapp: string;
  address: string;
  hours: string;
  phones: string[];
  instagram: string;
  facebook: string;
  rating: string;
  delivery_note: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
  unsplash: string;
}

export interface Promo {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  promoPrice: number;
  badgeText: string;
  badgeColor: string;
  unsplash: string;
  active: boolean;
  info: string;
}

export interface CartItem extends MenuItem {
  qty: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'done';

export interface Order {
  id: string;
  tableNumber: string;
  items: CartItem[];
  total: number;
  note: string;
  timestamp: string;
  status: OrderStatus;
}
