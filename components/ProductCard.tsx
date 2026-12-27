"use client";
import { useState } from "react";
import { Product } from "@/lib/api";
import { useCart } from "./Cart";

export default function ProductCard({ p }: { p: Product }) {
  const { setItems } = useCart();
  const sizes = p.sizes?.split(",").map((s) => s.trim()).filter(Boolean) || [];
  const [size, setSize] = useState("");

  function add() {
    if (sizes.length && !size) return alert("Select a size");
    setItems((items) => {
      const found = items.find((i) => i.id === p._id && i.size === size);
      if (found) return items.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i));
      return [...items, { id: p._id, title: p.title, price: p.price, image: p.image, size, qty: 1 }];
    });
  }

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-gray-200 p-3 hover:shadow-lg">
      {p.image && <img src={p.image} alt={p.title} className="aspect-square w-full rounded-xl object-cover" />}
      <p className="text-xs uppercase text-gray-500">{p.category}</p>
      <h3 className="font-semibold">{p.title}</h3>
      <p className="line-clamp-2 text-sm text-gray-500">{p.description}</p>
      <p className="font-bold text-brand">
        ৳{p.price} {!!p.oldPrice && <s className="text-sm text-gray-400">৳{p.oldPrice}</s>}
      </p>
      {sizes.length > 0 && (
        <select className="input" value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="">Size</option>
          {sizes.map((s) => <option key={s}>{s}</option>)}
        </select>
      )}
      <button onClick={add} className="btn mt-auto">Add to Cart</button>
    </div>
  );
}
