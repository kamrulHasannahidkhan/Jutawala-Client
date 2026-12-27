"use client";
import Link from "next/link";
import { useCart } from "./Cart";

export default function Header() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white">
      <p className="bg-navy py-1 text-center text-sm text-white">Cash on delivery all over Bangladesh</p>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-2">
        <Link href="/"><img src="/logo.jpg" alt="Jutawala" className="h-16 w-16 object-contain" /></Link>
        <form action="/" className="min-w-40 flex-1">
          <input name="q" placeholder="Search shoes..." className="input" />
        </form>
        <Link href="/cart" className="btn">Cart ({count})</Link>
      </div>
    </header>
  );
}
