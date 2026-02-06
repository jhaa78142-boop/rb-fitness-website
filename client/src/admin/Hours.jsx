import React from "react";
import Button from "../components/Button";
import { api } from "../lib/api";

export default function Hours() {
  const [hours, setHours] = React.useState({ mon:"",tue:"",wed:"",thu:"",fri:"",sat:"",sun:"" });
  const [msg, setMsg] = React.useState("");

  async function load() {
    const res = await api.get("/api/hours");
    setHours(res.data);
  }
  React.useEffect(() => { load(); }, []);

  function onChange(e) {
    setHours(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function save() {
    setMsg("Saving...");
    await api.put("/api/hours", hours);
    setMsg("Saved ✅");
    setTimeout(() => setMsg(""), 1500);
  }

  const fields = [
    ["mon", "Monday"], ["tue", "Tuesday"], ["wed", "Wednesday"],
    ["thu", "Thursday"], ["fri", "Friday"], ["sat", "Saturday"], ["sun", "Sunday"],
  ];

  return (
    <div>
      <div className="font-extrabold text-xl">Weekly Hours</div>
      <p className="text-sm text-zinc-400 mt-1">Update weekly timings shown on the site.</p>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {fields.map(([k, label]) => (
          <div key={k}>
            <label className="text-xs text-zinc-500">{label}</label>
            <input name={k} value={hours[k]} onChange={onChange}
              className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm outline-none focus:border-yellow-500" />
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-3 items-center">
        <Button onClick={save}>Save</Button>
        {msg && <div className="text-sm text-zinc-400">{msg}</div>}
      </div>
    </div>
  );
}
