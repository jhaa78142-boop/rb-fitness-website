import React from "react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import SEO from "../components/SEO";
import team from "../assets/team.webp";
import listing from "../assets/listing.jpg";

const items = [
  { title: "RB Fitness Community", src: team },
  { title: "Business Listing", src: listing },
];

export default function Gallery() {
  const [open, setOpen] = React.useState(null);

  return (
    <>
      <SEO title="Gallery" path="/gallery" />
      <Container className="pt-10">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside the gym"
          subtitle="Replace these placeholders with real gym photos. Admin can also add gallery items via dashboard."
        />

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((it) => (
            <button key={it.title} onClick={() => setOpen(it)} className="text-left rounded-3xl border border-zinc-900 bg-zinc-950/50 overflow-hidden shadow-soft hover:border-zinc-700 transition">
              <img src={it.src} alt={it.title} className="w-full h-56 object-cover" loading="lazy" />
              <div className="p-4 text-sm font-semibold">{it.title}</div>
            </button>
          ))}
        </div>

        {open && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setOpen(null)}>
            <div className="max-w-3xl w-full rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950" onClick={(e) => e.stopPropagation()}>
              <img src={open.src} alt={open.title} className="w-full max-h-[70vh] object-contain bg-black" />
              <div className="p-4 flex items-center justify-between">
                <div className="font-semibold">{open.title}</div>
                <button onClick={() => setOpen(null)} className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800">Close</button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
