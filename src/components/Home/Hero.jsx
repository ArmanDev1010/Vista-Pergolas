import Image from "next/image";
import { HiStar } from "react-icons/hi2";
import ConsultButton from "@/components/Consult/ConsultButton";
import { PillLink, WRAP } from "@/components/UI/parts";
import { BUSINESS } from "@/data/business";
import { HERO_DRAWING } from "@/data/heroDrawing";

const TRUST = ["Designed, engineered & built in LA", "Residential & commercial"];

// Draws one path of the drawing in, after `delay` ms (globals.css: .draw).
const Line = ({ d, delay, className = "" }) => (
  <path d={d} pathLength="1" className={`draw ${className}`} style={{ "--d": `${delay}ms` }} />
);

// The homepage's opening. The photo is the hillside pergola, mirrored so
// the structure stands on the right, clear of the words (from 1080px in the
// right half: globals.css, .hero-frame). It opens as a
// drawing: on a dark drafting board the posts rise in line, then the frame,
// then the louvers one by one, with two notes; then the photo itself comes
// up through the lines and the lines go (CSS only, so it runs before any
// script; globals.css, "The hero's drawing"). The drawing is traced from
// the photo (data/heroDrawing.js), and the two share one box sized like the
// photo's own cover crop (.hero-frame), so every line lands on its post.
export default function Hero() {
  const { reviews } = BUSINESS;
  const { posts, frame, ground, slats, clip } = HERO_DRAWING;

  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100*var(--svh))] flex-col overflow-hidden bg-night text-white">
      <div className="hero-stage absolute inset-0">
        <div aria-hidden="true" className="hero-board absolute inset-0" />
        <div className="hero-frame absolute">
          <div className="hero-photo absolute inset-0">
            <Image
              src="/images/projects/hillside-retreat/1.jpg"
              alt="A dark aluminum louvered pergola over an outdoor kitchen on a hillside terrace in Los Angeles, beside an infinity-edge pool"
              fill
              priority
              sizes="(min-width: 1080px) and (min-aspect-ratio: 169/100) 106vw, (min-width: 1080px) and (min-aspect-ratio: 3/2) 179vh, (min-aspect-ratio: 2400/1340) 100vw, 179vh"
              className="-scale-x-100 object-cover"
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 2400 1340"
            className="hero-lines absolute inset-0 h-full w-full"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <defs>
              <clipPath id="hero-slats">
                <path d={clip} />
              </clipPath>
            </defs>
            <g stroke="rgb(255 255 255 / 0.4)" strokeWidth="2">
              {ground.map((d, i) => (
                <Line key={d} d={d} delay={100 + i * 70} />
              ))}
            </g>
            <g stroke="rgb(255 255 255 / 0.9)" strokeWidth="2.6">
              {posts.map((d, i) => (
                <Line key={d} d={d} delay={150 + i * 90} />
              ))}
              {frame.map((d, i) => (
                <Line key={d} d={d} delay={600 + i * 110} />
              ))}
            </g>
            <g clipPath="url(#hero-slats)" stroke="#a9cf4e" strokeWidth="2.2">
              {slats.map((d, i) => (
                <Line key={d} d={d} delay={950 + i * 42} />
              ))}
            </g>
            {/* two notes, as on a drawing */}
            <g className="hero-notes" fill="#a9cf4e" stroke="#a9cf4e" strokeWidth="1.6">
              {/* under the roof, in the open between the posts: inside what any
                  window shows of the photo, clear of the navbar on a short
                  one and of the words on a wide one */}
              <circle cx="1180" cy="530" r="6" />
              <path d="M1180 530V748H950" fill="none" />
              <text x="1180" y="736" stroke="none" fontSize="24" letterSpacing="2" textAnchor="end">
                LOUVERED ROOF
              </text>
              <circle cx="1490" cy="720" r="6" />
              <path d="M1490 720L1560 790H1790" fill="none" />
              <text x="1568" y="778" stroke="none" fontSize="24" letterSpacing="2">
                ENGINEERED POSTS
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* shade for the words, kept off the pergola */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/30 to-night/40" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-night/80 via-night/35 to-transparent 1080:via-night/20" />

      <div className="hero-copy relative z-10 flex flex-1 flex-col justify-end pb-6 pt-[120px] 700:pb-8 700:pt-[150px]">
        <div className={WRAP}>
          {/* from 1080px the words keep to the left half (the pergola has the right
              on a wide window) */}
          <div className="max-w-[860px] 1080:max-w-[min(600px,calc(50vw-90px))]">
            <h1
              className="rise pointer-events-none text-balance text-[clamp(40px,min(7vw,calc(8.6*var(--vh))),94px)] font-light leading-[0.98] tracking-[-0.035em] 1080:text-[clamp(44px,min(5vw,calc(8.6*var(--vh))),76px)]"
              style={{ "--d": "260ms" }}
            >
              Custom pergolas &amp; patio covers in{" "}
              <em className="whitespace-nowrap font-serif font-normal italic tracking-[-0.01em] text-lime">Los Angeles</em>
            </h1>
            <p
              className="rise pointer-events-none mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/80 700:text-[19px]"
              style={{ "--d": "420ms" }}
            >
              Louvered roofs, solid and lattice patio covers, and retractable awnings: designed, engineered and built by one
              team for the way you live outside.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3 max-550:flex-col" style={{ "--d": "540ms" }}>
              <ConsultButton className="max-550:justify-between" />
              <PillLink href="/projects" variant="ghost" className="max-550:justify-between">
                See our projects
              </PillLink>
            </div>
          </div>
        </div>

        <div className={`${WRAP} mt-10 700:mt-14`}>
          {/* centred on a phone (round 6, the user) */}
          <div className="rise flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5 max-700:justify-center" style={{ "--d": "700ms" }}>
            <a
              href={reviews.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-full text-[14px] text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50"
            >
              <span className="text-[20px] font-medium leading-none tabular-nums text-white">{reviews.rating.toFixed(1)}</span>
              <span className="flex text-lime" aria-hidden="true">
                {Array.from({ length: 5 }, (_, k) => (
                  <HiStar key={k} className="h-4 w-4" />
                ))}
              </span>
              <span>
                from <span className="text-white underline decoration-white/30 underline-offset-4 group-hover:decoration-lime">{reviews.count} Google reviews</span>
              </span>
            </a>
            <ul className="pointer-events-none flex flex-wrap gap-x-7 gap-y-2 text-[13.5px] text-white/75 max-700:justify-center">
              {TRUST.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-lime" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
