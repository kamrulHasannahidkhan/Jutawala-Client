"use client";
import Link from "next/link";
import { Product, useData } from "@/lib/api";
import ProductCard from "./ProductCard";

type Item = Product & { label?: string };

export default function HomeProducts() {
  const { data, loading } = useData<Item>("products");
  if (loading) return <p>Loading...</p>;

  const sections = [
    { id: "new", title: "✨ New Arrivals", list: data.slice(0, 4) },
    { id: "exclusive", title: "Exclusive", list: data.filter((p) => p.label === "Exclusive").slice(0, 4) },
    { id: "best", title: "Best Sellers", list: data.filter((p) => p.label === "Best Seller").slice(0, 4) },
    { id: "all", title: "All Products", list: data.slice(0, 8) },
  ];

  return (
    <div className="space-y-12">
      {sections.filter((s) => s.list.length > 0).map((s) => (
        <div key={s.id}>
          <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-2">
            <h2 className="text-2xl font-bold">{s.title}</h2>
            <Link href={`/shop/${s.id}`} className="text-sm font-semibold text-brand">View All →</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {s.list.map((p) => <ProductCard key={p._id} p={p} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
