// Where Vista builds: the navbar's Service Areas menu, the homepage's
// service-areas section (its tiles and the pins on its map), the footer and
// the consultation section's "Areas we serve". Picked 11-28 (round 4) at the
// user's request ("major cities or areas": the niche is easier to rank in
// than general contracting, and Vista already shows on Google's first page
// for patio covers in Los Angeles); round 6, the user: ten at most, Santa
// Clarita out (and Glendale, my pick: Burbank and Pasadena sit either side
// of it). To confirm with Andranik. Its old site says only "Los Angeles &
// surrounding areas". `at` is where its pin goes on the section's map
// (latitude, longitude), `label` which side of the pin its name sits, and
// `region` not a city. Each gets a page later (the user: the tiles will lead
// to them); until then `href` takes you to the section, which marks it.
export const SERVICE_AREAS = [
  { name: "Los Angeles", county: "LA County", at: [34.0522, -118.2437], label: "right" },
  { name: "San Fernando Valley", region: true, county: "LA County", at: [34.2, -118.45], label: "below" },
  { name: "Simi Valley", county: "Ventura County", at: [34.2694, -118.7815], label: "above" },
  { name: "Thousand Oaks", county: "Ventura County", at: [34.1706, -118.8376], label: "left" },
  { name: "Calabasas", county: "LA County", at: [34.1578, -118.6384], label: "below" },
  { name: "Malibu", county: "LA County", at: [34.0362, -118.688], label: "left" },
  { name: "Santa Monica", county: "LA County", at: [34.0195, -118.4912], label: "below" },
  { name: "Beverly Hills", county: "LA County", at: [34.0736, -118.4004], label: "above" },
  { name: "Burbank", county: "LA County", at: [34.1808, -118.309], label: "above" },
  { name: "Pasadena", county: "LA County", at: [34.1478, -118.1445], label: "right" },
].map((area) => {
  const slug = area.name.toLowerCase().replaceAll(" ", "-");
  return { ...area, slug, href: `/#area-${slug}` };
});

export const AREAS_SUMMARY = "Los Angeles & Ventura County";

// Vista's base (its address, data/business.js), marked on the map too.
export const BASE = { name: "Chatsworth", at: [34.2572, -118.6012] };

// The navbar's menu (and the footer) and the section talk through this: a
// pick made there (on this page, or on another before the homepage has
// loaded) is handed to the section, which marks it.
let pending = null;
export const AREA_EVENT = "vista:area";

export function pickArea(slug) {
  pending = slug;
  window.dispatchEvent(new CustomEvent(AREA_EVENT, { detail: slug }));
}

export function takePendingArea() {
  const slug = pending;
  pending = null;
  return slug;
}
