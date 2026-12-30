"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Product } from "@/lib/api";
import { useCart } from "./Cart";

export default function ProductCard({ p, full = false }: { p: Product; full?: boolean }) {
  const { setItems } = useCart();
  const router = useRouter();
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);

  const sizes = (p.sizes || "").split(",").filter((s) => s.trim()).map((s) => {
    const [name, qty] = s.split(":").map((x) => x.trim());
    return { name, out: qty !== undefined && Number(qty) <= 0 };
  });
  const soldOut = sizes.length > 0 && sizes.every((s) => s.out);

  function add(buy = false) {
    if (sizes.length && !size) return alert("Select a size");
    setItems((items) => {
      const found = items.find((i) => i.id === p._id && i.size === size);
      if (!found) return [...items, { id: p._id, title: p.title, price: p.price, image: p.image, size, qty: 1 }];
      if (buy) return items;
      return items.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i));
    });
    if (buy) return router.push("/cart");
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-xl">
      {/* Image & Badge */}
      <Link href={`/product/${p._id}`} className="relative block overflow-hidden bg-gray-100">
        {p.image ? (
          <img
            src={p.image}
            alt={p.title}
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="aspect-square w-full bg-gray-100" />
        )}

        {/* Sold Out Overlay */}
        {soldOut && (
          <span className="absolute left-3 top-3 rounded-full bg-gray-900/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            Sold Out
          </span>
        )}

        {/* Sale Badge */}
        {!soldOut && !!p.oldPrice && p.oldPrice > p.price && (
          <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm">
            {Number(p.oldPrice) > p.price ? `${Math.round((1 - p.price / Number(p.oldPrice)) * 100)}% OFF` : "SALE"}
          </span>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            {p.category}
          </p>
          <Link href={`/product/${p._id}`}>
            <h3 className="mt-0.5 text-base font-semibold leading-snug text-gray-900 transition-colors group-hover:text-navy">
              {p.title}
            </h3>
          </Link>
        </div>

        <p className={full ? "text-sm leading-relaxed text-gray-600" : "line-clamp-2 text-sm leading-snug text-gray-500"}>
          {p.description}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-lg font-bold text-brand">৳{p.price}</span>
          {!!p.oldPrice && (
            <s className="text-sm font-medium text-gray-400">৳{p.oldPrice}</s>
          )}
        </div>

        {/* Size Selector */}
        {sizes.length > 0 && (
          <select
            className="mt-1 w-full rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 text-sm font-medium text-gray-800 outline-none transition-all focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="">Select Size</option>
            {sizes.map((s) => (
              <option key={s.name} value={s.name} disabled={s.out}>
                {s.name}{s.out ? " (Sold out)" : ""}
              </option>
            ))}
          </select>
        )}

        {/* Action Buttons */}
        <div className="mt-auto grid gap-2 pt-3">
          <button
            onClick={() => add()}
            disabled={soldOut}
            className={`flex w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 ${
              added ? "bg-emerald-600 hover:bg-emerald-600" : "bg-navy hover:bg-navy/90"
            }`}
          >
            {soldOut ? "Sold Out" : added ? "Added ✓" : "Add to Cart"}
          </button>

          {!soldOut && (
            <button
              onClick={() => add(true)}
              className="w-full rounded-full border border-navy bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-all hover:bg-navy hover:text-white active:scale-95"
            >
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
