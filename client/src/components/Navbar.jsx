import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.webp";
import Button from "./Button";
import { BRAND } from "../config";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/schedule", label: "Schedule" },
  { to: "/pricing", label: "Pricing" },
  { to: "/nutrition", label: "Nutrition" },
  { to: "/gallery", label: "Gallery" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to book a free trial.")}`;

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/75 backdrop-blur border-b border-zinc-900">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="RB Fitness logo" className="h-10 w-10 rounded-full" />
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight">{BRAND.name}</div>
            <div className="text-xs text-zinc-400">Virar West • {BRAND.tagline}</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map(i => (
            <NavLink
              key={i.to}
              to={i.to}
              className={({isActive}) =>
                `px-3 py-2 rounded-xl text-sm ${isActive ? "text-white bg-zinc-900" : "text-zinc-300 hover:text-white hover:bg-zinc-900"}`
              }
            >
              {i.label}
            </NavLink>
          ))}
          <Button as="a" href={wa} target="_blank" rel="noreferrer" className="ml-2">Book Free Trial</Button>
        </nav>

        <button className="lg:hidden p-2 rounded-xl hover:bg-zinc-900" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          <span className="block w-6 h-0.5 bg-zinc-200 mb-1"></span>
          <span className="block w-6 h-0.5 bg-zinc-200 mb-1"></span>
          <span className="block w-6 h-0.5 bg-zinc-200"></span>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-zinc-900">
          <div className="mx-auto max-w-6xl px-4 py-3 grid grid-cols-2 gap-2">
            {nav.map(i => (
              <NavLink key={i.to} to={i.to} onClick={() => setOpen(false)}
                className={({isActive}) =>
                  `px-3 py-2 rounded-xl text-sm ${isActive ? "text-white bg-zinc-900" : "text-zinc-300 hover:text-white hover:bg-zinc-900"}`
                }>
                {i.label}
              </NavLink>
            ))}
            <Button as="a" href={`tel:${BRAND.phone}`} variant="secondary">Call</Button>
            <Button as="a" href={wa} target="_blank" rel="noreferrer">WhatsApp</Button>
          </div>
        </div>
      )}
    </header>
  );
}
