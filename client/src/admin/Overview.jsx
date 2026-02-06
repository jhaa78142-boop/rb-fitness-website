import React from "react";
import { api } from "../lib/api";

function Stat({ label, value }) {
  return (
    <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-5">
      <div className="text-xs text-zinc-500 uppercase tracking-widest">{label}</div>
      <div className="mt-2 text-3xl font-extrabold">{value}</div>
    </div>
  );
}

export default function Overview() {
  const [stats, setStats] = React.useState({ total: 0, new: 0, contacted: 0, converted: 0 });

  React.useEffect(() => {
    (async () => {
      const res = await api.get("/api/leads/stats");
      setStats(res.data);
    })();
  }, []);

  return (
    <div>
      <div className="font-extrabold text-xl">Overview</div>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Total leads" value={stats.total} />
        <Stat label="New" value={stats.new} />
        <Stat label="Contacted" value={stats.contacted} />
        <Stat label="Converted" value={stats.converted} />
      </div>
      <div className="mt-6 text-sm text-zinc-400">
        Tip: Update prices, programs and hours from the sidebar. Leads come from the Contact page form.
      </div>
    </div>
  );
}
