"use client";
import { useEffect, useState } from "react";

export const API = process.env.NEXT_PUBLIC_API_URL;

export type Product = {
  _id: string; title: string; price: number; oldPrice?: number;
  image?: string; category?: string; sizes?: string; description?: string;
};
export type Department = { _id: string; title: string; image?: string; link?: string };
export type Content = { heroTitle?: string; heroText?: string; heroImage?: string; phone?: string; address?: string };

export function useData<T>(type: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      for (let i = 0; i < 3; i++) {
        try {
          const res = await fetch(`${API}/api/${type}`);
          if (res.ok) { setData(await res.json()); break; }
        } catch {}
        await new Promise((r) => setTimeout(r, 1500));
      }
      setLoading(false);
    }
    load();
  }, [type]);

  return { data, loading };
}
