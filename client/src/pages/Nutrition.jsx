import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import Button from "../components/Button";
import { BRAND } from "../config";

const categories = ["Whey Protein", "Creatine", "Vitamins", "Pre-workout", "Electrolytes", "Healthy snacks"];

export default function Nutrition() {
  const wa = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want a nutrition consultation / supplement guidance.")}`;
  return (
    <>
      <SEO title="Nutrition" path="/nutrition" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="Nutrition"
          title="Training + nutrition = results"
          subtitle="Nutrition guidance and supplement support to help you recover better, train harder, and stay consistent."
        />

        <div className="mt-8 grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
            <div className="font-bold text-lg">Nutrition guidance</div>
            <p className="mt-3 text-zinc-400 text-sm">
              Get practical guidance based on your goal — fat loss, muscle gain, strength, or overall wellness. Keep it realistic and sustainable.
            </p>
            <div className="mt-6">
              <Button as="a" href={wa} target="_blank" rel="noreferrer">Talk to Nutrition Team</Button>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6 shadow-soft">
            <div className="font-bold text-lg">Supplement categories</div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-zinc-300">
              {categories.map(c => (
                <div key={c} className="rounded-2xl border border-zinc-900 p-3">{c}</div>
              ))}
            </div>
            <div className="mt-6 text-xs text-zinc-500">
              No online checkout is included by default. Admin can manage categories later.
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
