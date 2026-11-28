// The four patio cover systems Vista offers, in its own site's order and
// words (vistapergolas.com, "Explore Patio Cover Styles"). `light` and
// `best` are plain descriptions of what each kind of cover does, no specs.
export const SYSTEMS = [
  {
    slug: "louvered",
    name: "Louvered",
    long: "Louvered patio covers",
    line: "Adjustable louvers that control sunlight, airflow and shade. The most versatile system we build.",
    light: "Adjustable",
    best: "Year-round living",
    image: { src: "/images/projects/outdoor-kitchen-louvered/1.jpg", w: 1375, h: 768, pos: "50% 60%" },
    alt: "A dark aluminum louvered pergola over an outdoor kitchen, its louvers throwing striped shade on the pavers",
  },
  {
    slug: "solid-roof",
    name: "Solid roof",
    long: "Solid roof patio covers",
    line: "Full coverage, with finished ceiling options, including insulated and wood-look designs.",
    light: "Full shade",
    best: "Outdoor rooms and kitchens",
    image: { src: "/images/projects/sunset-pool-pavilion/1.jpg", w: 1376, h: 768, pos: "60% 50%" },
    alt: "A solid-roof pavilion with a lit outdoor bar beside an infinity-edge pool at sunset",
  },
  {
    slug: "lattice",
    name: "Lattice",
    long: "Lattice patio covers",
    line: "An open style of cover that lets filtered light through.",
    light: "Filtered",
    best: "Decks and dining",
    image: { src: "/images/projects/spanish-lattice/1.jpg", w: 796, h: 540, pos: "45% 50%" },
    alt: "A dark lattice patio cover on white columns over a deck along a Spanish-style home",
  },
  {
    slug: "awnings",
    name: "Retractable awnings",
    long: "Retractable awnings",
    line: "Flexible, lightweight shade that rolls out when you want it and away when you don't.",
    light: "On demand",
    best: "Side yards, windows, patios",
    image: { src: "/images/projects/side-yard-awning/1.jpg", w: 896, h: 1196, pos: "50% 40%" },
    alt: "A retractable awning with a built-in light strip over a paved side yard",
  },
];

export const systemBySlug = (slug) => SYSTEMS.find((s) => s.slug === slug) || null;

// How a cover stands (its site's "Design & Structural Options").
export const STRUCTURES = [
  {
    slug: "attached",
    name: "Attached",
    line: "Joined to the house for a built-in look.",
  },
  {
    slug: "freestanding",
    name: "Freestanding",
    line: "On its own posts, wherever the yard needs it.",
  },
  {
    slug: "cantilever",
    name: "Cantilever",
    line: "No front posts. Nothing between you and the view.",
  },
];

export const structureBySlug = (slug) => STRUCTURES.find((s) => s.slug === slug) || null;
