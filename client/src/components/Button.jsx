import React from "react";

export default function Button({ as: As="button", className="", variant="primary", ...props }) {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-950";
  const variants = {
    primary: "bg-yellow-500 text-zinc-950 hover:bg-yellow-400 focus:ring-yellow-400 shadow-soft",
    secondary: "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 focus:ring-zinc-500",
    danger: "bg-red-600 text-white hover:bg-red-500 focus:ring-red-400",
    ghost: "bg-transparent border border-zinc-700 hover:bg-zinc-900 focus:ring-zinc-600",
  };
  return <As className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props} />;
}
