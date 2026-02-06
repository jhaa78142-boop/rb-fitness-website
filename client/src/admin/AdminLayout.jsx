import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Container from "../components/Container";
import Button from "../components/Button";
import { clearToken } from "../lib/storage";
import { setAuthToken } from "../lib/api";

const links = [
  { to: "/admin", label: "Overview" },
  { to: "/admin/leads", label: "Leads" },
  { to: "/admin/pricing", label: "Pricing" },
  { to: "/admin/programs", label: "Programs" },
  { to: "/admin/hours", label: "Hours" },
  { to: "/admin/gallery", label: "Gallery" },
  { to: "/admin/testimonials", label: "Testimonials" },
  { to: "/admin/faqs", label: "FAQs" },
  { to: "/admin/settings", label: "Settings" },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  function logout() {
    clearToken();
    setAuthToken(null);
    navigate("/admin/login");
  }

  return (
    <div className="min-h-screen">
      <div className="border-b border-zinc-900 bg-zinc-950/75 backdrop-blur sticky top-0 z-40">
        <Container className="py-3 flex items-center justify-between">
          <div className="font-extrabold">RB Fitness • Admin</div>
          <div className="flex items-center gap-2">
            <Button as="a" href="/" variant="ghost">View site</Button>
            <Button onClick={logout} variant="secondary">Logout</Button>
          </div>
        </Container>
      </div>

      <Container className="py-6 grid lg:grid-cols-[240px_1fr] gap-6">
        <aside className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-3 h-fit">
          <div className="text-xs uppercase tracking-widest text-zinc-500 px-3 py-2">Manage</div>
          <div className="flex flex-col">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to==="/admin"}
                className={({isActive}) => `px-3 py-2 rounded-2xl text-sm ${isActive ? "bg-zinc-900 text-white" : "text-zinc-300 hover:bg-zinc-900 hover:text-white"}`}>
                {l.label}
              </NavLink>
            ))}
          </div>
        </aside>

        <main className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
          <Outlet />
        </main>
      </Container>
    </div>
  );
}
