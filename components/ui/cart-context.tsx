"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { CartItem, Product } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  clearCart: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "al-andalous-cart";

export function CartProvider({ children, catalog }: { children: React.ReactNode; catalog: Pick<Product, "id" | "name" | "imageUrl" | "sizes">[] }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) {
        setItems(stored.filter((item): item is CartItem => item &&
          typeof item.id === "string" && typeof item.name === "string" &&
          typeof item.imageUrl === "string" && typeof item.size === "string" &&
          Number.isFinite(item.price) && item.price >= 0 &&
          Number.isInteger(item.quantity) && item.quantity > 0).flatMap(item => {
          const product = catalog.find(p => p.id === item.id);
          const size = product?.sizes.find(s => s.size === item.size);
          return product && size ? [{...item, name:product.name, imageUrl:product.imageUrl, price:size.price}] : [];
        }));
      }
    } catch { /* A damaged or unavailable storage entry must not break the store. */ }
    setLoaded(true);
  }, [catalog]);
  useEffect(() => {
    if (!loaded) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
    catch { /* Shopping still works when browser storage is unavailable. */ }
  }, [items, loaded]);

  const value = useMemo(() => {
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    return {
      items,
      count,
      subtotal,
      clearCart: () => setItems([]),
      addItem: (item: CartItem) => {
        setItems((current) => {
          const existing = current.find(
            (cartItem) => cartItem.id === item.id && cartItem.size === item.size
          );

          if (existing) {
            return current.map((cartItem) =>
              cartItem.id === item.id && cartItem.size === item.size
                ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                : cartItem
            );
          }

          return [...current, item];
        });
      },
      removeItem: (id: string, size: string) => {
        setItems((current) =>
          current.filter((item) => !(item.id === id && item.size === size))
        );
      },
      updateQuantity: (id: string, size: string, quantity: number) => {
        setItems((current) =>
          current.map((item) =>
            item.id === id && item.size === size
              ? { ...item, quantity: Math.max(1, Math.floor(Number.isFinite(quantity) ? quantity : 1)) }
              : item
          )
        );
      }
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }

  return context;
}
