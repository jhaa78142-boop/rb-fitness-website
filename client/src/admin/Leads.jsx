import React from "react";
import { api } from "../lib/api";
import Button from "../components/Button";

const statuses = ["New", "Contacted", "Converted", "Closed"];

export default function Leads() {
  const [items, setItems] = React.useState([]);
  const [q, setQ] = React.useState("");
  const [status, setStatus] = React.useState("");

  async function load() {
    const res = await api.get("/api/leads", { params: { q, status } });
    setItems(res.data);
  }

  React.useEffect(() => { load(); }, []);

  async function updateLead(id, patch) {
    await api.patch(`/api/leads/${id}`, patch);
    await load();
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="font-extrabold text-xl">Leads</div>
          <div className="text-sm text-zinc-400">Manage inquiries and update status.</div>
        </div>
        <div className="flex flex-wrap gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name/phone"
            className="rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <select value={status} onChange={(e) => setStatus(e.target.value)}
            className="rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500">
            <option value="">All statuses</option>
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <Button onClick={load} variant="secondary">Filter</Button>
        </div>
      </div>

      <div className="mt-6 overflow-auto rounded-3xl border border-zinc-900">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-zinc-950">
            <tr className="text-left text-zinc-300">
              <th className="p-3">Name</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Interest</th>
              <th className="p-3">Status</th>
              <th className="p-3">Created</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(it => (
              <tr key={it._id} className="border-t border-zinc-900">
                <td className="p-3">
                  <div className="font-semibold text-zinc-100">{it.name}</div>
                  <div className="text-xs text-zinc-400">{it.goal || ""}</div>
                </td>
                <td className="p-3 text-zinc-200">{it.phone}</td>
                <td className="p-3 text-zinc-300">{it.serviceInterest}</td>
                <td className="p-3">
                  <select value={it.status} onChange={(e) => updateLead(it._id, { status: e.target.value })}
                    className="rounded-xl bg-zinc-950 border border-zinc-800 px-2 py-1 outline-none focus:border-yellow-500">
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="p-3 text-zinc-400">{new Date(it.createdAt).toLocaleString()}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <Button as="a" href={`https://wa.me/91${it.phone}?text=${encodeURIComponent("Hi! This is RB Fitness. We received your inquiry.")}`} target="_blank" rel="noreferrer" variant="secondary">WhatsApp</Button>
                    <Button as="a" href={`tel:${it.phone}`} variant="ghost">Call</Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td className="p-4 text-zinc-500" colSpan="6">No leads yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
