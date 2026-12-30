"use client";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { Product, useData } from "@/lib/api";

type Item = Product & { label?: string };
const titles: Record<string, string> = {
  new: "New Arrivals",
  exclusive: "Exclusive",
  best: "Best Sellers",
  all: "All Products",
};

const tabs = [
  ["/shop/all", "All Products"],
  ["/shop/new", "New Arrivals"],
  ["/shop/exclusive", "Exclusive"],
  ["/shop/best", "Best Sellers"],
];

function Shop() {
  const { view } = useParams<{ view: string }>();
  const q = useSearchParams().get("q")?.toLowerCase() || "";
  const { data, loading } = useData<Item>("products");

  let list = data.filter((p) => p.title.toLowerCase().includes(q));
  if (view === "new") list = list.slice(0, 12);
  if (view === "exclusive") list = list.filter((p) => p.label === "Exclusive");
  if (view === "best") list = list.filter((p) => p.label === "Best Seller");

  const heading = titles[view] || "All Products";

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
            <span>Back to Home</span>
          </Link>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-gray-900">
            {heading}
          </h1>
          {q && (
            <p className="mt-1 text-sm text-gray-500">
              Showing results for <span className="font-semibold text-gray-800">&ldquo;{q}&rdquo;</span>
            </p>
          )}
        </div>

        {!loading && (
          <span className="rounded-full bg-gray-100 px-3.5 py-1 text-xs font-semibold text-gray-700">
            {list.length} {list.length === 1 ? "pair" : "pairs"}
          </span>
        )}
      </div>

      {/* View Switcher Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map(([href, label]) => {
          const active = `/shop/${view}` === href;
          return (
            <Link
              key={href}
              href={href}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? "bg-navy text-white shadow-xs"
                  : "border border-gray-200 bg-white text-gray-700 hover:border-navy/40 hover:text-navy"
              }`}
            >
              {label}
            </Link>
          );
        })}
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
          <p className="text-lg font-semibold text-gray-900">No products found.</p>
          <p className="mt-1 text-sm text-gray-500">
            {q
              ? "Try another search keyword or switch to All Products."
              : "Check back soon for new footwear in this collection."}
          </p>
          <Link
            href="/shop/all"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy/90 active:scale-95"
          >
            View All Products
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

export default function Page() {
  return (
    <Suspense>
      <Shop />
    </Suspense>
  );
}
