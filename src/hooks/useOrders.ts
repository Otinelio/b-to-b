import { useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Order, OrderStatus } from '../types';

const ORDERS_KEY = 'btob_orders';
const CHANNEL_NAME = 'btob_kitchen';

export function useOrders() {
  const [orders, setOrders] = useLocalStorage<Order[]>(ORDERS_KEY, []);

  // Polling fallback
  useEffect(() => {
    const interval = setInterval(() => {
      const item = window.localStorage.getItem(ORDERS_KEY);
      if (item) {
        try {
          const parsed = JSON.parse(item);
          // Only update if stringified versions differ to avoid unnecessary re-renders
          if (JSON.stringify(parsed) !== JSON.stringify(orders)) {
             // We won't call setOrders here to avoid write loop, we just rely on useLocalStorage storage event, 
             // but if we want to manually trigger update we can use dispatchEvent
             window.dispatchEvent(new Event('local-storage'));
          }
        } catch (e) {
          // ignore
        }
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [orders]);

  // BroadcastChannel for instant sync
  useEffect(() => {
    if ('BroadcastChannel' in window) {
      const bc = new BroadcastChannel(CHANNEL_NAME);
      bc.onmessage = (event) => {
        if (event.data && event.data.type === 'new_order') {
          // Force a read from local storage
          window.dispatchEvent(new Event('local-storage'));
        }
      };
      return () => bc.close();
    }
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => {
      const next = [...prev, order];
      if ('BroadcastChannel' in window) {
        const bc = new BroadcastChannel(CHANNEL_NAME);
        bc.postMessage({ type: 'new_order', orderId: order.id });
        bc.close();
      }
      return next;
    });
  }, [setOrders]);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map(o => o.id === orderId ? { ...o, status } : o));
    if ('BroadcastChannel' in window) {
      const bc = new BroadcastChannel(CHANNEL_NAME);
      bc.postMessage({ type: 'update_order', orderId, status });
      bc.close();
    }
  }, [setOrders]);

  const removeOrder = useCallback((orderId: string) => {
    setOrders((prev) => prev.filter(o => o.id !== orderId));
  }, [setOrders]);

  return {
    orders,
    addOrder,
    updateOrderStatus,
    removeOrder,
    setOrders
  };
}
