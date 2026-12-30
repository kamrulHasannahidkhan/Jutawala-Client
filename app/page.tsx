"use client";
import HomeProducts from "@/components/HomeProducts";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { Content, Department, Product, useData } from "@/lib/api";

function Home() {
  const params = useSearchParams();
  const q = params.get("q")?.toLowerCase() || "";
  const category = params.get("category")?.toLowerCase() || "";

  const c = useData<Content>("content").data[0];
  const departments = useData<Department>("departments").data;
  const { data: products, loading } = useData<Product>("products");

  const list = products.filter(
    (p) => p.title.toLowerCase().includes(q) && (!category || p.category?.toLowerCase() === category)
  );

  return (
    <div className="space-y-14 pb-8">
      {/* Full-Image Hero Section */}
      <div className="mx-auto max-w-[1600px] px-4 pt-4">
        <section className="relative min-h-[300px] w-full overflow-hidden rounded-xl bg-navy text-white shadow-xl sm:min-h-[340px] md:min-h-[380px] lg:min-h-[420px]">
          {/* Full Background Image */}
          {c?.heroImage && (
            <img
              src={c.heroImage}
              alt={c?.heroTitle || "Featured footwear"}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}

          {/* Light Left Gradient Only for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-navy/35 to-transparent" />

          {/* Overlay Content */}
          <div className="relative z-10 flex min-h-[300px] flex-col justify-center space-y-4 px-6 py-10 sm:min-h-[340px] sm:px-10 md:min-h-[380px] lg:min-h-[420px] lg:px-16">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-navy/50 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Cash on Delivery · Bangladesh
            </span>

            <h1 className="max-w-2xl text-3xl font-black leading-[1.08] tracking-tight drop-shadow-sm sm:text-4xl lg:text-5xl xl:text-6xl">
              {c?.heroTitle || "Step into style"}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-sm sm:text-base lg:text-lg">
              {c?.heroText || "Quality shoes for everyone."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-2.5 text-sm font-bold text-navy shadow-md transition-all hover:bg-gray-100 active:scale-95 sm:text-base"
              >
                Shop Now
              </a>
              {(q || category) && (
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 bg-navy/50 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy/70 sm:text-base"
                >
                  Clear Filter
                </Link>
              )}
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-1.5 border-t border-white/25 pt-4 text-xs font-medium text-white/95 drop-shadow-sm">
              <span>✓ Cash on Delivery</span>
              <span>✓ Easy Size Exchange</span>
              <span>✓ Fast Nationwide Shipping</span>
            </div>
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-6xl space-y-14 px-4">
        {/* Shop by Department */}
        {departments.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-end justify-between border-b border-gray-200 pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Categories
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                  Shop by Department
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-5 md:grid-cols-6">
              {departments.map((d) => (
                <Link
                  key={d._id}
                  href={`/category/${encodeURIComponent(d.title)}`}
                  className="group flex flex-col items-center gap-2.5 rounded-2xl border border-gray-200/80 bg-white p-3 text-center transition-all hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-md"
                >
                  {d.image && (
                    <div className="overflow-hidden rounded-full border border-gray-100 bg-gray-50 p-0.5">
                      <img
                        src={d.image}
                        alt={d.title}
                        className="aspect-square w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <span className="text-xs font-semibold text-gray-800 transition-colors group-hover:text-navy sm:text-sm">
                    {d.title}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Products Grid */}
        <section id="products">
        <HomeProducts />
      </section>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Home />
    </Suspense>
  );
}
