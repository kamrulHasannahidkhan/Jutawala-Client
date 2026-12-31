"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Product, useData } from "@/lib/api";

export default function SearchBox({ className = "input" }: { className?: string }) {
  const { data, loading } = useData<Product>("products");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const term = q.trim().toLowerCase();
  const list = data.filter((p) => `${p.title} ${p.category || ""}`.toLowerCase().includes(term)).slice(0, 6);

  return (
    <div className="relative w-full">
      <input value={q} placeholder="Search shoes..." className={`${className} w-full`} autoComplete="off"
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          if (e.key !== "Enter") return;
          e.preventDefault();
          setOpen(false);
          router.push(`/shop/all?q=${encodeURIComponent(q.trim())}`);
        }} />

      {open && term && (
        <div onMouseDown={(e) => e.preventDefault()}
          className="absolute right-0 top-full z-40 mt-2 w-72 rounded-xl border border-gray-200 bg-white py-2 text-navy shadow-lg">
          {list.length === 0 && <p className="px-4 py-2 text-sm">{loading ? "Loading..." : "No products found"}</p>}
          {list.map((p) => (
            <Link key={p._id} href={`/product/${p._id}`} onClick={() => { setQ(""); setOpen(false); }}
              className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-100">
              {p.image && <img src={p.image} alt="" className="h-10 w-10 rounded object-cover" />}
              <span className="flex-1">{p.title}</span>
              <b className="text-brand">৳{p.price}</b>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
