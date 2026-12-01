// Vista Pergolas' facts, in one place. Everything here is from its own
// site (vistapergolas.com) or its Instagram (@vistapergolas), read on
// 2026-11-28. `null` means unknown: it's left off the page and out of the
// schema, never guessed.
export const BUSINESS = {
  name: "Vista Pergolas",
  // Its Instagram bio: "Outdoor Elegance, Elevated!"
  tagline: "Outdoor elegance, elevated.",
  description:
    "Custom louvered, solid-roof and lattice patio covers and retractable awnings, designed, engineered and built in Los Angeles for homes and businesses.",
  // The number its site prints. Its tel: link dials a different one,
  // (424) 389-6678: to confirm which is right.
  phone: "7473897937",
  email: "sales@vistapergolas.com",
  // Its site's map block
  address: {
    street: "20828 Lassen St",
    city: "Chatsworth",
    region: "CA",
    postalCode: "91311",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Vista+Pergolas&query_place_id=ChIJ_9ahSaKcwoARY9Lx1zldlag",
  // Its Google Business Profile, read 2026-11-28 through Google Maps' own
  // search: 5.0 from 24 reviews. The listing's address is "By Appointment,
  // 9814 Variel Ave, Chatsworth" (not the site's Lassen St one) and its phone
  // the printed (747) 389-7937. Update the count as reviews come in. No
  // review schema: they're Google's (LeTara's rule).
  reviews: {
    rating: 5,
    count: 24,
    url: "https://search.google.com/local/reviews?placeid=ChIJd2l44p6dwoARI-7qCU2WXtk",
  },
  license: null,
  social: {
    instagram: "https://www.instagram.com/vistapergolas/",
    facebook: "https://www.facebook.com/vistapergolas/",
  },
  instagramHandle: "@vistapergolas",
};

// "7473897937" -> "(747) 389-7937"
export function phoneDisplay(digits = BUSINESS.phone) {
  const d = String(digits).replace(/\D/g, "").slice(-10);
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

// "7473897937" -> "tel:+17473897937": made from the same digits as the
// printed number, so the two can never disagree (they do on the old site).
export function phoneHref(digits = BUSINESS.phone) {
  return `tel:+1${String(digits).replace(/\D/g, "").slice(-10)}`;
}

export const emailHref = (email = BUSINESS.email) => `mailto:${email}`;
