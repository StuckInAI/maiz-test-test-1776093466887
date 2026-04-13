'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, MenuItem, OrderType } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  orderType: OrderType;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setOrderType: (type: OrderType) => void;
  getSubtotal: () => number;
  getServiceFee: () => number;
  getVAT: () => number;
  getTotal: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('delivery');

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === item.id);
      if (existing) {
        return prev.map(ci =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => prev.filter(ci => ci.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems(prev =>
      prev.map(ci => (ci.item.id === itemId ? { ...ci, quantity } : ci))
    );
  };

  const clearCart = () => setCartItems([]);

  const getSubtotal = () =>
    cartItems.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);

  const getServiceFee = () => {
    if (orderType === 'dine-in') return 200;
    return 10;
  };

  const getVAT = () => Math.round(getSubtotal() * 0.05);

  const getTotal = () => getSubtotal() + getServiceFee() + getVAT();

  const getTotalItems = () => cartItems.reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        orderType,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        setOrderType,
        getSubtotal,
        getServiceFee,
        getVAT,
        getTotal,
        getTotalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
