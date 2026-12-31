"use client";
import HomeProducts from "@/components/HomeProducts";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Content, Department, Product, useData } from "@/lib/api";

function Home() {
  const params = useSearchParams();
  const q = params.get("q")?.toLowerCase() || "";
  const category = params.get("category")?.toLowerCase() || "";

  const c = useData<Content>("content").data[0];
  const departments = useData<Department>("departments").data;
  const { data: products } = useData<Product>("products");

  const list = products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) &&
      (!category || p.category?.toLowerCase() === category)
  );

  return (
    <div className="space-y-10 pb-12">
      {/* Hero Banner — aligned with Header */}
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-5 sm:px-6 lg:px-8">
        <section className="relative w-full overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-sm">
          {c?.heroImage ? (
            <img
              src={c.heroImage}
              alt={c?.heroTitle || "Jutawala Banner"}
              style={{ filter: "blur(0.6px)" }}
              className="block h-auto w-full scale-[1.01] object-contain"
            />
          ) : (
            <div className="flex aspect-[3/1] w-full items-center justify-center bg-navy text-white">
              <h1 className="text-3xl font-black tracking-tight sm:text-5xl">
                {c?.heroTitle || "Jutawala"}
              </h1>
            </div>
          )}

          {(q || category) && (
            <div className="absolute bottom-4 right-4 z-10">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-navy px-5 py-2 text-xs font-semibold text-white shadow-md transition-colors hover:bg-navy/90 sm:text-sm"
              >
                Clear Filter
              </Link>
            </div>
          )}
        </section>
      </div>

      {/* Categories & Products — exact left/right scale with hero */}
      <div className="mx-auto w-full max-w-[1440px] space-y-12 px-4 sm:px-6 lg:px-8">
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
                    <div className="w-full overflow-hidden rounded-full border border-gray-100 bg-gray-50 p-0.5">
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
