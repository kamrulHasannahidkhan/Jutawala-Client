"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Department, useData } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { useCart } from "./Cart";

const links = [
  ["/", "Home"],
  ["/shop/new", "✨ New Arrivals"],
  ["/shop/exclusive", "Exclusive"],
  ["/shop/best", "Best Sellers"],
  ["/shop/all", "All Products"],
];

export default function Header() {
  const path = usePathname();
  const { items } = useCart();
  const departments = useData<Department>("departments").data;
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const count = items.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    setMenu(false);
    setDrop(false);
    setSignedIn(!!getToken());
  }, [path]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDrop(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/90 bg-white/95 shadow-sm backdrop-blur-md">
      {/* Announcement Bar */}
      <div className="bg-navy px-4 py-1.5 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
        Cash on delivery all over Bangladesh · Easy size exchange
      </div>

      {/* Main Header */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-3 px-4 py-2.5 sm:px-6 lg:flex-nowrap lg:gap-5 lg:px-8">
        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenu(!menu)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-navy transition-colors hover:bg-gray-100 xl:hidden"
          aria-label="Menu"
          aria-expanded={menu}
        >
          {menu ? "✕" : "☰"}
        </button>

        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-85"
        >
          <img
            src="/logo.jpeg"
            alt="Jutawala"
            className="h-10 w-10 rounded-xl border border-gray-200/80 bg-white object-contain p-0.5 sm:h-11 sm:w-11"
          />
          <span className="text-xl font-extrabold tracking-tight text-navy">
            Juta<span className="text-brand">wala</span>
          </span>
        </Link>

        {/* Primary Nav + Redesigned Departments Dropdown */}
        <nav
          className={`${
            menu ? "flex" : "hidden"
          } order-last w-full flex-col gap-1.5 border-t border-gray-100 pt-3 text-sm font-semibold xl:order-none xl:flex xl:w-auto xl:flex-row xl:items-center xl:gap-1 xl:border-t-0 xl:pt-0`}
        >
          {links.map(([href, label]) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                className={`rounded-full px-3.5 py-1.5 transition-colors ${
                  active
                    ? "bg-navy text-white"
                    : "text-gray-700 hover:bg-navy/5 hover:text-navy"
                }`}
              >
                {label}
              </Link>
            );
          })}

          <div ref={dropRef} className="relative xl:ml-1">
            <button
              type="button"
              onClick={() => setDrop(!drop)}
              aria-expanded={drop}
              className={`group flex w-full items-center justify-between gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-all xl:w-auto ${
                drop
                  ? "border-navy bg-navy text-white shadow-xs"
                  : "border-gray-200 bg-gray-50/80 text-gray-800 hover:border-navy/40 hover:bg-white hover:text-navy"
              }`}
            >
              <span className="flex items-center gap-2">
                <svg
                  className={`h-4 w-4 transition-colors ${
                    drop ? "text-white" : "text-navy"
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h2A1.5 1.5 0 0 1 8 4.5v2A1.5 1.5 0 0 1 6.5 8h-2A1.5 1.5 0 0 1 3 6.5v-2Zm0 5A1.5 1.5 0 0 1 4.5 8h2A1.5 1.5 0 0 1 8 9.5v2A1.5 1.5 0 0 1 6.5 13h-2A1.5 1.5 0 0 1 3 11.5v-2Zm0 5A1.5 1.5 0 0 1 4.5 13h2A1.5 1.5 0 0 1 8 14.5v2A1.5 1.5 0 0 1 6.5 18h-2A1.5 1.5 0 0 1 3 16.5v-2ZM9.5 4.5A1.5 1.5 0 0 1 11 3h2a1.5 1.5 0 0 1 1.5 1.5v2A1.5 1.5 0 0 1 13 8h-2a1.5 1.5 0 0 1-1.5-1.5v-2Zm0 5A1.5 1.5 0 0 1 11 8h2a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 9.5 11.5v-2Zm0 5A1.5 1.5 0 0 1 11 13h2a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-1.5 1.5h-2a1.5 1.5 0 0 1-1.5-1.5v-2ZM16 4.5A1.5 1.5 0 0 1 17.5 3h.5v5h-.5A1.5 1.5 0 0 1 16 6.5v-2Zm0 5A1.5 1.5 0 0 1 17.5 8h.5v5h-.5A1.5 1.5 0 0 1 16 11.5v-2Zm0 5A1.5 1.5 0 0 1 17.5 13h.5v5h-.5a1.5 1.5 0 0 1-1.5-1.5v-2Z" />
                </svg>
                <span>Departments</span>
              </span>
              <svg
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  drop ? "rotate-180 text-white" : "text-gray-500"
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {drop && (
              <div className="mt-2 w-full min-w-56 rounded-2xl border border-gray-200/90 bg-white p-1.5 text-navy shadow-xl ring-1 ring-black/5 xl:absolute xl:left-0 xl:top-full">
                {departments.length === 0 ? (
                  <p className="px-3.5 py-2.5 text-xs text-gray-500">
                    No departments yet
                  </p>
                ) : (
                  departments.map((d) => (
                    <Link
                      key={d._id}
                      href={`/category/${encodeURIComponent(d.title)}`}
                      onClick={() => {
                        setDrop(false);
                        setMenu(false);
                      }}
                      className="flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium capitalize text-gray-700 transition-colors hover:bg-navy/5 hover:text-navy"
                    >
                      <span>{d.title}</span>
                      <span className="text-xs text-gray-400">→</span>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Search + Account Icon + Cart */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
          <form action="/shop/all" className="relative hidden sm:block">
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
              />
            </svg>
            <input
              name="q"
              placeholder="Search shoes..."
              aria-label="Search shoes"
              className="w-48 rounded-full border border-gray-200 bg-gray-100/80 py-2 pl-9 pr-4 text-sm text-gray-900 placeholder-gray-500 outline-none transition-all focus:w-60 focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15 lg:w-56"
            />
          </form>

          <Link
            href="/account"
            aria-label={signedIn ? "Account" : "Login"}
            title={signedIn ? "Account" : "Login"}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 transition-colors hover:border-navy hover:text-navy"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
            {signedIn && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy/90 active:scale-95"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-navy">
              {count}
            </span>
          </Link>
        </div>

        {/* Mobile Search */}
        <form action="/shop/all" className="relative w-full sm:hidden">
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
          <input
            name="q"
            placeholder="Search shoes..."
            aria-label="Search shoes"
            className="w-full rounded-full border border-gray-200 bg-gray-100/80 py-2 pl-9 pr-4 text-sm text-gray-900 placeholder-gray-500 outline-none transition-all focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15"
          />
        </form>
      </div>
    </header>
  );
}
