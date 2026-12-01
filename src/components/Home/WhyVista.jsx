import { Label, WRAP } from "@/components/UI/parts";
import Reveal from "@/components/UI/Reveal";
import Logo from "@/components/UI/Logo";
import { REASONS } from "@/data/content";

// A line drawing for each reason, in Vista's green.
const ICONS = [
  // custom, never a kit: a set square and a pencil
  <g key="custom">
    <path d="M8 40V10l30 30z" />
    <path d="M14 34V24l10 10z" />
    <path d="M30 8l10 10-14 14-10-10z" />
    <path d="M16 22l-3 9 9-3" />
  </g>,
  // engineered aluminum: a box profile, end on
  <g key="aluminum">
    <rect x="9" y="9" width="30" height="30" rx="2" />
    <rect x="15" y="15" width="18" height="18" rx="1" />
    <path d="M9 9l6 6M39 9l-6 6M9 39l6-6M39 39l-6-6" />
  </g>,
  // comfort built in: the sun over tilted louvers
  <g key="comfort">
    <circle cx="16" cy="14" r="5" />
    <path d="M16 4v3M6 14h3M8.9 6.9l2.1 2.1M23.1 6.9l-2.1 2.1" />
    <path d="M8 30l6-5M18 30l6-5M28 30l6-5M38 30l6-5" />
    <path d="M6 34h38" />
  </g>,
  // one team, start to finish: one line through every stop
  <g key="team">
    <circle cx="8" cy="36" r="3.5" />
    <circle cx="40" cy="12" r="3.5" />
    <path d="M11 34c8-4 4-14 13-14s4 10 13-6" />
    <circle cx="20" cy="22" r="2" />
    <circle cx="30" cy="22" r="2" />
  </g>,
];

// Not on the homepage since round 4 (the user: "lets not lose it, we may use
// it for the services pages or the styles pages in the future"): kept as it
// was, ready to be placed on one of those.
//
// Why Vista, on the night ground with sunlight drifting across in louver
// stripes (kept from before: the user liked it). The four reasons stand as
// tall panels of glass that turn to face you one after another as the
// section comes into view, like louvers opening (globals.css, .why-panel);
// under them, the promise in one line.
export default function WhyVista() {
  return (
    <section className="relative isolate overflow-hidden bg-night py-24 text-white 700:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="louver-light absolute inset-y-0 -left-[10%] -right-[20%]" />
        <Logo mark className="absolute -right-24 -top-16 h-[520px] w-auto text-white opacity-[0.04] 1080:h-[680px]" />
      </div>

      <div className={WRAP}>
        <div className="grid gap-8 1080:grid-cols-[1fr_auto] 1080:items-end">
          <div>
            <Label tone="dark">Why Vista</Label>
            <h2 className="pointer-events-none mt-5 max-w-[820px] text-balance text-[clamp(36px,5.2vw,68px)] font-light leading-[1.02] tracking-[-0.025em]">
              Designed with precision. Built for <em className="font-serif font-normal italic text-lime">durability.</em>
            </h2>
          </div>
          <p className="pointer-events-none max-w-[400px] text-[17px] leading-relaxed text-white/70 1080:mb-2">
            Tailored to how you live outdoors, for homes and businesses: designed, engineered and built by one team.
          </p>
        </div>

        <ol className="mt-14 grid gap-4 550:grid-cols-2 700:mt-20 1080:grid-cols-4 1080:gap-5">
          {REASONS.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={i * 140}
              className="why-panel pointer-events-none relative flex min-h-[300px] flex-col overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.045] p-7 1080:min-h-[350px]"
            >
              <span aria-hidden="true" className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-lime/0 via-lime/70 to-lime/0" />
              <div className="flex items-start justify-between">
                <svg viewBox="0 0 48 48" className="h-20 w-20 text-lime" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ICONS[i]}
                </svg>
                <span className="font-serif text-[56px] italic leading-none text-white/[0.12]">0{i + 1}</span>
              </div>
              <h3 className="mt-auto pt-10 text-[25px] font-light leading-tight tracking-[-0.01em]">{r.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/65">{r.line}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="pointer-events-none mt-14 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-[clamp(22px,2.6vw,34px)] font-light tracking-[-0.01em] text-white/85 700:mt-20">
          {["Designed", "Engineered", "Permitted", "Built"].map((word, i) => (
            <span key={word} className="flex items-center gap-5">
              {i > 0 && <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-lime" />}
              {word}
            </span>
          ))}
          <em className="w-full font-serif font-normal italic text-lime 700:w-auto">by one team.</em>
        </Reveal>
      </div>
    </section>
  );
}
