import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import Button from "../components/Button";
import { BRAND } from "../config";

const programs = [
  { title: "Strength Training / Bodybuilding", who: "Muscle gain, strength and physique.", points: ["Progressive overload", "Technique-first training", "Structured plans"] },
  { title: "Fat Loss / Transformation", who: "Reduce fat, improve stamina and tone.", points: ["Consistency systems", "Workouts that burn", "Accountability"] },
  { title: "Personal Training (PT)", who: "1:1 coaching for faster progress.", points: ["Form correction", "Customized plan", "Goal tracking"] },
  { title: "Strength & Cardio", who: "Fitness, stamina, performance.", points: ["Intervals + strength", "Better conditioning", "Full-body sessions"] },
  { title: "CrossFit-style Training", who: "High-intensity circuit training.", points: ["Full-body workouts", "Functional movement", "Energy + endurance"] },
  { title: "Nutrition Guidance + Supplements", who: "Better results with nutrition support.", points: ["Nutrition consultation", "Supplement guidance", "Practical habits"] },
];

export default function Programs() {
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to know more about your programs.")}`;
  return (
    <>
      <SEO title="Programs" path="/programs" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="Programs"
          title="Choose your track. Build your results."
          subtitle="Select a program that fits your goal — strength, fat loss, personal training, conditioning, or nutrition support."
        />

        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {programs.map(p => (
            <div key={p.title} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
              <div className="font-extrabold text-lg">{p.title}</div>
              <div className="mt-1 text-sm text-zinc-400">{p.who}</div>
              <ul className="mt-4 text-zinc-300 space-y-1 text-sm">
                {p.points.map(x => <li key={x}>• {x}</li>)}
              </ul>
              <div className="mt-6 flex gap-3">
                <Button as="a" href={wa} target="_blank" rel="noreferrer">Inquire on WhatsApp</Button>
                <Button as="a" href="/contact" variant="secondary">Contact</Button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
