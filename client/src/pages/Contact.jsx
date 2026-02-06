import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import Button from "../components/Button";
import { BRAND } from "../config";
import { api } from "../lib/api";

export default function Contact() {
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to inquire.")}`;

  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    serviceInterest: "Membership Inquiry",
    goal: "",
    message: ""
  });
  const [status, setStatus] = React.useState({ type: "idle", msg: "" });

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    setStatus({ type: "loading", msg: "Submitting..." });

    if (!form.name.trim() || !form.phone.trim()) {
      setStatus({ type: "error", msg: "Name and phone are required." });
      return;
    }

    try {
      await api.post("/api/leads", { ...form, sourcePage: "contact" });
      setStatus({ type: "ok", msg: "Submitted! We will contact you soon." });
      setForm({ name: "", phone: "", email: "", serviceInterest: "Membership Inquiry", goal: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", msg: err?.response?.data?.message || "Something went wrong." });
    }
  }

  return (
    <>
      <SEO title="Contact" path="/contact" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          subtitle="Call, WhatsApp, or submit the form. Leads will be stored in the admin dashboard."
        />

        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
            <div className="font-bold text-lg">RB Fitness Gym & Nutrition</div>
            <div className="mt-2 text-zinc-300 text-sm">{BRAND.addressFull}</div>

            <div className="mt-4 text-sm text-zinc-400">
              <div className="font-semibold text-zinc-200">Hours</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-2xl border border-zinc-900 p-3">Mon–Sat: 05:30–23:00</div>
                <div className="rounded-2xl border border-zinc-900 p-3">Sun: 08:00–19:00</div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button as="a" href={`tel:${BRAND.phone}`} variant="secondary">Call</Button>
              <Button as="a" href={wa} target="_blank" rel="noreferrer">WhatsApp</Button>
              <Button as="a" href={BRAND.instagram} target="_blank" rel="noreferrer" variant="ghost">Instagram</Button>
            </div>

            <div className="mt-8">
              <div className="text-sm text-zinc-400 mb-2">Map (replace embed URL in Settings or code)</div>
              <div className="rounded-3xl overflow-hidden border border-zinc-900 bg-zinc-950">
                <iframe
                  title="RB Fitness Map"
                  src="https://www.google.com/maps?q=Virar%20West%20Shreeram%20Complex%20Star%20Era&output=embed"
                  className="w-full h-64"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
            <div className="font-bold text-lg">Inquiry Form</div>
            <form className="mt-4 space-y-3" onSubmit={submit}>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-400">Name *</label>
                  <input name="name" value={form.name} onChange={onChange}
                    className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Phone *</label>
                  <input name="phone" value={form.phone} onChange={onChange}
                    className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-400">Email</label>
                  <input name="email" value={form.email} onChange={onChange}
                    className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Service Interest</label>
                  <select name="serviceInterest" value={form.serviceInterest} onChange={onChange}
                    className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500">
                    <option>Membership Inquiry</option>
                    <option>Free Trial Booking</option>
                    <option>Personal Training Inquiry</option>
                    <option>Nutrition Consultation Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-zinc-400">Goal</label>
                <input name="goal" value={form.goal} onChange={onChange}
                  placeholder="Fat loss / Muscle gain / Strength / Fitness"
                  className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500" />
              </div>

              <div>
                <label className="text-xs text-zinc-400">Message</label>
                <textarea name="message" value={form.message} onChange={onChange} rows="4"
                  className="mt-1 w-full rounded-2xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-yellow-500"
                />
              </div>

              {status.type !== "idle" && (
                <div className={`text-sm ${status.type === "ok" ? "text-green-400" : status.type === "error" ? "text-red-400" : "text-zinc-400"}`}>
                  {status.msg}
                </div>
              )}

              <div className="flex gap-3">
                <Button type="submit">Submit</Button>
                <Button as="a" href={wa} target="_blank" rel="noreferrer" variant="secondary">WhatsApp Instead</Button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </>
  );
}
