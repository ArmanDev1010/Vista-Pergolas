import { SERVICE_AREAS } from "@/data/areas";
import { BUSINESS, phoneHref } from "@/data/business";

// vistapergolas.com is Vista's live site. This redesign is unlisted until
// it is approved: while LAUNCHED is false every page is noindex and
// robots.txt turns crawlers away.
export const LAUNCHED = false;

// Until then the redesign is shown on its Vercel address, so a shared
// link's preview (its photo) comes from there, not from the old site.
// Vercel sets VERCEL_PROJECT_PRODUCTION_URL (server only; every use of
// BASE_URL is on the server).
const PREVIEW_HOST = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const BASE_URL = !LAUNCHED && PREVIEW_HOST ? `https://${PREVIEW_HOST}` : "https://vistapergolas.com";

// Next.js metadata doesn't deep-merge openGraph between the layout and a
// page, so every page builds its own here.
export function buildPageMetadata({ title, description, path = "", image = "/images/projects/hillside-retreat/1.jpg" }) {
  const url = `${BASE_URL}${path}`;
  const ogTitle = title ? `${title} | ${BUSINESS.name}` : BUSINESS.name;
  return {
    // The layout's "%s | Vista Pergolas" template skips the root page, so
    // the homepage spells its title out.
    ...(title && { title: path === "" ? { absolute: ogTitle } : title }),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: BUSINESS.name,
      locale: "en_US",
      type: "website",
      images: [{ url: image, alt: ogTitle }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [image] },
  };
}

export function buildBusinessSchema() {
  const { address } = BUSINESS;
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${BASE_URL}/#business`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: BASE_URL,
    telephone: phoneHref().replace("tel:", ""),
    email: BUSINESS.email,
    image: `${BASE_URL}/images/projects/hillside-retreat/1.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: "US",
    },
    // the service areas section's list (data/areas.js)
    areaServed: SERVICE_AREAS.map((a) => ({ "@type": a.region ? "Place" : "City", name: `${a.name}, CA` })),
    sameAs: Object.values(BUSINESS.social),
  };
}

// "… {{Book yours}} …" -> "… Book yours …" for the schema.
export const plainAnswer = (a) => a.replace(/\{\{(.+?)\}\}/g, "$1");

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plainAnswer(f.a) },
    })),
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
