// The legal pages: the footer's links and the forms' (round 7, the user:
// the links now, the pages later). Not written yet, so for now each link
// leads to a missing page. LeTara's (letara-builders, data/legal) are the
// model; Vista's old site has a Terms and a Privacy page of its own.
export const LEGAL_PAGES = [
  { label: "Privacy Policy", slug: "privacy-policy" },
  { label: "Terms of Service", slug: "terms-of-service" },
  { label: "SMS Terms", slug: "sms-terms" },
];

export const legalHref = (slug) => `/${slug}`;
