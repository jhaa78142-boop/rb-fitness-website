import React from "react";
import { Helmet } from "react-helmet-async";
import { BRAND } from "../config";
import logo from "../assets/logo.webp";

export default function SEO({ title, description, path="/" }) {
  const fullTitle = title ? `${title} — ${BRAND.name}` : `${BRAND.name} — Virar West`;
  const desc = description || "RB Fitness Gym & Nutrition in Virar West: strength training, fat loss, personal training and nutrition guidance.";
  const url = (import.meta.env.VITE_SITE_URL || "http://localhost:5173") + path;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    "name": BRAND.name,
    "telephone": BRAND.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": BRAND.addressFull,
      "addressLocality": "Virar West",
      "addressRegion": "Maharashtra",
      "postalCode": "401303",
      "addressCountry": "IN"
    },
    "sameAs": [BRAND.instagram],
    "url": url
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={logo} />
      <link rel="canonical" href={url} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
