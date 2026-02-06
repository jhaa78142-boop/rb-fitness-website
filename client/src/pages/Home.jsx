import React from "react";
import { motion } from "framer-motion";
import Container from "../components/Container";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import team from "../assets/team.webp";
import logo from "../assets/logo.webp";
import { BRAND } from "../config";

const features = [
  { title: "Strength Training", desc: "Build power and muscle with progressive programs.", icon: "💪" },
  { title: "Fat Loss", desc: "Structured training + consistency-focused guidance.", icon: "🔥" },
  { title: "Personal Training", desc: "1:1 coaching for faster results and form correction.", icon: "🎯" },
  { title: "Strength & Cardio", desc: "Conditioning sessions for stamina and performance.", icon: "⚡" },
  { title: "CrossFit-style", desc: "High-intensity circuits for full-body fitness.", icon: "🏋️" },
  { title: "Nutrition Support", desc: "Nutrition guidance and supplement support.", icon: "🥗" },
];

export default function Home() {
  const waJoin = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to join. Please share membership details.")}`;
  const waTrial = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent("Hi RB Fitness! I want to book a free trial.")}`;

  return (
    <>
      <SEO title="Home" path="/" />
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-yellow-500 blur-3xl"></div>
          <div className="absolute top-20 right-0 h-72 w-72 rounded-full bg-red-600 blur-3xl"></div>
        </div>

        <Container className="relative pt-10 sm:pt-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-5xl font-extrabold tracking-tight"
              >
                Train Strong. Live Fit.
                <span className="block text-yellow-400 mt-2">{BRAND.name}</span>
              </motion.h1>

              <p className="mt-4 text-zinc-300 max-w-xl">
                Premium gym experience in <span className="text-white font-semibold">Virar West</span> for strength training, fat loss,
                personal training, conditioning, and nutrition support — built for people who take consistency seriously.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button as="a" href={waJoin} target="_blank" rel="noreferrer">Join Now</Button>
                <Button as="a" href={waTrial} target="_blank" rel="noreferrer" variant="secondary">Book Free Trial</Button>
                <Button as="a" href={`tel:${BRAND.phone}`} variant="ghost">Call</Button>
              </div>

              <div className="mt-6 text-sm text-zinc-400">
                <div className="font-semibold text-zinc-200">Address</div>
                <div>{BRAND.addressShort}</div>
                <div className="mt-2 grid grid-cols-2 gap-2 max-w-md">
                  <div className="rounded-2xl border border-zinc-900 p-3 bg-zinc-950/60">
                    <div className="text-xs text-zinc-400">Mon–Sat</div>
                    <div className="font-semibold">05:30–23:00</div>
                  </div>
                  <div className="rounded-2xl border border-zinc-900 p-3 bg-zinc-950/60">
                    <div className="text-xs text-zinc-400">Sunday</div>
                    <div className="font-semibold">08:00–19:00</div>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-zinc-900 bg-zinc-950/50 shadow-soft overflow-hidden"
            >
              <div className="p-5 flex items-center gap-3 border-b border-zinc-900">
                <img src={logo} alt="RB Fitness" className="h-10 w-10 rounded-full" />
                <div>
                  <div className="font-bold">Community • Discipline • Results</div>
                  <div className="text-xs text-zinc-400">“{BRAND.tagline}”</div>
                </div>
              </div>
              <img src={team} alt="RB Fitness community" className="w-full h-[340px] object-cover" loading="lazy" />
            </motion.div>
          </div>
        </Container>
      </div>

      <Container className="mt-14">
        <SectionHeading
          eyebrow="What we do"
          title="Programs designed for real results"
          subtitle="Train with structure: strength, conditioning, and nutrition support — with a professional environment and accountability."
        />

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-3xl border border-zinc-900 bg-zinc-950/50 p-5 shadow-soft">
              <div className="text-2xl">{f.icon}</div>
              <div className="mt-3 font-bold">{f.title}</div>
              <div className="mt-1 text-sm text-zinc-400">{f.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-zinc-900 bg-zinc-950/60 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="font-extrabold text-xl">Ready to start?</div>
            <div className="text-zinc-400">Book a free trial or get membership details instantly on WhatsApp.</div>
          </div>
          <div className="flex gap-3">
            <Button as="a" href={waTrial} target="_blank" rel="noreferrer">Book Free Trial</Button>
            <Button as="a" href={waJoin} target="_blank" rel="noreferrer" variant="secondary">Join on WhatsApp</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
