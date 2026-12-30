"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useCart } from "@/components/Cart";
import Location from "@/components/Location";
import { API, Product, useData } from "@/lib/api";
import { authHeaders, getToken, setToken } from "@/lib/auth";

export default function Account() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [signup, setSignup] = useState(false);
  const { setItems } = useCart();
  const products = useData<Product>("products").data;
  const router = useRouter();

  const load = useCallback(async () => {
    if (getToken()) {
      try {
        const res = await fetch(`${API}/api/customer/me`, { headers: authHeaders() });
        if (res.ok) setData(await res.json());
      } catch {}
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function send(action: string, body: object, method = "POST") {
    try {
      const res = await fetch(`${API}/api/customer/${action}`, { method, headers: authHeaders(), body: JSON.stringify(body) });
      const out = await res.json();
      if (res.ok) return out;
      alert(out.error);
    } catch {
      alert("Something went wrong, please try again");
    }
  }

  async function auth(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const out = await send(signup ? "signup" : "login", Object.fromEntries(new FormData(e.currentTarget)));
    if (!out) return;
    setToken(out.token);
    load();
  }

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (await send("me", Object.fromEntries(new FormData(e.currentTarget)), "PUT")) alert("Saved");
  }

  async function cancel(order: any, edit: boolean) {
    if (!confirm(edit ? "Cancel this order and move its items to your cart?" : "Cancel this order?")) return;
    if (!(await send("cancel", { id: order._id }))) return;
    if (!edit) return load();
    setItems((cart) => {
      const next = [...cart];
      for (const i of order.items) {
        if (!i.productId) continue;
        const p = products.find((x) => x._id === i.productId);
        const n = next.findIndex((c) => c.id === i.productId && c.size === i.size);
        if (n >= 0) next[n] = { ...next[n], qty: next[n].qty + i.qty };
        else next.push({ id: i.productId, title: i.title, price: p?.price ?? i.price, image: p?.image, size: i.size, qty: i.qty });
      }
      return next;
    });
    router.push("/cart");
  }

  if (loading) {
    return (
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
        <div className="h-96 animate-pulse rounded-2xl border border-gray-200 bg-white p-6" />
        <div className="space-y-4">
          <div className="h-36 animate-pulse rounded-2xl border border-gray-200 bg-white p-6" />
          <div className="h-36 animate-pulse rounded-2xl border border-gray-200 bg-white p-6" />
        </div>
      </div>
    );
  }

  if (!data)
    return (
      <div className="mx-auto max-w-md px-4 py-12">
        <form
          key={String(signup)}
          onSubmit={auth}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Jutawala Account
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
              {signup ? "Sign Up" : "Sign In"}
            </h1>
          </div>

          {signup ? (
            <div className="space-y-3">
              <input name="name" required placeholder="Full name" className="input w-full rounded-xl" />
              <input
                name="phone"
                required
                type="tel"
                pattern="01[3-9][0-9]{8}"
                placeholder="01XXXXXXXXX"
                className="input w-full rounded-xl"
              />
              <input name="email" required type="email" placeholder="Email" className="input w-full rounded-xl" />
            </div>
          ) : (
            <input name="login" required placeholder="Mobile number or email" className="input w-full rounded-xl" />
          )}

          <input
            name="password"
            required
            type="password"
            minLength={8}
            placeholder="Password"
            className="input w-full rounded-xl"
          />

          <button className="btn w-full rounded-full bg-navy py-3 text-sm font-semibold text-white transition-all hover:bg-navy/90 active:scale-95">
            {signup ? "Create Account" : "Sign In"}
          </button>

          <button
            type="button"
            onClick={() => setSignup(!signup)}
            className="w-full pt-1 text-sm font-medium text-gray-600 underline-offset-4 transition-colors hover:text-navy hover:underline"
          >
            {signup ? "I already have an account" : "Create a new account"}
          </button>
        </form>
      </div>
    );

  return (
    <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-8 md:grid-cols-12">
      {/* Profile Card */}
      <form
        onSubmit={save}
        className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:col-span-5"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Customer
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
              My Profile
            </h1>
          </div>
          <button
            type="button"
            onClick={() => { setToken(""); setData(null); }}
            className="rounded-full border border-gray-200 px-3.5 py-1.5 text-xs font-semibold text-gray-600 transition-colors hover:border-navy hover:text-navy"
          >
            Sign out
          </button>
        </div>

        <div className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-700">
          <p className="font-semibold text-gray-900">{data.user.phone}</p>
          <p className="text-gray-500">{data.user.email}</p>
        </div>

        <div className="space-y-3">
          <input
            name="name"
            required
            defaultValue={data.user.name}
            placeholder="Full name"
            className="input w-full rounded-xl"
          />
          <Location onZone={() => {}} district={data.user.district} thana={data.user.thana} />
          <textarea
            name="address"
            defaultValue={data.user.address}
            placeholder="Full address"
            rows={3}
            className="input w-full rounded-xl"
          />
        </div>

        <button className="btn w-full rounded-full bg-navy py-2.5 text-sm font-semibold text-white transition-all hover:bg-navy/90 active:scale-95">
          Save Changes
        </button>
      </form>

      {/* Orders List */}
      <div className="space-y-4 md:col-span-7">
        <div className="flex items-end justify-between border-b border-gray-200 pb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              History
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
              My Orders
            </h2>
          </div>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
            {data.orders.length} {data.orders.length === 1 ? "order" : "orders"}
          </span>
        </div>

        {!data.orders.length ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center shadow-sm">
            <p className="text-base font-semibold text-gray-900">No orders yet.</p>
            <p className="mt-1 text-sm text-gray-500">
              Your placed footwear orders and statuses will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {data.orders.map((o: any) => (
              <div
                key={o._id}
                className="space-y-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-bold text-gray-900">{o.orderNo}</span>
                    <span className="text-gray-300">·</span>
                    <span className="text-gray-500">
                      {new Date(o.createdAt).toLocaleDateString("en-GB")}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                      o.status === "Pending"
                        ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {o.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-sm text-gray-700">
                  {o.items.map((i: any, n: number) => (
                    <div key={n} className="flex items-center justify-between gap-2">
                      <span>
                        {i.title}{" "}
                        <span className="text-xs text-gray-400">
                          (Size {i.size || "-"})
                        </span>
                      </span>
                      <span className="font-medium text-gray-900">× {i.qty}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3">
                  <p className="text-base font-extrabold text-navy">
                    ৳{o.items.reduce((s: number, i: any) => s + i.price * i.qty, o.delivery)}
                  </p>

                  {o.status === "Pending" && (
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <button
                        onClick={() => cancel(o, true)}
                        className="rounded-full border border-gray-300 px-3.5 py-1.5 text-gray-700 transition-colors hover:border-navy hover:text-navy"
                      >
                        Change items
                      </button>
                      <button
                        onClick={() => cancel(o, false)}
                        className="rounded-full border border-brand/30 px-3.5 py-1.5 text-brand transition-colors hover:bg-brand/5"
                      >
                        Cancel order
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
