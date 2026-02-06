import React from "react";
import Button from "../components/Button";
import { api } from "../lib/api";

export default function FAQs() {
  const [items, setItems] = React.useState([]);
  const [form, setForm] = React.useState({ question:"", answer:"" });

  async function load() {
    const res = await api.get("/api/faqs");
    setItems(res.data);
  }
  React.useEffect(() => { load(); }, []);

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function create(e) {
    e.preventDefault();
    await api.post("/api/faqs", form);
    setForm({ question:"", answer:"" });
    await load();
  }

  async function remove(id) {
    await api.delete(`/api/faqs/${id}`);
    await load();
  }

  return (
    <div>
      <div className="font-extrabold text-xl">FAQs</div>
      <form className="mt-6 grid md:grid-cols-2 gap-4" onSubmit={create}>
        <div className="space-y-3">
          <input name="question" value={form.question} onChange={onChange} placeholder="Question"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <textarea name="answer" value={form.answer} onChange={onChange} rows="5" placeholder="Answer"
            className="w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <Button type="submit">Add</Button>
        </div>
        <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-4 text-sm text-zinc-400">
          Example: “Do you offer free trials?”, “What are gym timings?”, “Is personal training available?”.
        </div>
      </form>

      <div className="mt-8 space-y-3">
        {items.map(it => (
          <div key={it._id} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-bold">{it.question}</div>
                <div className="mt-2 text-sm text-zinc-300">{it.answer}</div>
              </div>
              <Button onClick={() => remove(it._id)} variant="danger">Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
