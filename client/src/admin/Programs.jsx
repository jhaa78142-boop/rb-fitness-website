import React from "react";
import Button from "../components/Button";
import { api } from "../lib/api";

export default function Programs() {
  const [items, setItems] = React.useState([]);
  const [form, setForm] = React.useState({ title: "", description: "", bullets: "" });

  async function load() {
    const res = await api.get("/api/programs");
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
      description: form.description.trim(),
      bullets: form.bullets.split("\n").map(s => s.trim()).filter(Boolean),
      isActive: true
    };
    await api.post("/api/programs", payload);
    setForm({ title: "", description: "", bullets: "" });
    await load();
  }

  async function remove(id) {
    await api.delete(`/api/programs/${id}`);
    await load();
  }

  async function toggle(id, isActive) {
    await api.patch(`/api/programs/${id}`, { isActive: !isActive });
    await load();
  }

  return (
    <div>
      <div className="font-extrabold text-xl">Programs</div>
      <p className="text-sm text-zinc-400 mt-1">Enable/disable optional items like Zumba or Ice Bath.</p>

      <form className="mt-6 grid md:grid-cols-2 gap-4" onSubmit={create}>
        <div className="space-y-3">
          <input name="title" value={form.title} onChange={onChange} placeholder="Program title"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <textarea name="description" value={form.description} onChange={onChange} rows="4" placeholder="Short description"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <Button type="submit">Add program</Button>
        </div>
        <div>
          <textarea name="bullets" value={form.bullets} onChange={onChange} rows="8"
            placeholder="Bullets (one per line)"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
        </div>
      </form>

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        {items.map(it => (
          <div key={it._id} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-bold">{it.title}</div>
                <div className="text-xs text-zinc-400">{it.isActive ? "Active" : "Disabled"}</div>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => toggle(it._id, it.isActive)} variant="secondary">{it.isActive ? "Disable" : "Enable"}</Button>
                <Button onClick={() => remove(it._id)} variant="danger">Delete</Button>
              </div>
            </div>
            <div className="mt-3 text-sm text-zinc-300">{it.description}</div>
            <ul className="mt-3 text-sm text-zinc-300 space-y-1">
              {(it.bullets || []).map(f => <li key={f}>• {f}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
