"use client";
import { authHeaders } from "@/lib/auth";
import Location from "@/components/Location";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/Cart";
import { API } from "@/lib/api";
import { getSource } from "@/components/Tracker";

const zones = [
  { id: "dhaka", label: "Inside Dhaka City", fee: 70 },
  { id: "suburban", label: "Dhaka Sub-Urban", fee: 110 },
  { id: "outside", label: "Outside Dhaka", fee: 130 },
];

export default function CartPage() {
  const { items, setItems } = useCart();
  const [zone, setZone] = useState("dhaka");
  const [orderNo, setOrderNo] = useState("");
  const [busy, setBusy] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const fee = zones.find((z) => z.id === zone)!.fee;

  const change = (index: number, step: number) =>
    setItems((list) => list.map((i, n) => (n === index ? { ...i, qty: i.qty + step } : i)).filter((i) => i.qty > 0));

  async function order(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    try {
      const res = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ ...form, zone, items, source: getSource() }),
      });
      const data = await res.json();
      if (!res.ok) alert(data.error);
      else {
        (window as any).fbq?.("track", "Purchase", { value: subtotal + fee, currency: "BDT" });
        setOrderNo(data.orderNo);
        setItems([]);
      }
    } catch {
      alert("Could not confirm the order. Please call us before trying again.");
    }
    setBusy(false);
  }

  if (orderNo)
    return (
      <div className="mx-auto my-16 max-w-lg rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-700">
          ✓
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-brand">Order Confirmed!</h1>
        <p className="mt-2 text-sm text-gray-600">
          Thank you for shopping with Jutawala. Your order number is{" "}
          <b className="rounded bg-gray-100 px-2 py-0.5 font-mono text-gray-900">{orderNo}</b>
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy/90"
        >
          Continue Shopping
        </Link>
      </div>
    );

  if (!items.length)
    return (
      <div className="mx-auto my-16 max-w-md rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        <p className="text-lg font-semibold text-gray-900">Your cart is empty.</p>
        <p className="mt-1 text-sm text-gray-500">Add a pair of shoes to get started with cash on delivery.</p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy/90"
        >
          Browse Shoes
        </Link>
      </div>
    );

  const inputClass =
    "w-full rounded-xl border border-gray-300 bg-gray-50 px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-500 outline-none transition-all focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Cart Items */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Your Cart</h1>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
              {items.reduce((s, i) => s + i.qty, 0)} items
            </span>
          </div>

          <div className="divide-y divide-gray-100">
            {items.map((i, n) => (
              <div key={i.id + i.size} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                {i.image && (
                  <img
                    src={i.image}
                    alt={i.title}
                    className="h-20 w-20 shrink-0 rounded-xl border border-gray-200 object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <b className="block truncate text-base font-semibold text-gray-900">{i.title}</b>
                  <p className="mt-0.5 text-sm text-gray-500">
                    Size {i.size || "-"} · <span className="font-semibold text-brand">৳{i.price}</span>
                  </p>
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center rounded-full border border-gray-300 bg-gray-50 p-0.5">
                  <button
                    type="button"
                    onClick={() => change(n, -1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-gray-700 transition-colors hover:bg-white hover:text-navy"
                  >
                    −
                  </button>
                  <span className="min-w-7 text-center text-sm font-semibold text-gray-900">{i.qty}</span>
                  <button
                    type="button"
                    onClick={() => change(n, 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold text-gray-700 transition-colors hover:bg-white hover:text-navy"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout Form */}
        <form
          onSubmit={order}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-5"
        >
          <h2 className="border-b border-gray-100 pb-4 text-2xl font-bold tracking-tight text-gray-900">
            Checkout
          </h2>

          <div className="space-y-3">
            <input name="name" required placeholder="Full name" className={inputClass} />
            <input
              name="phone"
              required
              type="tel"
              pattern="01[0-9]{9}"
              placeholder="01XXXXXXXXX"
              className={inputClass}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Location onZone={setZone} />
            </div>
            <textarea
              name="address"
              required
              rows={3}
              placeholder="Full address"
              className={inputClass}
            />
            <p>Delivery area: {zones.find((z) => z.id === zone)!.label}</p>
          </div>

          <div className="space-y-2 rounded-xl bg-gray-50 p-4 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-medium text-gray-900">৳{subtotal}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span className="font-medium text-gray-900">৳{fee}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold text-gray-900">
              <span>Total</span>
              <span className="text-brand">৳{subtotal + fee}</span>
            </div>
          </div>

          <button
            disabled={busy}
            className="w-full rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy/90 active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {busy ? "Placing..." : "Place Order (Cash on Delivery)"}
          </button>
        </form>
      </div>
    </div>
  );
}
