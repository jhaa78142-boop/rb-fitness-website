import React from "react";
import Button from "../components/Button";
import { api } from "../lib/api";

export default function GalleryAdmin() {
  const [items, setItems] = React.useState([]);
  const [form, setForm] = React.useState({ title: "", imageUrl: "", tags: "" });

  async function load() {
    const res = await api.get("/api/gallery");
    setItems(res.data);
  }
  React.useEffect(() => { load(); }, []);

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function create(e) {
    e.preventDefault();
    await api.post("/api/gallery", {
      title: form.title.trim(),
      imageUrl: form.imageUrl.trim(),
      tags: form.tags.split(",").map(s => s.trim()).filter(Boolean)
    });
    setForm({ title: "", imageUrl: "", tags: "" });
    await load();
  }

  async function remove(id) {
    await api.delete(`/api/gallery/${id}`);
    await load();
  }

  return (
    <div>
      <div className="font-extrabold text-xl">Gallery</div>
      <p className="text-sm text-zinc-400 mt-1">Store image URLs here. (No upload flow by default.)</p>

      <form className="mt-6 grid md:grid-cols-2 gap-4" onSubmit={create}>
        <div className="space-y-3">
          <input name="title" value={form.title} onChange={onChange} placeholder="Title"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <input name="imageUrl" value={form.imageUrl} onChange={onChange} placeholder="Image URL"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <input name="tags" value={form.tags} onChange={onChange} placeholder="Tags (comma-separated)"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <Button type="submit">Add item</Button>
        </div>
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-4 text-sm text-zinc-400">
          Tip: Use Google Drive “share image” links or any CDN URL for images.
        </div>
      </form>

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        {items.map(it => (
          <div key={it._id} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-bold">{it.title}</div>
                <div className="text-xs text-zinc-400">{(it.tags||[]).join(", ")}</div>
              </div>
              <Button onClick={() => remove(it._id)} variant="danger">Delete</Button>
            </div>
            {it.imageUrl && <img src={it.imageUrl} alt={it.title} className="mt-3 w-full h-48 object-cover rounded-2xl border border-zinc-900" />}
          </div>
        ))}
      </div>
    </div>
  );
}
