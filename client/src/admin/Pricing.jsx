import React from "react";
import Button from "../components/Button";
import { api } from "../lib/api";

export default function Pricing() {
  const [items, setItems] = React.useState([]);
  const [form, setForm] = React.useState({ title: "", duration: "", price: "", features: "" });

  async function load() {
    const res = await api.get("/api/pricing");
    setItems(res.data);
  }
  React.useEffect(() => { load(); }, []);

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function create(e) {
    e.preventDefault();
    const payload = {
      title: form.title.trim(),
      duration: form.duration.trim(),
      price: form.price ? Number(form.price) : null,
      features: form.features.split("\n").map(s => s.trim()).filter(Boolean),
      isActive: true
    };
    await api.post("/api/pricing", payload);
    setForm({ title: "", duration: "", price: "", features: "" });
    await load();
  }

  async function remove(id) {
    await api.delete(`/api/pricing/${id}`);
    await load();
  }

  async function toggle(id, isActive) {
    await api.patch(`/api/pricing/${id}`, { isActive: !isActive });
    await load();
  }

  return (
    <div>
      <div className="font-extrabold text-xl">Pricing Plans</div>
      <p className="text-sm text-zinc-400 mt-1">Add sample plans now; enable public pricing later via Settings showPrices.</p>

      <form className="mt-6 grid md:grid-cols-2 gap-4" onSubmit={create}>
        <div className="space-y-3">
          <input name="title" value={form.title} onChange={onChange} placeholder="Plan title (Monthly)"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <input name="duration" value={form.duration} onChange={onChange} placeholder="Duration (1 month)"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <input name="price" value={form.price} onChange={onChange} placeholder="Price (optional)"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <Button type="submit">Add plan</Button>
        </div>
        <div>
          <textarea name="features" value={form.features} onChange={onChange} rows="8"
            placeholder="Features (one per line)"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
        </div>
      </form>

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        {items.map(it => (
          <div key={it._id} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-bold">{it.title}</div>
                <div className="text-xs text-zinc-400">{it.duration} • {it.price ? `₹${it.price}` : "No public price"}</div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => toggle(it._id, it.isActive)} variant="secondary">{it.isActive ? "Disable" : "Enable"}</Button>
                <Button onClick={() => remove(it._id)} variant="danger">Delete</Button>
              </div>
            </div>
            <ul className="mt-3 text-sm text-zinc-300 space-y-1">
              {(it.features || []).map(f => <li key={f}>• {f}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
