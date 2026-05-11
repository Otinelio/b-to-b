import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { CartItem, MenuItem } from '../types';

export function useCart() {
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>('btob_cart', []);

  const addToCart = useCallback((item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }, [setCartItems]);

  const removeFromCart = useCallback((itemId: string) => {
    setCartItems((prev) => prev.filter(i => i.id !== itemId));
  }, [setCartItems]);

  const updateQty = useCallback((itemId: string, delta: number) => {
    setCartItems((prev) => {
      return prev.map(i => {
        if (i.id === itemId) {
          const newQty = Math.max(0, i.qty + delta);
          return { ...i, qty: newQty };
        }
        return i;
      }).filter(i => i.qty > 0);
    });
  }, [setCartItems]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartTotal,
    itemCount
  };
}
