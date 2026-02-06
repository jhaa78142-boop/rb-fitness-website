import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import { BRAND } from "../config";

const rows = [
  ["Monday", BRAND.hoursDefault.mon],
  ["Tuesday", BRAND.hoursDefault.tue],
  ["Wednesday", BRAND.hoursDefault.wed],
  ["Thursday", BRAND.hoursDefault.thu],
  ["Friday", BRAND.hoursDefault.fri],
  ["Saturday", BRAND.hoursDefault.sat],
  ["Sunday", BRAND.hoursDefault.sun],
];

export default function Schedule() {
  return (
    <>
      <SEO title="Schedule" path="/schedule" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="Schedule"
          title="Weekly hours"
          subtitle="These are the default timings. Admin can update them later from the dashboard."
        />

        <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950/50">
          <div className="grid grid-cols-2 text-sm">
            {rows.map(([d, t]) => (
              <React.Fragment key={d}>
                <div className="p-4 border-b border-zinc-900 text-zinc-200 font-semibold">{d}</div>
                <div className="p-4 border-b border-zinc-900 text-zinc-300">{t}</div>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mt-8 text-sm text-zinc-400">
          Want to book a free trial? Use WhatsApp from the bottom sticky bar (mobile) or call directly.
        </div>
      </Container>
    </>
  );
}
