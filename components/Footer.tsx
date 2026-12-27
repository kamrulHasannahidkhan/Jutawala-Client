"use client";
import { Content, useData } from "@/lib/api";

export default function Footer() {
  const c = useData<Content>("content").data[0];

  return (
    <footer className="mt-16 border-t-4 border-brand bg-navy px-4 py-10 text-center text-white">
      <h2 className="text-2xl font-bold">Jutawala</h2>
      <p>{c?.address}</p>
      <p>{c?.phone}</p>
      <p className="mt-4 text-sm opacity-70">© {new Date().getFullYear()} Jutawala</p>
    </footer>
  );
}
