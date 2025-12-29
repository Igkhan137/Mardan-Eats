
export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
  RESTAURANT = 'RESTAURANT',
  RIDER = 'RIDER'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  PREPARING = 'PREPARING',
  READY = 'READY',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  status: 'ACTIVE' | 'BLOCKED' | 'PENDING';
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  available: boolean;
}

export interface Review {
  id: string;
  orderId: string;
  restaurantId: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  timestamp: number;
}

export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  cuisine: string;
  image: string;
  rating: number;
  deliveryTime: string;
  status: 'PENDING' | 'APPROVED' | 'BLOCKED';
  menu: MenuItem[];
  revenue: number;
}

export interface Rider {
  id: string;
  name: string;
  status: 'PENDING' | 'APPROVED' | 'BLOCKED';
  isAvailable: boolean;
  earnings: number;
  vehicle: string;
  currentOrderId?: string;
}

export interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  restaurantId: string;
  restaurantName: string;
  riderId?: string;
  items: CartItem[];
  total: number;
  deliveryFee: number;
  tax: number;
  status: OrderStatus;
  timestamp: number;
  address: string;
  paymentMethod: 'COD' | 'ONLINE';
  hasReview?: boolean;
}
