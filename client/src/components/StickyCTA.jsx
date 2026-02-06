import React from "react";
import Button from "./Button";
import { BRAND } from "../config";

export default function StickyCTA() {
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to join.")}`;
  return (
    <div className="fixed bottom-3 left-0 right-0 z-50 md:hidden">
      <div className="mx-auto max-w-6xl px-4">
        <div className="bg-zinc-950/85 border border-zinc-900 backdrop-blur rounded-2xl p-2 shadow-soft flex gap-2">
          <Button as="a" href={`tel:${BRAND.phone}`} variant="secondary" className="w-full">Call</Button>
          <Button as="a" href={wa} target="_blank" rel="noreferrer" className="w-full">WhatsApp</Button>
        </div>
      </div>
    </div>
  );
}
