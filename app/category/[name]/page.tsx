"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Product, useData } from "@/lib/api";

export default function CategoryPage() {
  const name = decodeURIComponent(useParams<{ name: string }>().name);
  const { data, loading } = useData<Product>("products");
  const list = data.filter((p) => p.category?.toLowerCase() === name.toLowerCase());

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      {/* Header Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500 transition-colors hover:text-navy"
          >
            <span>←</span>
            <span>Back to All Shoes</span>
          </Link>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight capitalize text-gray-900">
            {name}
          </h1>
        </div>

        {!loading && (
          <span className="rounded-full bg-gray-100 px-3.5 py-1 text-xs font-semibold text-gray-700">
            {list.length} {list.length === 1 ? "pair" : "pairs"}
          </span>
        )}
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white p-3"
            >
              <div className="aspect-square w-full rounded-xl bg-gray-200" />
              <div className="mt-3 h-4 w-3/4 rounded bg-gray-200" />
              <div className="mt-2 h-3 w-1/2 rounded bg-gray-100" />
            </div>
          ))}
        </div>
      ) : list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center shadow-sm">
          <p className="text-lg font-semibold text-gray-900">
            No products in this department yet.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Check back soon or browse our full footwear collection.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy/90 active:scale-95"
          >
            Browse All Shoes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p._id} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}
