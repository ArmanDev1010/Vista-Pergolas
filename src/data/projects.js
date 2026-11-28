// Vista's projects, from the photos on its own site (vistapergolas.com,
// "Recent Patio Cover & Pergola Projects in Los Angeles") and one post on
// its Instagram. The site's photos come with no names or places, so each
// project is named for what it shows and its place is left out (null)
// until the places are known. Every word describes what's in the
// photos; nothing is invented. `structure` is null where the photos don't
// show how it stands.
//
// system: a slug of data/systems.js, or null when the photos don't settle it.
// settings: what's around it, as shown (filters on the projects page).

export const SETTINGS = [
  { slug: "poolside", name: "Poolside" },
  { slug: "outdoor-kitchen", name: "Outdoor kitchens" },
  { slug: "view", name: "Hillside views" },
  { slug: "lounge", name: "Lounges & dining" },
];

export const PROJECTS = [
  {
    slug: "hillside-retreat",
    title: "The Hillside Retreat",
    system: "louvered",
    structure: null,
    settings: ["view", "poolside", "lounge"],
    location: null,
    summary: "A dark louvered roof stepping along a hillside terrace, over a lounge beside an infinity-edge pool.",
    description:
      "Set into a terraced, drought-tolerant hillside, a dark aluminum louvered roof turns the corner of the terrace in two steps, framing a lounge with the whole valley in front of it. The infinity-edge pool runs right up to it, and with the louvers open the view stays wide.",
    features: ["Louvered aluminum roof", "L-shaped plan along the terrace", "Infinity-edge pool beside it"],
    images: [
      {
        src: "/images/projects/hillside-retreat/1.jpg",
        w: 2400,
        h: 1340,
        alt: "A dark louvered pergola on a hillside terrace beside an infinity-edge pool, with the valley beyond",
      },
    ],
    featured: true,
  },
  {
    slug: "courtyard-kitchen",
    title: "Courtyard Kitchen",
    system: "louvered",
    structure: "freestanding",
    settings: ["outdoor-kitchen", "lounge"],
    location: null,
    summary: "A freestanding louvered pergola over an outdoor kitchen, at the head of a terraced courtyard.",
    description:
      "The pergola stands at the corner of a terraced courtyard, over the outdoor kitchen, and looks across a dining lawn edged in pavers to a long fire table. From above, its louvers line up with the courtyard's own geometry.",
    features: ["Freestanding louvered pergola", "Outdoor kitchen underneath", "Dining lawn and fire table"],
    images: [
      {
        src: "/images/projects/courtyard-kitchen/1.jpg",
        w: 2400,
        h: 1600,
        alt: "A courtyard with a dining table on a lawn, a fire table and a louvered pergola over an outdoor kitchen",
      },
      {
        src: "/images/projects/courtyard-kitchen/2.jpg",
        w: 2400,
        h: 1598,
        alt: "The courtyard from above: the louvered pergola in the corner, the fire table and the dining lawn",
      },
    ],
    featured: true,
  },
  {
    slug: "sunset-pool-pavilion",
    title: "Sunset Pool Pavilion",
    system: "solid-roof",
    structure: "freestanding",
    settings: ["poolside", "outdoor-kitchen", "view"],
    location: null,
    summary: "A solid-roof pavilion over a lit outdoor bar, mirrored in an infinity-edge pool.",
    description:
      "A pavilion with a solid roof steps down a hillside garden to shelter an outdoor bar and kitchen. Lit from beneath at dusk, it doubles in the still water of the infinity-edge pool in front of it.",
    features: ["Solid roof with lighting", "Outdoor bar and kitchen", "Stepped roofline"],
    images: [
      {
        src: "/images/projects/sunset-pool-pavilion/1.jpg",
        w: 1376,
        h: 768,
        alt: "A solid-roof pavilion with a lit outdoor bar reflected in an infinity-edge pool at sunset",
      },
    ],
    featured: true,
  },
  {
    slug: "side-yard-awning",
    title: "Side-Yard Awning",
    system: "awnings",
    structure: "attached",
    settings: [],
    location: null,
    summary: "A retractable awning with a light strip built in, over a paved side yard.",
    description:
      "Mounted along the side of the house, a retractable awning shades the paved side yard when it's out and folds away against the wall when it isn't. A light strip runs along its front edge for the evenings.",
    features: ["Retractable awning", "Integrated light strip", "Wall-mounted"],
    images: [
      {
        src: "/images/projects/side-yard-awning/1.jpg",
        w: 896,
        h: 1196,
        alt: "A retractable awning with a light strip along the side of a white house, over a paved side yard",
      },
      {
        src: "/images/projects/side-yard-awning/2.jpg",
        w: 796,
        h: 540,
        alt: "The awning from the end of the side yard, its light strip on",
      },
    ],
    featured: true,
  },
  {
    slug: "outdoor-kitchen-louvered",
    title: "Striped Shade Kitchen",
    system: "louvered",
    structure: "freestanding",
    settings: ["outdoor-kitchen", "lounge"],
    location: null,
    summary: "A freestanding louvered pergola over an outdoor kitchen and dining table, its louvers drawing stripes of shade.",
    description:
      "Between a block wall and the house, a freestanding louvered pergola covers an outdoor kitchen and a dining table. Tilted just so, its louvers lay stripes of shade across the pavers: as much sun as you want, and no more.",
    features: ["Freestanding louvered pergola", "Outdoor kitchen", "Dining underneath"],
    images: [
      {
        src: "/images/projects/outdoor-kitchen-louvered/1.jpg",
        w: 1375,
        h: 768,
        alt: "A dark louvered pergola over an outdoor kitchen and dining table, throwing striped shade on the pavers",
      },
    ],
    featured: true,
  },
  {
    slug: "white-louvered-pool",
    title: "White Louvers by the Pool",
    system: "louvered",
    structure: "attached",
    settings: ["poolside"],
    location: null,
    summary: "A white louvered cover along the back of the house, over the pool deck.",
    description:
      "A white louvered cover runs the width of the house's back wall, shading the doors and the deck in front of them, with the pool a step away. From above, its louvers sit in neat bays that match the house.",
    features: ["White louvered roof", "Attached along the house", "Over the pool deck"],
    images: [
      {
        src: "/images/projects/white-louvered-pool/1.jpg",
        w: 2400,
        h: 1340,
        alt: "From above: a white louvered cover across the back of a house, over the deck beside a pool",
      },
    ],
    featured: false,
  },
  {
    slug: "golden-hour-louvered",
    title: "Golden Hour Louvers",
    system: "louvered",
    structure: null,
    settings: ["poolside", "lounge"],
    location: null,
    summary: "A bronze louvered pergola over the patio of a two-story home, a step from the pool.",
    description:
      "A bronze louvered pergola covers the patio outside the family room doors of a two-story home, with lounge chairs under it and the pool just past its posts. At golden hour the louvers catch the light.",
    features: ["Bronze louvered roof", "Patio lounge", "Beside the pool"],
    images: [
      {
        src: "/images/projects/golden-hour-louvered/1.jpg",
        w: 2400,
        h: 1338,
        alt: "A bronze louvered pergola over the patio of a two-story home beside a pool at golden hour",
      },
    ],
    featured: false,
  },
  {
    slug: "bronze-lounge",
    title: "Bronze Lounge",
    system: "louvered",
    structure: "freestanding",
    settings: ["lounge", "poolside"],
    location: null,
    summary: "A freestanding louvered pergola with a ceiling fan, over an outdoor living room.",
    description:
      "Beside a modern house with a standing-seam roof, a freestanding bronze pergola with light louvers shelters a full outdoor living room: sofa, lounge chairs and a ceiling fan overhead.",
    features: ["Freestanding louvered pergola", "Ceiling fan", "Outdoor living room"],
    images: [
      {
        src: "/images/projects/bronze-lounge/1.jpg",
        w: 1376,
        h: 768,
        alt: "A freestanding bronze louvered pergola over an outdoor sofa and lounge chairs beside a modern house",
      },
    ],
    featured: false,
  },
  {
    slug: "poolside-solid-cover",
    title: "Poolside Solid Cover",
    system: "solid-roof",
    structure: "attached",
    settings: ["poolside"],
    location: null,
    summary: "A white solid-roof patio cover across the back of a two-story home, facing the pool.",
    description:
      "A white solid-roof patio cover spans the back of a two-story home on slender posts, giving the doors and the deck full shade, with the pool and a landscaped bed on either side.",
    features: ["Solid roof", "Attached across the house", "Slim posts"],
    images: [
      {
        src: "/images/projects/poolside-solid-cover/1.jpg",
        w: 2400,
        h: 1340,
        alt: "A white solid-roof patio cover across the back of a two-story house, beside a pool",
      },
    ],
    featured: false,
  },
  {
    slug: "spanish-lattice",
    title: "Spanish Revival Lattice",
    system: "lattice",
    structure: "attached",
    settings: ["lounge"],
    location: null,
    summary: "A dark lattice cover on white columns, along a Spanish-style home's deck.",
    description:
      "Along a Spanish-style home with a tile roof, a dark lattice cover rests on white columns, filtering the light over the deck, the outdoor dining and the grill.",
    features: ["Lattice cover", "Classic columns", "Deck and outdoor dining"],
    images: [
      {
        src: "/images/projects/spanish-lattice/1.jpg",
        w: 796,
        h: 540,
        alt: "A dark lattice patio cover on white columns along a Spanish-style home, over a wood deck",
      },
    ],
    featured: false,
  },
  {
    slug: "modern-poolside",
    title: "Modern Poolside Pergola",
    system: null,
    structure: "attached",
    settings: ["poolside", "lounge"],
    location: null,
    summary: "A slim dark pergola tucked under a balcony, over the lounge of a modern home.",
    description:
      "On a modern two-story home, a slim dark aluminum pergola extends from beneath the balcony over the lounge, its lines matching the house's deep eaves, with the pool right in front.",
    features: ["Attached under the balcony", "Lines matched to the house", "Poolside lounge"],
    images: [
      {
        src: "/images/projects/modern-poolside/1.jpg",
        w: 1376,
        h: 768,
        alt: "A slim dark pergola under the balcony of a modern two-story house, over a lounge beside the pool",
      },
    ],
    featured: false,
  },
  {
    slug: "valley-glen-cantilever",
    title: "Valley Glen Cantilever",
    system: "solid-roof",
    structure: "cantilever",
    settings: ["outdoor-kitchen", "poolside"],
    location: "Valley Glen, Los Angeles",
    summary: "A bold cantilevered patio cover with warm architectural lighting, over an outdoor kitchen.",
    description:
      "A team effort, as Vista put it: a bold cantilevered patio cover with warm architectural lighting set into its ceiling, over an outdoor kitchen with a stainless hood and grill, a lit island and a slatted wall behind.",
    features: ["Cantilevered cover", "Lighting in the ceiling", "Outdoor kitchen"],
    images: [
      {
        src: "/images/projects/valley-glen-cantilever/1.jpg",
        w: 640,
        h: 640,
        alt: "A cantilevered patio cover lit from its ceiling over an outdoor kitchen with a lit island, at dusk",
      },
    ],
    source: { label: "From our Instagram", href: "https://www.instagram.com/vistapergolas/p/De8PnX_FAu2/" },
    featured: false,
  },
];

export const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug) || null;
