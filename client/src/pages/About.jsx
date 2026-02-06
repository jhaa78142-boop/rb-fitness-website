import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import team from "../assets/team.webp";
import { BRAND } from "../config";

export default function About() {
  return (
    <>
      <SEO title="About" path="/about" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="About"
          title="A gym built around discipline"
          subtitle="RB Fitness Gym & Nutrition is designed for people who want structure — strength, fat loss, technique, and consistency."
        />

        <div className="mt-8 grid lg:grid-cols-2 gap-8 items-start">
          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-6">
            <h3 className="font-bold text-lg">Our focus</h3>
            <ul className="mt-4 space-y-2 text-zinc-300">
              <li>• Strength training foundations + progressive overload</li>
              <li>• Fat loss structure: training + accountability</li>
              <li>• Personal training for form correction and faster results</li>
              <li>• Conditioning and strength-cardio sessions</li>
              <li>• Nutrition guidance and supplement support</li>
            </ul>

            <h3 className="mt-8 font-bold text-lg">Facility highlights</h3>
            <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-zinc-300">
              <div className="rounded-2xl border border-zinc-900 p-4">Premium training environment</div>
              <div className="rounded-2xl border border-zinc-900 p-4">Coach-driven culture</div>
              <div className="rounded-2xl border border-zinc-900 p-4">Group training energy</div>
              <div className="rounded-2xl border border-zinc-900 p-4">Nutrition support</div>
            </div>

            <div className="mt-8 text-sm text-zinc-400">
              Address: <span className="text-zinc-200">{BRAND.addressFull}</span>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-900 bg-zinc-950/50 shadow-soft overflow-hidden">
            <img src={team} alt="RB Fitness team" className="w-full h-[420px] object-cover" loading="lazy" />
            <div className="p-5 border-t border-zinc-900">
              <div className="font-bold">Community matters</div>
              <div className="text-sm text-zinc-400">Train in an environment that pushes you — safely, consistently, and professionally.</div>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
