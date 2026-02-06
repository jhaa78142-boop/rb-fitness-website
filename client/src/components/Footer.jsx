import React from "react";
import Container from "./Container";
import logo from "../assets/logo.webp";
import { BRAND } from "../config";

export default function Footer() {
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to inquire about membership.")}`;
  return (
    <footer className="border-t border-zinc-900 mt-16">
      <Container className="py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="RB Fitness logo" className="h-10 w-10 rounded-full" />
            <div>
              <div className="font-extrabold">{BRAND.name}</div>
              <div className="text-sm text-zinc-400">{BRAND.tagline}</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-zinc-400">
            Strength training, fat loss transformations, personal training, conditioning and nutrition guidance — built for consistency.
          </p>
        </div>

        <div className="text-sm">
          <div className="font-semibold mb-2">Contact</div>
          <div className="text-zinc-300">{BRAND.addressFull}</div>
          <div className="mt-2 flex flex-col gap-1">
            <a className="text-zinc-300 hover:text-white" href={`tel:${BRAND.phone}`}>Call: {BRAND.phone}</a>
            <a className="text-zinc-300 hover:text-white" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="text-zinc-300 hover:text-white" href={BRAND.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>

        <div className="text-sm">
          <div className="font-semibold mb-2">Hours</div>
          <div className="text-zinc-300 grid grid-cols-2 gap-y-1">
            <span>Mon–Sat</span><span>05:30–23:00</span>
            <span>Sunday</span><span>08:00–19:00</span>
          </div>
          <div className="mt-4 text-xs text-zinc-500">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}
