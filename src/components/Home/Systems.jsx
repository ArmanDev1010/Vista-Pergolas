import Image from "next/image";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import { Heading, Label, Lede, WRAP } from "@/components/UI/parts";
import Reveal from "@/components/UI/Reveal";
import { SYSTEMS } from "@/data/systems";

// How each style lets the light through, drawn end-on: the cover above, the
// shade it throws on the ground below (sun where light gets through). The
// louvers turn open and the awning rolls part out as the card comes into
// view, and shut / all the way out while it's pointed at (globals.css,
// "Patio cover styles").
function LightDrawing({ slug }) {
  const slats = Array.from({ length: 11 }, (_, i) => 14 + i * 20);
  return (
    <svg viewBox="0 0 240 64" className="h-auto w-full" aria-hidden="true">
      {/* the ground: sun, then the shade on it */}
      <rect x="6" y="50" width="228" height="6" rx="3" fill="var(--color-sun)" opacity="0.55" />
      {slug === "louvered" &&
        slats.map((x) => (
          <g key={x}>
            <rect className="style-shade" x={x - 7} y="50" width="14" height="6" fill="#303030" opacity="0.28" style={{ transformOrigin: `${x}px 53px` }} />
            <rect className="style-louver" x={x - 7} y="16" width="14" height="3.2" rx="1.2" fill="#303030" style={{ transformOrigin: `${x}px 17.6px` }} />
          </g>
        ))}
      {slug === "solid-roof" && (
        <>
          <rect x="6" y="50" width="228" height="6" rx="3" fill="#303030" opacity="0.3" />
          <rect x="4" y="14" width="232" height="6" rx="2" fill="#303030" />
        </>
      )}
      {slug === "lattice" && (
        <>
          {Array.from({ length: 23 }, (_, i) => 8 + i * 10).map((x) => (
            <g key={x}>
              <rect x={x - 3} y="50" width="6" height="6" fill="#303030" opacity="0.24" />
              <rect x={x - 3} y="15" width="6" height="5" rx="1" fill="#303030" />
            </g>
          ))}
          <rect x="4" y="13" width="232" height="2.4" rx="1" fill="#303030" opacity="0.6" />
        </>
      )}
      {slug === "awnings" && (
        <>
          <rect x="2" y="6" width="5" height="50" rx="2" fill="#303030" opacity="0.5" />
          <rect className="style-awning-shade" x="6" y="50" width="160" height="6" rx="3" fill="#303030" opacity="0.3" />
          <rect className="style-awning" x="6" y="12" width="160" height="4" rx="2" fill="#303030" />
        </>
      )}
    </svg>
  );
}

// Where each card sits: from 1080px a bento of two rows (wide and narrow,
// then narrow and wide), each row short enough that the four fit on one
// screen; on a tablet the wide ones span both columns; on a phone, one
// after another.
const PLACES = [
  { cls: "700:col-span-2 1080:col-span-7", sizes: "(min-width: 1080px) 58vw, 100vw" },
  { cls: "1080:col-span-5", sizes: "(min-width: 1080px) 42vw, (min-width: 700px) 50vw, 100vw" },
  { cls: "1080:col-span-5", sizes: "(min-width: 1080px) 42vw, (min-width: 700px) 50vw, 100vw" },
  { cls: "700:col-span-2 1080:col-span-7", sizes: "(min-width: 1080px) 58vw, 100vw" },
];

// Patio cover styles (the user's word, after Vista's own site; "Patio
// Covers" in the navbar). Round 4, the user: laid out like Recent work (and
// with a little of LeTara's services: the big outlined number, a green bar
// down the side when pointed at), the light drawings kept, and every card
// whole on one screen. Each is a photo with its style over it: the number,
// a glass card with the drawing of how it lets light through, its name, a
// line, what it's best for, and a way to its projects.
export default function Systems() {
  return (
    <section id="patio-covers" className="bg-white py-24 700:py-28">
      <div className={WRAP}>
        <div className="grid gap-8 1080:grid-cols-[1fr_auto] 1080:items-end">
          <div>
            <Label>Patio cover styles</Label>
            <Heading className="mt-5 max-w-[720px]" em="patio.">
              Four ways to cover a
            </Heading>
          </div>
          <Lede className="1080:mb-2 1080:max-w-[420px]">
            Each one designed around your home&apos;s architecture, your layout, and how you&apos;ll use the space.
          </Lede>
        </div>

        <ol className="mt-12 grid gap-4 700:mt-16 700:grid-cols-2 1080:grid-cols-12 1080:auto-rows-[clamp(296px,calc(40*var(--vh)),360px)]">
          {SYSTEMS.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 90} className={PLACES[i].cls}>
              <Link
                href={`/projects?system=${s.slug}`}
                className="style-card group relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-[22px] bg-night p-5 text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50 550:p-6 700:min-h-[360px] 1080:min-h-0"
              >
                <Image
                  src={s.image.src}
                  alt={s.alt}
                  fill
                  sizes={PLACES[i].sizes}
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                  style={{ objectPosition: s.image.pos }}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-night/15" />
                {/* a green bar down the side while it's pointed at */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-lime transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="text-[52px] font-light leading-none tabular-nums text-transparent [-webkit-text-stroke:1.2px_rgb(255_255_255/0.75)] 700:text-[60px]"
                  >
                    0{i + 1}
                  </span>
                  {/* how it lets the light through */}
                  <div className="w-[176px] shrink-0 rounded-[16px] bg-white/90 px-3 pb-2 pt-2.5 text-charcoal shadow-[0_12px_30px_-16px_rgb(0_0_0/0.6)] backdrop-blur-md 550:w-[200px]">
                    <LightDrawing slug={s.slug} />
                    <p className="mt-1 flex items-baseline justify-between gap-2 text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-muted">Light</span>
                      <span className="text-charcoal">{s.light}</span>
                    </p>
                  </div>
                </div>

                <div className="relative mt-10 flex items-end justify-between gap-5">
                  <div className="max-w-[480px]">
                    <h3 className="text-[27px] font-light leading-tight tracking-[-0.015em] 1280:text-[31px]">{s.long}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">{s.line}</p>
                    <p className="mt-2.5 text-[13px] text-white/55">
                      Best for <span className="text-lime">{s.best.toLowerCase()}</span>
                    </p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime text-charcoal transition-transform duration-500 group-hover:rotate-45">
                    <HiArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    <span className="sr-only">See {s.long.toLowerCase()} projects</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
