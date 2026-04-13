export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  priceRange: string;
  image: string;
  location: string;
  category: string[];
  isSponsored?: boolean;
  badge?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  restaurantId: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  bgColor: string;
  textColor: string;
}

export interface Reservation {
  restaurantId: string;
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
}

export type OrderType = 'delivery' | 'dine-in' | 'pickup';
