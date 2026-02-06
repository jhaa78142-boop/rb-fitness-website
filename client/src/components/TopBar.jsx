import React from "react";
import { BRAND } from "../config";

export default function TopBar() {
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to inquire about membership.")}`;
  return (
    <div className="hidden md:block border-b border-zinc-900 bg-zinc-950/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between text-xs text-zinc-300">
        <div className="flex items-center gap-4">
          <a className="hover:text-white" href={`tel:${BRAND.phone}`}>Call: {BRAND.phone}</a>
          <a className="hover:text-white" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="hover:text-white" href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <div className="text-zinc-400">{BRAND.addressShort}</div>
      </div>
    </div>
  );
}
