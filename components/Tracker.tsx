"use client";
import Script from "next/script";
import { useEffect } from "react";

const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export function getSource() {
  try { return localStorage.getItem("source") || "Direct"; } catch { return "Direct"; }
}

export default function Tracker() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const source = q.get("utm_source") || (q.get("fbclid") ? "facebook" : "");
    if (source) try { localStorage.setItem("source", source); } catch {}
  }, []);

  if (!PIXEL) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init','${PIXEL}');fbq('track','PageView');`}
    </Script>
  );
}
