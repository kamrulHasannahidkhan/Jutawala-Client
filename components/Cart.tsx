"use client";
import { createContext, useContext, useEffect, useState } from "react";

export type CartItem = { id: string; title: string; price: number; image?: string; size: string; qty: number };

type Ctx = { items: CartItem[]; setItems: React.Dispatch<React.SetStateAction<CartItem[]>> };

const CartContext = createContext<Ctx>({ items: [], setItems: () => {} });
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem("cart") || "[]")); } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("cart", JSON.stringify(items)); } catch {}
  }, [items, ready]);

  return <CartContext.Provider value={{ items, setItems }}>{children}</CartContext.Provider>;
}
