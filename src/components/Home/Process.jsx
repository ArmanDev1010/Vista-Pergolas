"use client";

import { useEffect, useRef } from "react";
import { Heading, Label, Lede, WRAP } from "@/components/UI/parts";
import { PROCESS } from "@/data/content";

// The five steps as one day, sunrise to sunset: a sun crosses an arc over
// them once the section is in view and lights each step as it passes. The
// sun turns about the arc's centre (a rotation, so the compositor runs it);
// each step's light is timed to the moment the sun reaches it.
//
// The arc in container units (1 = 1% of the box's width): a chord from 6
// to 94 with a 14-unit rise. The steps sit evenly at 10, 30 … 90.
const PAD = 6;
const HALF = 44;
const RISE = 14;
const R = (HALF * HALF + RISE * RISE) / (2 * RISE);
const SWEEP = Math.asin(HALF / R); // radians either side of noon
const DURATION = 4.2; // s, as in globals.css
const START = 0.2;

const r2 = (n) => Math.round(n * 100) / 100;

const NODES = [10, 30, 50, 70, 90].map((x) => {
  const phi = Math.asin((x - 50) / R);
  const y = PAD + R - R * Math.cos(phi);
  // When the sun gets there: its share of the sweep, through the sine
  // ease-in-out the rotation uses.
  const f = (phi + SWEEP) / (2 * SWEEP);
  const u = Math.acos(1 - 2 * f) / Math.PI;
  return { x, y: r2(y), at: `${r2(START + u * DURATION)}s` };
});

const BOX_H = PAD + RISE + 6;

export default function Process() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.sun = "go";
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="process" className="overflow-hidden bg-stone py-24 700:py-32">
      <div className={WRAP}>
        <div className="grid gap-8 1080:grid-cols-[1fr_auto] 1080:items-end">
          <div>
            <Label>How it works</Label>
            <Heading className="mt-5 max-w-[760px]" em="final walkthrough.">
              From first visit to
            </Heading>
          </div>
          <Lede className="1080:mb-2 1080:max-w-[400px]">
            Design, engineering, permits and installation, from one team. Here&apos;s the day, sunrise to sunset.
          </Lede>
        </div>

        <div ref={ref} className="@container mt-14 700:mt-20">
          <div className="relative" style={{ height: `${BOX_H}cqw` }}>
            <svg viewBox={`0 0 100 ${BOX_H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              <path
                d={`M ${50 - HALF} ${PAD + RISE} A ${r2(R)} ${r2(R)} 0 0 1 ${50 + HALF} ${PAD + RISE}`}
                fill="none"
                stroke="var(--color-sand)"
                strokeWidth="0.35"
                strokeDasharray="0.9 1.1"
              />
              <line x1="0" x2="100" y1={PAD + RISE + 0.2} y2={PAD + RISE + 0.2} stroke="var(--color-charcoal)" strokeOpacity="0.15" strokeWidth="0.2" />
            </svg>

            {/* the sun, turning about the arc's centre */}
            <div
              aria-hidden="true"
              className="sun-orbit absolute h-0 w-0"
              style={{ left: "50cqw", top: `${r2(PAD + R)}cqw`, "--sweep": `${r2((SWEEP * 180) / Math.PI)}deg` }}
            >
              <div className="absolute" style={{ transform: `translate(-50%, -50%) translateY(-${r2(R)}cqw)` }}>
                <span className="block h-[5.5cqw] max-h-16 min-h-7 w-[5.5cqw] min-w-7 max-w-16 rounded-full bg-sun shadow-[0_0_0_10px_rgb(247_198_106/0.22),0_0_60px_20px_rgb(247_198_106/0.45)]" />
              </div>
            </div>

            {NODES.map((n, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="step-node absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-charcoal/20 bg-stone text-[13px] font-medium text-charcoal/60 700:h-11 700:w-11 700:text-[14px]"
                style={{ left: `${n.x}%`, top: `${n.y}cqw`, "--at": n.at }}
              >
                {i + 1}
              </span>
            ))}
          </div>

          <ol className="mt-8 grid gap-6 700:mt-10 700:grid-cols-5 700:gap-4">
            {PROCESS.map((s, i) => (
              <li
                key={s.title}
                className="step-text pointer-events-none flex gap-4 border-t border-charcoal/10 pt-5 700:block 700:border-0 700:pt-0 700:text-center"
                style={{ "--at": NODES[i].at }}
              >
                <span className="text-[13px] font-medium tracking-[0.18em] text-lime-deep 700:hidden">0{i + 1}</span>
                <div>
                  <h3 className="text-[20px] font-normal leading-tight tracking-[-0.01em] 1080:text-[22px]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted 700:mx-auto 700:max-w-[220px]">{s.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
