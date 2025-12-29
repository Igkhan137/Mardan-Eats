
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Restaurant, Rider, Order, MenuItem, OrderStatus, Review } from './types';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  restaurants: Restaurant[];
  riders: Rider[];
  orders: Order[];
  reviews: Review[];
  updateOrderStatus: (orderId: string, status: OrderStatus, riderId?: string) => void;
  placeOrder: (order: Omit<Order, 'id' | 'timestamp' | 'status'>) => void;
  updateRestaurantStatus: (resId: string, status: 'APPROVED' | 'BLOCKED') => void;
  updateRiderStatus: (riderId: string, status: 'APPROVED' | 'BLOCKED') => void;
  addMenuItem: (resId: string, item: Omit<MenuItem, 'id'>) => void;
  toggleUserStatus: (userId: string) => void;
  addReview: (review: Omit<Review, 'id' | 'timestamp'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([
    { id: 'u1', name: 'John Doe', email: 'john@example.com', role: UserRole.CUSTOMER, status: 'ACTIVE' },
    { id: 'u2', name: 'Admin User', email: 'admin@mardaneats.com', role: UserRole.ADMIN, status: 'ACTIVE' },
  ]);

  const [restaurants, setRestaurants] = useState<Restaurant[]>([
    {
      id: 'res1',
      ownerId: 'u3',
      name: 'Spice Garden',
      cuisine: 'Indian',
      image: 'https://picsum.photos/seed/res1/400/300',
      rating: 4.5,
      deliveryTime: '30-40 min',
      status: 'APPROVED',
      revenue: 1200,
      menu: [
        { id: 'm1', name: 'Butter Chicken', description: 'Creamy tomato gravy chicken', price: 15.99, category: 'Main', image: 'https://picsum.photos/seed/m1/200/200', isVeg: false, available: true },
        { id: 'm2', name: 'Paneer Tikka', description: 'Grilled cottage cheese', price: 12.99, category: 'Appetizer', image: 'https://picsum.photos/seed/m2/200/200', isVeg: true, available: true }
      ]
    },
    {
      id: 'res2',
      ownerId: 'u4',
      name: 'Burger King',
      cuisine: 'Fast Food',
      image: 'https://picsum.photos/seed/res2/400/300',
      rating: 4.2,
      deliveryTime: '20-25 min',
      status: 'APPROVED',
      revenue: 850,
      menu: [
        { id: 'm3', name: 'Whopper', description: 'Classic beef burger', price: 8.99, category: 'Burgers', image: 'https://picsum.photos/seed/m3/200/200', isVeg: false, available: true }
      ]
    }
  ]);

  const [riders, setRiders] = useState<Rider[]>([
    { id: 'rid1', name: 'Rider Mike', status: 'APPROVED', isAvailable: true, earnings: 450, vehicle: 'Bike' },
    { id: 'rid2', name: 'Rider Sarah', status: 'PENDING', isAvailable: false, earnings: 0, vehicle: 'Scooter' }
  ]);

  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 'rev1',
      orderId: 'initial',
      restaurantId: 'res1',
      customerId: 'u1',
      customerName: 'John Doe',
      rating: 5,
      comment: 'Absolutely amazing butter chicken! Highly recommend.',
      timestamp: Date.now() - 86400000
    }
  ]);

  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE' } : u));
  };

  const updateRestaurantStatus = (resId: string, status: 'APPROVED' | 'BLOCKED') => {
    setRestaurants(prev => prev.map(r => r.id === resId ? { ...r, status } : r));
  };

  const updateRiderStatus = (riderId: string, status: 'APPROVED' | 'BLOCKED') => {
    setRiders(prev => prev.map(r => r.id === riderId ? { ...r, status } : r));
  };

  const addMenuItem = (resId: string, item: Omit<MenuItem, 'id'>) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id === resId) {
        return { ...r, menu: [...r.menu, { ...item, id: `m${Math.random().toString(36).substr(2, 9)}` }] };
      }
      return r;
    }));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, riderId?: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const updated = { ...o, status };
        if (riderId) updated.riderId = riderId;
        return updated;
      }
      return o;
    }));
  };

  const placeOrder = (newOrder: Omit<Order, 'id' | 'timestamp' | 'status'>) => {
    const order: Order = {
      ...newOrder,
      id: `ORD-${Date.now()}`,
      timestamp: Date.now(),
      status: OrderStatus.PENDING
    };
    setOrders(prev => [order, ...prev]);
  };

  const addReview = (review: Omit<Review, 'id' | 'timestamp'>) => {
    const newReview: Review = {
      ...review,
      id: `REV-${Date.now()}`,
      timestamp: Date.now()
    };
    setReviews(prev => [newReview, ...prev]);
    setOrders(prev => prev.map(o => o.id === review.orderId ? { ...o, hasReview: true } : o));
    
    // Update restaurant average rating
    setRestaurants(prev => prev.map(r => {
      if (r.id === review.restaurantId) {
        const resReviews = reviews.filter(rev => rev.restaurantId === r.id);
        const totalRating = resReviews.reduce((acc, rev) => acc + rev.rating, 0) + review.rating;
        const newRating = Number((totalRating / (resReviews.length + 1)).toFixed(1));
        return { ...r, rating: newRating };
      }
      return r;
    }));
  };

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser, users, restaurants, riders, orders, reviews,
      updateOrderStatus, placeOrder, updateRestaurantStatus, updateRiderStatus,
      addMenuItem, toggleUserStatus, addReview
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
