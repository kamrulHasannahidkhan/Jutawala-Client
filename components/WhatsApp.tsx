"use client";
import { Content, useData } from "@/lib/api";

export default function WhatsApp() {
  const phone = useData<Content>("content").data[0]?.phone?.replace(/\D/g, "").replace(/^0/, "880");
  if (!phone) return null;

  return (
    <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg hover:scale-110 print:hidden">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z" />
        <path d="M9 8.5c-.5 3 3 6.5 6 6.500l1-1.500-2-1-1 1c-1-.4-2.1-1.500-2.500-2.500l1-1-1-2z" />
      </svg>
    </a>
  );
}
