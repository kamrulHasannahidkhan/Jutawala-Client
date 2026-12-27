"use client";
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
    <div className="space-y-12">
      <section className="grid items-center gap-6 rounded-3xl bg-gray-50 p-8 md:grid-cols-2">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold md:text-5xl">{c?.heroTitle || "Step into style"}</h1>
          <p className="text-gray-600">{c?.heroText || "Quality shoes for everyone."}</p>
          <a href="#products" className="btn">Shop Now</a>
        </div>
        {c?.heroImage && <img src={c.heroImage} alt="" className="w-full rounded-2xl object-cover" />}
      </section>

      {departments.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl font-bold">Shop by Department</h2>
          <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
            {departments.map((d) => (
              <Link key={d._id} href={d.link || "/"} className="text-center font-semibold hover:text-brand">
                {d.image && <img src={d.image} alt="" className="aspect-square w-full rounded-full object-cover" />}
                {d.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section id="products">
        <h2 className="mb-4 text-2xl font-bold">{category ? category.toUpperCase() : "Our Shoes"}</h2>
        {loading ? <p>Loading...</p> : list.length === 0 && <p>No products found.</p>}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {list.map((p) => <ProductCard key={p._id} p={p} />)}
        </div>
      </section>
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
