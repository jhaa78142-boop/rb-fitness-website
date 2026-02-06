import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import Button from "../components/Button";
import { BRAND } from "../config";

const samplePlans = [
  { title: "Monthly", price: null, features: ["Full gym access", "Basic guidance", "Community environment"] },
  { title: "Quarterly", price: null, features: ["Better value", "Progress tracking", "Priority support"] },
  { title: "Yearly", price: null, features: ["Best value", "Consistency advantage", "Long-term results"] },
  { title: "Personal Training", price: null, features: ["1:1 coaching", "Customized plan", "Goal tracking"] },
];

export default function Pricing() {
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! Please share membership fees and available packages.")}`;
  return (
    <>
      <SEO title="Pricing" path="/pricing" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="Pricing"
          title="Packages that fit your goal"
          subtitle="Exact fees are provided on request. Admin can later enable public prices from the dashboard."
        />

        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {samplePlans.map(p => (
            <div key={p.title} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-extrabold text-lg">{p.title}</div>
                  <div className="text-sm text-zinc-400">{p.price ? `₹${p.price}` : "Request pricing"}</div>
                </div>
                <Button as="a" href={wa} target="_blank" rel="noreferrer">Get Fees</Button>
              </div>
              <ul className="mt-4 text-sm text-zinc-300 space-y-1">
                {p.features.map(x => <li key={x}>• {x}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-zinc-900 bg-zinc-950/60 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="font-extrabold text-xl">Want the best plan for your goal?</div>
            <div className="text-zinc-400">Tell us your target (fat loss / muscle gain / strength) and we’ll guide you.</div>
          </div>
          <div className="flex gap-3">
            <Button as="a" href={wa} target="_blank" rel="noreferrer">WhatsApp Now</Button>
            <Button as="a" href="/contact" variant="secondary">Contact</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
