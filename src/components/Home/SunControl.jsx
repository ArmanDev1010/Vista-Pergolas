"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Heading, Label, Lede, WRAP } from "@/components/UI/parts";
import Reveal from "@/components/UI/Reveal";

// "Control the sun": a louvered patio cover in section, drawn on an SVG.
// The visitor tilts the louvers and moves the sun through the day; every
// ray is traced, so the stripes of light on the patio and the share of it
// in shade are worked out, not faked. An illustration, not to scale.

const VB_W = 800;
const VB_H = 500;
const FLOOR = 420; // the patio's surface
const ROOF = 172; // the louvers' pivots
const BLADES = Array.from({ length: 20 }, (_, i) => 136 + i * 28);
const BLADE_W = 31; // a little wider than their spacing, so closed they overlap
const PATIO = [126, 668]; // the covered part of the patio, for the shade share

// Solid things that cast shadows (x0, y0, x1, y1): the house, the ledger on
// its wall, the post and the header beam at the front.
const SOLIDS = [
  [0, 112, 112, FLOOR],
  [112, 160, 126, 184],
  [668, 164, 684, FLOOR],
  [660, 160, 692, 184],
];

const T_MIN = 7;
const T_MAX = 19;

// Time of day -> the sun's angle above the horizon in this section (14° at
// 7 AM from the left, overhead at 1 PM, 166° at 7 PM).
const sunAngle = (t) => ((14 + ((t - T_MIN) / (T_MAX - T_MIN)) * 152) * Math.PI) / 180;

const r2 = (n) => Math.round(n * 100) / 100;

function segHit(px, py, dx, dy, ax, ay, bx, by) {
  // Ray P + s·D (s > 0) against segment A–B.
  const ex = bx - ax;
  const ey = by - ay;
  const den = dx * ey - dy * ex;
  if (Math.abs(den) < 1e-9) return false;
  const s = ((ax - px) * ey - (ay - py) * ex) / den;
  const u = ((ax - px) * dy - (ay - py) * dx) / den;
  return s > 0.01 && u >= 0 && u <= 1;
}

function boxHit(px, py, dx, dy, [x0, y0, x1, y1]) {
  return (
    segHit(px, py, dx, dy, x0, y0, x1, y0) ||
    segHit(px, py, dx, dy, x1, y0, x1, y1) ||
    segHit(px, py, dx, dy, x0, y0, x0, y1) ||
    segHit(px, py, dx, dy, x0, y1, x1, y1)
  );
}

// Positive angles tilt a blade like "/", toward the afternoon sun.
function bladeEnds(cx, deg) {
  const a = (-deg * Math.PI) / 180;
  const hx = (Math.cos(a) * BLADE_W) / 2;
  const hy = (Math.sin(a) * BLADE_W) / 2;
  return [cx - hx, ROOF - hy, cx + hx, ROOF + hy];
}

// Lights the patio: which of its points see the sun.
function trace(deg, t) {
  const a = sunAngle(t);
  const dx = -Math.cos(a);
  const dy = -Math.sin(a);
  const blades = BLADES.map((cx) => bladeEnds(cx, deg));
  const STEP = 2;
  const lit = [];
  let covered = 0;
  let shaded = 0;
  for (let x = 112; x <= VB_W; x += STEP) {
    let blocked = SOLIDS.some((b) => (x >= b[0] && x <= b[2] ? false : boxHit(x, FLOOR - 0.5, dx, dy, b)));
    if (!blocked) {
      for (const [ax, ay, bx, by] of blades) {
        if (segHit(x, FLOOR - 0.5, dx, dy, ax, ay, bx, by)) {
          blocked = true;
          break;
        }
      }
    }
    lit.push(!blocked);
    if (x >= PATIO[0] && x <= PATIO[1]) {
      covered += 1;
      if (blocked) shaded += 1;
    }
  }
  // Runs of lit points -> intervals.
  const runs = [];
  let start = null;
  lit.forEach((on, i) => {
    const x = 112 + i * STEP;
    if (on && start === null) start = x;
    if ((!on || i === lit.length - 1) && start !== null) {
      runs.push([start, on ? x : x - STEP]);
      start = null;
    }
  });
  return { dx, dy, runs, shade: covered ? shaded / covered : 0 };
}

const mix = (c1, c2, k) => c1.map((v, i) => Math.round(v + (c2[i] - v) * k));
const hex = (rgb) => `rgb(${rgb.join(",")})`;
const SKY = {
  morning: { top: [150, 190, 222], bottom: [250, 214, 170] },
  noon: { top: [132, 190, 232], bottom: [226, 241, 250] },
  evening: { top: [92, 104, 168], bottom: [246, 176, 118] },
};
function skyAt(t) {
  if (t <= 12.5) {
    const k = Math.min(1, Math.max(0, (t - T_MIN) / 5.5));
    return { top: hex(mix(SKY.morning.top, SKY.noon.top, k)), bottom: hex(mix(SKY.morning.bottom, SKY.noon.bottom, k)) };
  }
  const k = Math.min(1, Math.max(0, (t - 12.5) / 6.5));
  return { top: hex(mix(SKY.noon.top, SKY.evening.top, k)), bottom: hex(mix(SKY.noon.bottom, SKY.evening.bottom, k)) };
}

function clock(t) {
  const h = Math.floor(t);
  const m = Math.round((t - h) * 60);
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

const louverWord = (deg) => (deg <= 1 ? "Closed" : deg >= 89 ? "Open" : `Tilted ${Math.round(deg)}°`);

const PRESETS = [
  { label: "Closed", deg: 0 },
  { label: "Tilted", deg: 45 },
  { label: "Open", deg: 90 },
];

export default function SunControl() {
  const [deg, setDeg] = useState(0);
  const [t, setT] = useState(15);
  const anim = useRef(0);
  const wrap = useRef(null);
  const started = useRef(false);

  // Eases the louvers to a new angle (a preset, or the first look).
  const tweenTo = (target, ms = 1100) => {
    cancelAnimationFrame(anim.current);
    const from = deg;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      setDeg(from + (target - from) * e);
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  };

  // The first time it comes into view, the louvers open partway by
  // themselves, so it's clear they move.
  useEffect(() => {
    const el = wrap.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const slow = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          setTimeout(() => tweenTo(58, slow ? 2600 : 1800), 350);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(anim.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { dx, dy, runs, shade } = useMemo(() => trace(deg, t), [deg, t]);
  const sky = skyAt(t);
  const a = sunAngle(t);
  const sun = [r2(400 - Math.cos(a) * 360), r2(FLOOR - Math.sin(a) * 360)];
  const shadePct = Math.round(shade * 100);
  const reach = (FLOOR - 40) / -dy; // beams run up out of the frame

  return (
    <section id="louvers" className="relative overflow-hidden bg-stone py-24 700:py-32">
      <div className={WRAP}>
        <div className="grid gap-8 1080:grid-cols-[1fr_auto] 1080:items-end">
          <div>
            <Label>Control the sun</Label>
            <Heading className="mt-5 max-w-[760px]" em="the sun.">
              A roof that moves with
            </Heading>
          </div>
          <Lede className="1080:mb-2 1080:max-w-[420px]">
            Louvered covers tilt to let in as much light and air as you want, and no more. Try it: turn the louvers
            and move the sun through the day.
          </Lede>
        </div>

        <Reveal className="mt-12 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgb(27_28_25/0.35)] 700:mt-16">
          <div ref={wrap} className="grid 1080:grid-cols-[1.65fr_1fr]">
            <div className="relative">
              <svg
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                className="block h-auto w-full"
                role="img"
                aria-label={`Illustration of a louvered patio cover in section. At ${clock(t)} with the louvers ${louverWord(deg).toLowerCase()}, about ${shadePct}% of the covered patio is in shade.`}
              >
                <defs>
                  <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={sky.top} />
                    <stop offset="1" stopColor={sky.bottom} />
                  </linearGradient>
                  <radialGradient id="sc-sun">
                    <stop offset="0" stopColor="#fff6da" />
                    <stop offset="0.35" stopColor="#f7c66a" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#f7c66a" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="sc-beam" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#ffd98a" stopOpacity="0.05" />
                  </linearGradient>
                  <clipPath id="sc-under">
                    <rect x="112" y={ROOF - 18} width="572" height={FLOOR - ROOF + 18} />
                  </clipPath>
                </defs>

                <rect width={VB_W} height={FLOOR} fill="url(#sc-sky)" />
                <circle cx={sun[0]} cy={sun[1]} r="70" fill="url(#sc-sun)" />
                <circle cx={sun[0]} cy={sun[1]} r="17" fill="#fff3cf" />

                {/* distant hills */}
                <path d="M0 360 C120 330 210 350 300 338 C420 322 520 350 620 332 C700 320 760 336 800 330 L800 420 L0 420Z" fill="#a8b98f" opacity="0.45" />
                <path d="M0 392 C140 372 260 388 380 380 C520 370 640 392 800 378 L800 420 L0 420Z" fill="#8fa676" opacity="0.5" />

                {/* the shade under the roof, then the sunbeams through it */}
                <rect x="112" y={ROOF} width="556" height={FLOOR - ROOF} fill="#1b1c19" opacity="0.2" />
                <g clipPath="url(#sc-under)" style={{ mixBlendMode: "screen" }}>
                  {runs
                    .filter(([x0, x1]) => x1 > 112 && x0 < 684)
                    .map(([x0, x1]) => (
                      <polygon
                        key={x0}
                        fill="url(#sc-beam)"
                        points={`${x0},${FLOOR} ${x1 + 2},${FLOOR} ${r2(x1 + 2 + dx * reach)},${r2(FLOOR + dy * reach)} ${r2(x0 + dx * reach)},${r2(FLOOR + dy * reach)}`}
                      />
                    ))}
                </g>

                {/* the house */}
                <rect x="0" y="112" width="112" height={FLOOR - 112} fill="#ece6da" />
                {Array.from({ length: 13 }, (_, i) => (
                  <line key={i} x1="0" x2="112" y1={130 + i * 22} y2={130 + i * 22} stroke="#d9d1c2" strokeWidth="1" />
                ))}
                <rect x="0" y="100" width="124" height="14" fill="#303030" />
                <rect x="34" y="250" width="56" height="170" fill="#45473f" />
                <rect x="40" y="256" width="44" height="164" fill="#c9d9e4" opacity="0.6" />

                {/* the patio, with its sunlit stripes */}
                <rect x="112" y={FLOOR} width={VB_W - 112} height={VB_H - FLOOR} fill="#d8d0c0" />
                <rect x="0" y={FLOOR} width="112" height={VB_H - FLOOR} fill="#cfc6b4" />
                <rect x="112" y={FLOOR} width={VB_W - 112} height="10" fill="#8f8573" opacity="0.55" />
                {runs.map(([x0, x1]) => (
                  <rect key={x0} x={x0} y={FLOOR} width={x1 - x0 + 2} height="10" fill="#ffe3a3" />
                ))}
                {Array.from({ length: 12 }, (_, i) => (
                  <line key={i} x1={112 + i * 60} x2={112 + i * 60} y1={FLOOR + 10} y2={VB_H} stroke="#c8bfad" strokeWidth="1" />
                ))}

                {/* a lounge chair and a side table */}
                <path
                  d="M392 420 L392 396 L470 396 L512 360 L520 366 L482 400 L482 420 M400 396 L400 420 M474 400 L474 420"
                  fill="none"
                  stroke="#303030"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M388 392 L476 392 L514 358" fill="none" stroke="#eaf4d7" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
                <rect x="540" y="384" width="34" height="5" rx="2" fill="#303030" />
                <line x1="557" x2="557" y1="389" y2="420" stroke="#303030" strokeWidth="4" />

                {/* the frame: ledger, post, header beam */}
                <rect x="112" y="160" width="14" height="24" fill="#303030" />
                <rect x="668" y="164" width="16" height={FLOOR - 164} fill="#303030" />
                <rect x="660" y="160" width="32" height="24" rx="2" fill="#303030" />
                <line x1="112" x2="692" y1="160" y2="160" stroke="#303030" strokeWidth="2" opacity="0.6" />
                <line x1="112" x2="692" y1="184" y2="184" stroke="#303030" strokeWidth="2" opacity="0.6" />

                {/* the louvers */}
                {BLADES.map((cx) => (
                  <g key={cx} transform={`translate(${cx} ${ROOF}) rotate(${r2(-deg)})`}>
                    <rect x={-BLADE_W / 2} y="-2.6" width={BLADE_W} height="5.2" rx="2.2" fill="#2c2d2a" />
                    <rect x={-BLADE_W / 2 + 2} y="-2.6" width={BLADE_W - 4} height="1.4" rx="0.7" fill="#6b6c66" />
                  </g>
                ))}
              </svg>
              <p className="pointer-events-none absolute bottom-3 left-4 text-[11px] uppercase tracking-[0.2em] text-charcoal/55">
                Illustration, not to scale
              </p>
            </div>

            <div className="flex flex-col gap-8 border-t border-sand p-6 550:p-8 1080:border-l 1080:border-t-0 1080:p-10">
              <div aria-live="polite" className="grid grid-cols-3 gap-4">
                <Readout label="Time" value={clock(t)} />
                <Readout label="Louvers" value={louverWord(deg)} />
                <Readout label="In shade" value={`${shadePct}%`} />
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-mist" aria-hidden="true">
                <div
                  className="h-full origin-left rounded-full bg-charcoal transition-transform duration-200"
                  style={{ transform: `scaleX(${shade})` }}
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="sc-louvers" className="text-[14px] font-medium">
                    Turn the louvers
                  </label>
                  <span className="text-[13px] tabular-nums text-muted">{Math.round(deg)}°</span>
                </div>
                <input
                  id="sc-louvers"
                  type="range"
                  min="0"
                  max="90"
                  step="1"
                  value={Math.round(deg)}
                  onChange={(e) => {
                    cancelAnimationFrame(anim.current);
                    setDeg(Number(e.target.value));
                  }}
                  className="range mt-2"
                  style={{ "--fill": `${(deg / 90) * 100}%` }}
                  aria-valuetext={louverWord(deg)}
                />
                <div className="mt-3 flex gap-2">
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => tweenTo(p.deg)}
                      aria-pressed={Math.round(deg) === p.deg}
                      className="rounded-full border border-charcoal/15 px-4 py-2 text-[13.5px] transition-colors hover:border-charcoal aria-pressed:border-charcoal aria-pressed:bg-charcoal aria-pressed:text-white"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="sc-time" className="text-[14px] font-medium">
                    Move the sun
                  </label>
                  <span className="text-[13px] tabular-nums text-muted">{clock(t)}</span>
                </div>
                <input
                  id="sc-time"
                  type="range"
                  min={T_MIN}
                  max={T_MAX}
                  step="0.25"
                  value={t}
                  onChange={(e) => setT(Number(e.target.value))}
                  className="range mt-2"
                  style={{ "--fill": `${((t - T_MIN) / (T_MAX - T_MIN)) * 100}%` }}
                  aria-valuetext={clock(t)}
                />
                <div className="mt-1 flex justify-between text-[12px] text-muted">
                  <span>7 AM</span>
                  <span>1 PM</span>
                  <span>7 PM</span>
                </div>
              </div>

              <p className="pointer-events-none text-[14px] leading-relaxed text-muted">
                Closed, they shade the whole patio. Tilted, they let light and air through in stripes. Open, you get the
                sky.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Readout({ label, value }) {
  return (
    <div className="pointer-events-none">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
      <p className="mt-1 text-[20px] font-light leading-tight tabular-nums 550:text-[24px]">{value}</p>
    </div>
  );
}
