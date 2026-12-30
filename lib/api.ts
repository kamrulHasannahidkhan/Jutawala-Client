"use client";
import { useEffect, useState } from "react";

export const API = process.env.NEXT_PUBLIC_API_URL;

export type Product = {
  _id: string; title: string; price: number; oldPrice?: number;
  image?: string; category?: string; sizes?: string; description?: string;
};
export type Department = { _id: string; title: string; image?: string; link?: string };
export type Content = { heroTitle?: string; heroText?: string; heroImage?: string; phone?: string; address?: string };

const cache = new Map<string, { at: number; request: Promise<unknown[]> }>();

function load(type: string) {
  const hit = cache.get(type);
  if (hit && Date.now() - hit.at < 30000) return hit.request;

  const request = (async () => {
    for (let i = 0; i < 3; i++) {
      try {
        const res = await fetch(`${API}/api/${type}?shop=1`);
        if (res.ok) {
          const text = (await res.text()).replace(/\/image\/upload\/(?=v\d)/g, "/image/upload/f_auto,q_auto,c_limit,w_1200/");
          try { localStorage.setItem("data:" + type, text); } catch {}
          return JSON.parse(text) as unknown[];
        }
      } catch {}
      await new Promise((r) => setTimeout(r, 1000));
    }
    throw new Error("Could not load " + type);
  })();

  cache.set(type, { at: Date.now(), request });
  request.catch(() => cache.delete(type));
  return request;
}

export function useData<T>(type: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    try {
      const saved = localStorage.getItem("data:" + type);
      if (saved) { setData(JSON.parse(saved)); setLoading(false); }
    } catch {}
    load(type)
      .then((d) => { if (active) setData(d as T[]); })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [type]);

  return { data, loading };
}
