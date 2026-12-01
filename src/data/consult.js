// The free consultation request (Consult/ConsultDialog): six questions, one
// at a time, the sixth sending it; then a seventh, optional, adding photos
// and a few answers to it. The first three build the pergola on the left as
// they're answered (Consult/PergolaModel); the visit times come from the
// sample calendar (lib/visitTimes) until Vista's own is connected.

export const SYSTEM_OPTIONS = [
  { slug: "louvered", title: "Louvered pergola", hint: "Louvers that tilt: sun or shade" },
  { slug: "solid-roof", title: "Solid roof cover", hint: "Full shade, a finished ceiling" },
  { slug: "lattice", title: "Lattice cover", hint: "Open slats, filtered light" },
  { slug: "awnings", title: "Retractable awning", hint: "Shade that rolls away" },
  { slug: "not-sure", title: "Not sure yet", hint: "We'll help you choose" },
];

export const STRUCTURE_OPTIONS = [
  { slug: "attached", title: "Attached", hint: "Joined to the house" },
  { slug: "freestanding", title: "Freestanding", hint: "On its own posts" },
  { slug: "cantilever", title: "Cantilever", hint: "No posts in front" },
  { slug: "not-sure", title: "Not sure yet", hint: "We'll look at the site" },
];

// Rough sizes, to picture it: the visit measures the real space.
export const SIZE_OPTIONS = [
  { slug: "small", title: "Cozy", hint: "About 10 × 12 ft", dims: { w: 12, d: 10 } },
  { slug: "medium", title: "Medium", hint: "About 12 × 18 ft", dims: { w: 18, d: 12 } },
  { slug: "large", title: "Large", hint: "About 16 × 24 ft", dims: { w: 24, d: 16 } },
  { slug: "not-sure", title: "Not sure yet", hint: "We'll measure it together" },
];

export const PLACE_OPTIONS = [
  { slug: "home", title: "My home" },
  { slug: "business", title: "My business" },
];

export const CONSULT_STEPS = [
  {
    id: "system",
    label: "Cover",
    question: "What would you like to build?",
    lede: "Pick one and watch it take shape.",
    options: SYSTEM_OPTIONS,
  },
  {
    id: "structure",
    label: "Structure",
    question: "How should it stand?",
    lede: "Against the house, on its own, or with nothing in front.",
    options: STRUCTURE_OPTIONS,
  },
  {
    id: "size",
    label: "Size",
    question: "About how big is the space?",
    lede: "A rough idea is plenty. We measure at the visit.",
    options: SIZE_OPTIONS,
  },
  {
    id: "where",
    label: "Where",
    question: "Where's the project?",
    lede: "So we know where to come for your free consultation.",
  },
  {
    id: "when",
    label: "When",
    question: "When can we come by?",
    lede: "Pick a time for your free on-site consultation.",
  },
  {
    id: "who",
    label: "You",
    question: "How do we reach you?",
    lede: "We'll confirm your visit and answer any questions first.",
  },
  // after the request is sent (round 7, the user: LeTara's "Tell us more")
  {
    id: "more",
    label: "More",
    optional: true,
    question: "Anything else we should know?",
    lede: "Optional. Photos of the space and a few quick answers help us come prepared.",
  },
];

// The seventh step's questions (Consult/DetailsStep), each `one` answer or
// `many`, picked from a list. No budget question (the user, 11-28). The API
// route (api/consultation/details) keeps only these questions and options.
// No icons here: the server reads this file too.
export const DETAIL_QUESTIONS = [
  { id: "start", note: "Start", label: "When would you like it built?", one: ["As soon as possible", "In 1–3 months", "In 3–6 months", "Just exploring"] },
  { id: "ground", note: "Ground now", label: "What's there now?", one: ["A concrete patio", "Pavers or stone", "A wood deck", "Grass or dirt", "Not sure"] },
  { id: "use", note: "For", label: "What's it for?", many: ["Dining", "Lounging", "An outdoor kitchen", "A pool or spa", "Parking", "Other"] },
  { id: "lighting", note: "Lighting", label: "Lighting built in?", one: ["Yes", "Maybe", "No"] },
  { id: "hoa", note: "HOA", label: "Is there an HOA?", one: ["Yes", "No", "Not sure"] },
  { id: "owner", note: "Property", label: "Is the property yours?", one: ["I own it", "I'm buying it", "I lease it", "Other"] },
];

// What can be attached (photos of the space, plans, a sketch): photos are
// made smaller in the browser first (lib/shrinkImage), PDFs go as they are,
// each file sent on its own, under the host's 4.5 MB limit for a request.
export const ATTACH = {
  max: 8,
  maxBytes: 4 * 1024 * 1024,
  accept: "image/jpeg,image/png,image/heic,image/heif,image/webp,application/pdf",
};

// The answers as "Note: answer" lines, keeping only known questions and
// options. `answers` is { [id]: "option" | ["option", ...] }.
export function detailLines(answers = {}) {
  return DETAIL_QUESTIONS.map((q) => {
    const options = q.one ?? q.many;
    const given = [].concat(answers?.[q.id] ?? []).filter((a) => options.includes(a));
    const picked = q.one ? given.slice(0, 1) : options.filter((o) => given.includes(o));
    return picked.length ? `${q.note}: ${picked.join(", ")}` : null;
  }).filter(Boolean);
}

export const optionTitle = (list, slug) => list.find((o) => o.slug === slug)?.title ?? null;
export const sizeOf = (slug) => SIZE_OPTIONS.find((o) => o.slug === slug)?.dims ?? null;
