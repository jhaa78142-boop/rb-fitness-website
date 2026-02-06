import React from 'react'

export default function CTA(){
  return (
    <div className="fixed right-4 bottom-4 md:bottom-8 md:right-8 flex flex-col gap-3 z-40">
      <a href="tel:8983955346" className="bg-brand text-white px-4 py-2 rounded shadow">Call</a>
      <a href="https://wa.me/8983955346" className="bg-green-600 text-white px-4 py-2 rounded shadow">WhatsApp</a>
      <a href="/contact" className="bg-accent text-black px-4 py-2 rounded shadow">Join Now</a>
    </div>
  )
}
