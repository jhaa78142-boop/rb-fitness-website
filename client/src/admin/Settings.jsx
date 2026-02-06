import React from "react";
import Button from "../components/Button";
import { api } from "../lib/api";

export default function Settings() {
  const [s, setS] = React.useState(null);
  const [msg, setMsg] = React.useState("");

  async function load() {
    const res = await api.get("/api/settings");
    setS(res.data);
  }
  React.useEffect(() => { load(); }, []);

  function onChange(e) {
    const { name, value, type, checked } = e.target;
    setS(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  async function save() {
    setMsg("Saving...");
    await api.put("/api/settings", s);
    setMsg("Saved ✅");
    setTimeout(() => setMsg(""), 1500);
  }

  if (!s) return <div className="text-zinc-400">Loading…</div>;

  return (
    <div>
      <div className="font-extrabold text-xl">Settings</div>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-zinc-500">Business name</label>
          <input name="businessName" value={s.businessName} onChange={onChange}
            className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="text-xs text-zinc-500">Phone</label>
          <input name="phone" value={s.phone} onChange={onChange}
            className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="text-xs text-zinc-500">WhatsApp</label>
          <input name="whatsapp" value={s.whatsapp} onChange={onChange}
            className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
        </div>
        <div>
          <label className="text-xs text-zinc-500">Instagram</label>
          <input name="instagram" value={s.instagram} onChange={onChange}
            className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs text-zinc-500">Full address</label>
          <input name="addressFull" value={s.addressFull} onChange={onChange}
            className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
        </div>

        <div className="md:col-span-2">
          <label className="text-xs text-zinc-500">Map embed URL</label>
          <input name="mapEmbedUrl" value={s.mapEmbedUrl} onChange={onChange}
            className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          <p className="text-xs text-zinc-500 mt-1">Paste Google Maps embed URL here.</p>
        </div>

        <div className="flex items-center gap-3 mt-2">
          <input id="showPrices" name="showPrices" type="checkbox" checked={!!s.showPrices} onChange={onChange}
            className="h-4 w-4 rounded border-zinc-700 bg-zinc-950" />
          <label htmlFor="showPrices" className="text-sm text-zinc-300">Show prices publicly</label>
        </div>
      </div>

      <div className="mt-6 flex gap-3 items-center">
        <Button onClick={save}>Save</Button>
        {msg && <div className="text-sm text-zinc-400">{msg}</div>}
      </div>

      <div className="mt-8 text-xs text-zinc-500">
        Note: Frontend currently uses local constants for some display text. You can extend it to fetch settings on public pages if desired.
      </div>
    </div>
  );
}
