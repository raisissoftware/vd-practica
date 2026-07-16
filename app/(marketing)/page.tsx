import { Metadata } from "next";
import HeroLanding from "@/components/sections/hero-landing";
import { ServicesGrid } from "@/components/sections/home-redesign/services";
import { AssessmentCta } from "@/components/sections/home-redesign/assessment-cta";
import { LeadCaptureForm } from "@/components/sections/home-redesign/lead-capture";
import { FaqSection } from "@/components/sections/home-redesign/faq-section";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Digitalizare Afaceri România | Evaluare Maturitate Digitală | VreauDigitalizare",
  description: "Ajutăm IMM-urile din România să crească prin transformare digitală, automatizări de fluxuri, implementare CRM/ERP și migrare în cloud.",
  alternates: {
    canonical: "https://vreaudigitalizare.eu",
    languages: {
      "ro": "https://vreaudigitalizare.eu",
      "x-default": "https://vreaudigitalizare.eu",
    },
  },
  openGraph: {
    title: "Digitalizare Afaceri România | Evaluare Maturitate Digitală | VreauDigitalizare",
    description: "Ajutăm IMM-urile din România să crească prin transformare digitală, automatizări de fluxuri, implementare CRM/ERP și migrare în cloud.",
    url: "https://vreaudigitalizare.eu",
    siteName: "VreauDigitalizare",
    images: [
      {
        url: "https://vreaudigitalizare.eu/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VreauDigitalizare - Transformare digitala IMM",
      },
    ],
    locale: "ro_RO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digitalizare Afaceri România",
    description: "Ajutăm IMM-urile să crească prin automatizări și soluții software personalizate.",
    images: ["https://vreaudigitalizare.eu/og-image.jpg"],
  },
  other: {
    "geo.region": "RO",
    "geo.placename": "Romania",
    "geo.position": "44.4268;26.1025",
    "ICBM": "44.4268, 26.1025",
  }
};

export default async function IndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://vreaudigitalizare.eu/#organization",
        "name": "VreauDigitalizare",
        "url": "https://vreaudigitalizare.eu",
        "logo": "https://vreaudigitalizare.eu/logo.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+40-000-000-000",
          "contactType": "customer service",
          "areaServed": "RO",
          "availableLanguage": "Romanian"
        },
        "sameAs": [
          "https://www.linkedin.com/company/vreaudigitalizare",
          "https://www.facebook.com/vreaudigitalizare"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://vreaudigitalizare.eu/#website",
        "url": "https://vreaudigitalizare.eu",
        "name": "VreauDigitalizare",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://vreaudigitalizare.eu/blog?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://vreaudigitalizare.eu/#localbusiness",
        "name": "VreauDigitalizare",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "RO"
        },
        "areaServed": "Romania"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroLanding />
      <Reveal><ServicesGrid /></Reveal>
      <Reveal><AssessmentCta /></Reveal>
      <Reveal><LeadCaptureForm /></Reveal>
      <Reveal><FaqSection /></Reveal>
    </>
  );
}
