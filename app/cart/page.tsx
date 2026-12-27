"use client";
import { useState } from "react";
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, zone, items, source: getSource() }),
      });
      const data = await res.json();
      if (!res.ok) alert(data.error);
      else { (window as any).fbq?.("track", "Purchase", { value: subtotal + fee, currency: "BDT" }); setOrderNo(data.orderNo); setItems([]); }
    } catch {
      alert("Could not confirm the order. Please call us before trying again.");
    }
    setBusy(false);
  }

  if (orderNo)
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-brand">Order Confirmed!</h1>
        <p>Your order number is <b>{orderNo}</b></p>
      </div>
    );

  if (!items.length) return <p className="py-20 text-center">Your cart is empty.</p>;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">Your Cart</h1>
        {items.map((i, n) => (
          <div key={i.id + i.size} className="flex items-center gap-3 border-b border-gray-200 pb-3">
            {i.image && <img src={i.image} alt="" className="h-16 w-16 rounded object-cover" />}
            <div className="flex-1">
              <b>{i.title}</b>
              <p className="text-sm">Size {i.size || "-"} · ৳{i.price}</p>
            </div>
            <button onClick={() => change(n, -1)} className="px-2">−</button>
            {i.qty}
            <button onClick={() => change(n, 1)} className="px-2">+</button>
          </div>
        ))}
      </div>

      <form onSubmit={order} className="space-y-3">
        <h2 className="text-2xl font-bold">Checkout</h2>
        <input name="name" required placeholder="Full name" className="input" />
        <input name="phone" required type="tel" pattern="01[0-9]{9}" placeholder="01XXXXXXXXX" className="input" />
        <input name="district" required placeholder="District" className="input" />
        <input name="thana" required placeholder="Thana / Upazila" className="input" />
        <textarea name="address" required placeholder="Full address" className="input" />
        <select value={zone} onChange={(e) => setZone(e.target.value)} className="input">
          {zones.map((z) => <option key={z.id} value={z.id}>{z.label} (৳{z.fee})</option>)}
        </select>
        <p>Subtotal: ৳{subtotal}<br />Delivery: ৳{fee}</p>
        <p className="text-xl font-bold">Total: ৳{subtotal + fee}</p>
        <button disabled={busy} className="btn w-full">{busy ? "Placing..." : "Place Order (Cash on Delivery)"}</button>
      </form>
    </div>
  );
}
