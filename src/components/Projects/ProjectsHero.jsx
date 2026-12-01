import Image from "next/image";
import { Label, WRAP } from "@/components/UI/parts";
import { PROJECTS } from "@/data/projects";
import { SYSTEMS } from "@/data/systems";

// The projects page's opening: the work, cut into tall slats of photo that
// turn in one after another like vertical louvers (CSS, globals.css).
// All load at once: lazy loading never starts on a slat turned edge-on.
//
// Each slat shows a tall strip of its photo at full height, so the whole
// photo would be drawn ~1,300px wide for a ~250px slat, and a `sizes` of the
// slat's width fetched a copy five times too small (blurry; 12-01, the
// user). So each slat has its own crop, public/images/slats/<slug>.jpg: the
// project's first photo, full height, 0.6 as wide (wider than any slat),
// cut at x = (width - crop width) * pos so `pos` frames it exactly as it
// framed the whole photo (ffmpeg crop, -q:v 2). Change a slat or its `pos`
// and cut its crop again. Drawn at 0.6 x the hero's height, which is
// 80vh, at least 600px, at most 900 from 1440px wide.
const SLATS = [
  { slug: "hillside-retreat", pos: "30% 50%" },
  { slug: "courtyard-kitchen", pos: "70% 50%" },
  { slug: "outdoor-kitchen-louvered", pos: "48% 50%" },
  { slug: "sunset-pool-pavilion", pos: "62% 50%" },
  { slug: "side-yard-awning", pos: "50% 40%" },
  { slug: "golden-hour-louvered", pos: "40% 50%" },
  { slug: "bronze-lounge", pos: "35% 50%" },
  { slug: "white-louvered-pool", pos: "45% 50%" },
];

export default function ProjectsHero() {
  const used = new Set(PROJECTS.map((p) => p.system).filter(Boolean));
  return (
    <section id="hero" className="relative isolate h-[calc(80*var(--svh))] min-h-[600px] overflow-hidden bg-night text-white 1440:max-h-[900px]">
      <div aria-hidden="true" className="absolute inset-0 flex gap-[5px]">
        {SLATS.map((s, i) => (
          <div
            key={s.slug}
            className={`vslat relative h-full flex-1 overflow-hidden ${i >= 5 ? "max-700:hidden" : ""} ${i >= 4 ? "max-550:hidden" : ""}`}
            style={{ "--i": i }}
          >
            <Image
              src={`/images/slats/${s.slug}.jpg`}
              alt=""
              fill
              priority={i < 4}
              loading={i < 4 ? undefined : "eager"}
              sizes="(min-width: 1440px) 540px, (max-height: 750px) 360px, 48vh"
              className="object-cover"
              style={{ objectPosition: s.pos }}
            />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/30" />

      <div className={`${WRAP} relative flex h-full flex-col justify-end pb-12 pt-28 700:pb-16`}>
        <Label tone="dark" className="rise" >
          Projects
        </Label>
        <h1
          className="rise mt-5 max-w-[980px] text-balance text-[clamp(44px,7vw,104px)] font-light leading-[0.95] tracking-[-0.035em]"
          style={{ "--d": "120ms" }}
        >
          Patio covers &amp; pergolas, <em className="font-serif font-normal italic text-lime">built across Los Angeles.</em>
        </h1>
        <dl className="rise pointer-events-none mt-10 flex flex-wrap gap-x-12 gap-y-5 border-t border-white/15 pt-6" style={{ "--d": "260ms" }}>
          <Stat n={PROJECTS.length} label="Projects" />
          <Stat n={SYSTEMS.filter((s) => used.has(s.slug)).length} label="Styles" />
          <div>
            <dt className="text-[12px] uppercase tracking-[0.2em] text-white/55">For</dt>
            <dd className="mt-1 text-[22px] font-light 700:text-[26px]">Homes &amp; businesses</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Stat({ n, label }) {
  return (
    <div>
      <dt className="text-[12px] uppercase tracking-[0.2em] text-white/55">{label}</dt>
      <dd className="mt-1 text-[22px] font-light tabular-nums 700:text-[26px]">{String(n).padStart(2, "0")}</dd>
    </div>
  );
}
