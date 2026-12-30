"use client";
import { Content, useData } from "@/lib/api";

export default function Footer() {
  const c = useData<Content>("content").data[0];

  return (
    <footer className="mt-16 border-t-4 border-brand bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:items-start md:text-left">
          {/* Brand */}
          <div className="max-w-sm space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">Jutawala</h2>
            <p className="text-sm text-white/75">
              Cash on delivery all over Bangladesh. Quality footwear built for everyday comfort.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Contact Us
            </p>
            <div className="flex flex-col items-center gap-2 md:items-start">
              <p className="flex items-center gap-2 text-white/90">
                <svg
                  className="h-4 w-4 shrink-0 text-white/70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>{c?.address}</span>
              </p>
              <p className="flex items-center gap-2 text-white/90">
                <svg
                  className="h-4 w-4 shrink-0 text-white/70"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>{c?.phone}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Jutawala. All rights reserved.</p>
          <p>Cash on delivery across Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
