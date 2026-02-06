import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";

const sample = [
  { name: "Member", rating: 5, text: "Supportive environment and disciplined training. Great energy inside the gym." },
  { name: "Member", rating: 5, text: "Good coaching and solid workouts. Consistency becomes easier here." },
  { name: "Member", rating: 4, text: "Nice setup, clean vibe, and helpful trainers." },
  { name: "Member", rating: 5, text: "Best place in Virar West for strength + transformation work." },
  { name: "Member", rating: 5, text: "Training and nutrition guidance helped me stay on track." },
];

function Stars({ n }) {
  return <div className="text-yellow-400">{Array.from({ length: 5 }).map((_, i) => (i < n ? "★" : "☆")).join("")}</div>;
}

export default function Testimonials() {
  return (
    <>
      <SEO title="Testimonials" path="/testimonials" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="Testimonials"
          title="What members say"
          subtitle="These are sample testimonials. Replace with real reviews or add via Admin dashboard."
        />
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {sample.map((t, idx) => (
            <div key={idx} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
              <Stars n={t.rating} />
              <p className="mt-3 text-zinc-300">{t.text}</p>
              <div className="mt-4 text-sm text-zinc-400 font-semibold">{t.name}</div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
