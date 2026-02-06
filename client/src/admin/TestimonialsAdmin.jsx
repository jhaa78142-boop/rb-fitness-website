import React from "react";
import Button from "../components/Button";
import { api } from "../lib/api";

export default function TestimonialsAdmin() {
  const [items, setItems] = React.useState([]);
  const [form, setForm] = React.useState({ name:"", rating:5, text:"" });

  async function load() {
    const res = await api.get("/api/testimonials");
    setItems(res.data);
  }
  React.useEffect(() => { load(); }, []);

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function create(e) {
    e.preventDefault();
    await api.post("/api/testimonials", { ...form, rating: Number(form.rating) });
    setForm({ name:"", rating:5, text:"" });
    await load();
  }

  async function remove(id) {
    await api.delete(`/api/testimonials/${id}`);
    await load();
  }

  return (
    <div>
      <div className="font-extrabold text-xl">Testimonials</div>
      <form className="mt-6 grid md:grid-cols-2 gap-4" onSubmit={create}>
        <div className="space-y-3">
          <input name="name" value={form.name} onChange={onChange} placeholder="Name"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <select name="rating" value={form.rating} onChange={onChange}
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500">
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} stars</option>)}
          </select>
          <textarea name="text" value={form.text} onChange={onChange} rows="5" placeholder="Testimonial text"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <Button type="submit">Add</Button>
        </div>
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-4 text-sm text-zinc-400">
          Use real member reviews once available. Keep testimonials factual and consented.
        </div>
      </form>

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        {items.map(it => (
          <div key={it._id} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-bold">{it.name} • {it.rating}★</div>
                <div className="mt-2 text-sm text-zinc-300">{it.text}</div>
              </div>
              <Button onClick={() => remove(it._id)} variant="danger">Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
