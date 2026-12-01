"use client";

import { useEffect, useRef, useState } from "react";
import { Heading, Label, Lede, WRAP } from "@/components/UI/parts";
import { PROCESS } from "@/data/content";

// ── The drawing: one pergola, built up stage by stage ──────────────────────
// In isometric line, as the Structures section draws them (12 × 9 ft, 8 ft
// up). Stage 1, the site visit: the patio measured. 2, the design: the
// pergola sketched in green. 3, engineering and permits: drawn up on a grid,
// stamped. 4, the installation: posts, beams, louvers going on. 5, the
// walkthrough: finished, in the sun, its louvers striping the patio.

const W = 12;
const D = 9;
const H = 8;
const S = 16;
const C30 = Math.cos(Math.PI / 6);
const OX = 189;
const OY = 168;
const r2 = (n) => Math.round(n * 100) / 100;
const P = (x, y, z) => [r2(OX + (x - z) * C30 * S), r2(OY + (x + z) * 0.5 * S - y * S)];
const line = (a, b) => `M${P(...a).join(" ")}L${P(...b).join(" ")}`;
const poly = (...pts) => `M${pts.map((p) => P(...p).join(" ")).join("L")}Z`;

const CORNERS = [
  [0, 0],
  [W, 0],
  [W, D],
  [0, D],
];
const POSTS = CORNERS.map(([x, z]) => line([x, 0, z], [x, H, z]));
const FRAME = [line([0, H, 0], [W, H, 0]), line([W, H, 0], [W, H, D]), line([W, H, D], [0, H, D]), line([0, H, D], [0, H, 0])];
const SLATS = Array.from({ length: 12 }, (_, i) => 0.55 + i * 0.7).map((z) => line([0.3, H, z], [W - 0.3, H, z]));
// the louvers' shade on the patio, cast a little back and to the right
const SHADE = Array.from({ length: 12 }, (_, i) => 0.55 + i * 0.7).map((z) =>
  poly([1.6, 0, z + 1.2], [W + 1.3, 0, z + 1.2], [W + 1.3, 0, z + 1.55], [1.6, 0, z + 1.55])
);

// Each piece shows from stage `from` (and until stage `to`, if given).
function Piece({ stage, from, to = 9, draw = false, children, ...rest }) {
  const on = stage >= from && stage <= to;
  return (
    <g
      {...rest}
      className="pd-piece"
      style={draw ? { "--off": on ? 0 : 1, opacity: on ? 1 : 0 } : { opacity: on ? 1 : 0 }}
    >
      {children}
    </g>
  );
}

function ProcessDrawing({ stage, className = "" }) {
  const dim = "var(--color-muted)";
  const ink = "var(--color-charcoal)";
  const green = "var(--color-lime-deep)";
  return (
    <svg viewBox="0 0 420 360" className={`h-auto w-full ${className}`} aria-hidden="true" fill="none" strokeLinecap="round">
      {/* 3–4: the drawing board's grid */}
      <Piece stage={stage} from={3} to={4}>
        <path
          d={Array.from({ length: 22 }, (_, i) => `M${i * 20} 0V360`).join("") + Array.from({ length: 19 }, (_, i) => `M0 ${i * 20}H420`).join("")}
          stroke="#4f7fa8"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </Piece>

      {/* 1+: the patio, measured */}
      <path d={poly([-1.5, 0, -1.5], [W + 1.5, 0, -1.5], [W + 1.5, 0, D + 1.5], [-1.5, 0, D + 1.5])} fill="#ebe5d8" />
      <Piece stage={stage} from={1}>
        <path d={poly([0, 0, 0], [W, 0, 0], [W, 0, D], [0, 0, D])} stroke={dim} strokeWidth="1.4" strokeDasharray="5 5" />
        <path d={line([0, 0, D + 2.6], [W, 0, D + 2.6])} stroke={dim} strokeWidth="1.2" />
        <path d={line([0, 0, D + 2.1], [0, 0, D + 3.1]) + line([W, 0, D + 2.1], [W, 0, D + 3.1])} stroke={dim} strokeWidth="1.2" />
        <path d={line([W + 2.6, 0, 0], [W + 2.6, 0, D])} stroke={dim} strokeWidth="1.2" />
        <path d={line([W + 2.1, 0, 0], [W + 3.1, 0, 0]) + line([W + 2.1, 0, D], [W + 3.1, 0, D])} stroke={dim} strokeWidth="1.2" />
        <text x={P(W / 2, 0, D + 3.9)[0]} y={P(W / 2, 0, D + 3.9)[1]} fill={dim} fontSize="13" textAnchor="middle" stroke="none">
          12 ft
        </text>
        <text x={P(W + 4, 0, D / 2)[0]} y={P(W + 4, 0, D / 2)[1]} fill={dim} fontSize="13" textAnchor="middle" stroke="none">
          9 ft
        </text>
        {CORNERS.map(([x, z]) => (
          <circle key={`${x}-${z}`} cx={P(x, 0, z)[0]} cy={P(x, 0, z)[1]} r="3" fill={green} stroke="none" />
        ))}
      </Piece>

      {/* 5: the shade it throws, and the sun */}
      <Piece stage={stage} from={5}>
        {SHADE.map((d) => (
          <path key={d} d={d} fill={ink} fillOpacity="0.12" />
        ))}
        <g transform="translate(52 48)">
          <circle r="15" fill="var(--color-sun)" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M0 -22V-29" stroke="var(--color-sun)" strokeWidth="2.4" transform={`rotate(${i * 45})`} />
          ))}
        </g>
      </Piece>

      {/* 2–3: the sketch */}
      <Piece stage={stage} from={2} to={3}>
        <path d={[...POSTS, ...FRAME].join("")} stroke="var(--color-lime)" strokeWidth="1.6" strokeDasharray="4 5" />
        <path d={SLATS.join("")} stroke="var(--color-lime)" strokeWidth="1.1" strokeDasharray="3 5" />
      </Piece>

      {/* 3: drawn up, in fine line, and stamped */}
      <Piece stage={stage} from={3} to={3} draw>
        <path d={[...POSTS, ...FRAME].join("")} pathLength="1" className="pd-draw" stroke={ink} strokeWidth="1.3" />
      </Piece>
      <Piece stage={stage} from={3}>
        <g transform="translate(352 54) rotate(-12)">
          <circle r="27" stroke={green} strokeWidth="2" />
          <circle r="21" stroke={green} strokeWidth="1" strokeDasharray="2 3" />
          <path d="M-9 0L-2 7L10 -7" stroke={green} strokeWidth="3" strokeLinejoin="round" />
        </g>
      </Piece>

      {/* 4+: built — posts, beams, louvers (the last half at 5) */}
      <Piece stage={stage} from={4} draw>
        <path d={POSTS.join("")} pathLength="1" className="pd-draw" stroke={ink} strokeWidth="6" strokeLinecap="square" />
      </Piece>
      <Piece stage={stage} from={4} draw>
        <path d={FRAME.join("")} pathLength="1" className="pd-draw pd-late" stroke={ink} strokeWidth="5" />
      </Piece>
      <Piece stage={stage} from={4}>
        <path d={SLATS.slice(0, 6).join("")} stroke={ink} strokeWidth="2.6" opacity="0.85" />
      </Piece>
      <Piece stage={stage} from={5}>
        <path d={SLATS.slice(6).join("")} stroke={ink} strokeWidth="2.6" opacity="0.85" />
      </Piece>
    </svg>
  );
}

// ── The section ───────────────────────────────────────────────────────────

// How we work ("How it works" until round 6): the five steps, well apart,
// beside one drawing that builds the pergola as they're read (from 1080px
// it stays in view, sticky, and the step in the middle of the screen sets
// how far it's got; the others dim). On a phone or tablet each step has its
// own drawing, at its stage.
export default function Process() {
  const [stage, setStage] = useState(1);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setStage(Number(entry.target.dataset.step));
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="bg-white py-24 700:py-28">
      <div className={WRAP}>
        <div className="grid gap-8 1080:grid-cols-[1fr_auto] 1080:items-end">
          <div>
            <Label>How we work</Label>
            <Heading className="mt-5 max-w-[760px]" em="final walkthrough.">
              From first visit to
            </Heading>
          </div>
          <Lede className="1080:mb-2 1080:max-w-[400px]">
            One team designs, engineers, permits and builds it, so nothing gets lost along the way.
          </Lede>
        </div>

        <div className="mt-14 grid gap-16 700:mt-20 1080:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] 1080:gap-20">
          {/* the drawing, held in view beside the steps */}
          <div className="hidden 1080:block">
            <div className="sticky top-[calc(50*var(--vh)-230px)] rounded-[30px] bg-stone p-8">
              <ProcessDrawing stage={stage} />
              <div className="mt-2 flex items-center justify-between text-[12px] uppercase tracking-[0.2em] text-muted">
                <span>{PROCESS[stage - 1].title}</span>
                <span className="tabular-nums">
                  {stage} / {PROCESS.length}
                </span>
              </div>
            </div>
          </div>

          <ol className="relative">
            {/* the rail down the steps, filled up to the one being read */}
            <span aria-hidden="true" className="absolute bottom-6 left-[23px] top-6 w-px bg-charcoal/12" />
            <span
              aria-hidden="true"
              className="pd-rail absolute left-[23px] top-6 hidden w-px origin-top bg-lime-deep 1080:block"
              style={{ height: "calc(100% - 48px)", transform: `scaleY(${(stage - 1) / (PROCESS.length - 1)})` }}
            />
            {PROCESS.map((step, i) => {
              const n = i + 1;
              const on = n <= stage;
              return (
                <li
                  key={step.title}
                  ref={(el) => (stepRefs.current[i] = el)}
                  data-step={n}
                  className={`relative pb-16 pl-[76px] last:pb-0 700:pb-20 1080:flex 1080:min-h-[320px] 1080:flex-col 1080:justify-center 1080:pb-0 1080:transition-opacity 1080:duration-500 ${
                    n === stage ? "1080:opacity-100" : "1080:opacity-40"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full border text-[15px] tabular-nums transition-colors duration-500 1080:top-1/2 1080:-mt-6 ${
                      on ? "border-lime-deep bg-lime text-charcoal 1080:border-lime" : "border-charcoal/15 bg-white text-muted"
                    } max-1080:border-lime max-1080:bg-lime max-1080:text-charcoal`}
                  >
                    0{n}
                  </span>
                  <div className="pointer-events-none">
                    <h3 className="text-[26px] font-light leading-tight tracking-[-0.015em] 700:text-[32px]">{step.title}</h3>
                    <p className="mt-3 max-w-[460px] text-[16.5px] leading-relaxed text-muted 700:text-[17.5px]">{step.line}</p>
                  </div>
                  {/* phones and tablets: this step's drawing */}
                  <div className="mt-6 max-w-[460px] rounded-[24px] bg-stone p-5 1080:hidden">
                    <ProcessDrawing stage={n} />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
