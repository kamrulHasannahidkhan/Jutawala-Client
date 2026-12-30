"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Content, Product, useData } from "@/lib/api";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading } = useData<Product>("products");
  const c = useData<Content>("content").data[0];
  const p = data.find((x) => x._id === id);

  if (loading) {
    return (
      <div className="mx-auto max-w-lg px-4 py-10">
        <div className="animate-pulse overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="aspect-square w-full rounded-xl bg-gray-200" />
          <div className="mt-4 h-5 w-2/3 rounded bg-gray-200" />
          <div className="mt-2 h-4 w-full rounded bg-gray-100" />
          <div className="mt-2 h-4 w-1/2 rounded bg-gray-100" />
          <div className="mt-6 h-11 w-full rounded-full bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!p) {
    return (
      <div className="mx-auto my-16 max-w-md rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
        <p className="text-lg font-semibold text-gray-900">Product not found.</p>
        <p className="mt-1 text-sm text-gray-500">
          This item may have been removed or is currently unavailable.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy/90 active:scale-95"
        >
          Back to All Shoes
        </Link>
      </div>
    );
  }

  const phone = c?.phone?.replace(/\D/g, "").replace(/^0/, "880");

  return (
    <div className="mx-auto max-w-lg space-y-5 px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-gray-500">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-navy"
        >
          <span>←</span>
          <span>Back to Shoes</span>
        </Link>
        {p.category && (
          <Link
            href={`/?category=${encodeURIComponent(p.category)}`}
            className="rounded-full bg-gray-100 px-3 py-1 text-[11px] text-gray-700 transition-colors hover:bg-navy/10 hover:text-navy"
          >
            {p.category}
          </Link>
        )}
      </div>

      {/* Product Card */}
      <ProductCard p={p} full />

      {/* WhatsApp Order CTA */}
      {phone && (
        <a
          href={`https://wa.me/${phone}?text=${encodeURIComponent(`I want to order: ${p.title}`)}`}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-600 bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-95"
        >
          <svg
            className="h-4 w-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.29 2.33 1.44.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
          </svg>
          <span>Order on WhatsApp</span>
        </a>
      )}

      {/* Trust Notes */}
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-xs font-medium text-gray-600 shadow-sm">
        <span>✓ Cash on Delivery</span>
        <span>✓ Easy Size Exchange</span>
        <span>✓ Fast Nationwide Delivery</span>
      </div>
    </div>
  );
}
