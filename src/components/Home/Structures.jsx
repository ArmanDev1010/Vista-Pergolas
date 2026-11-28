import { Label, WRAP } from "@/components/UI/parts";
import Reveal from "@/components/UI/Reveal";
import { STRUCTURES } from "@/data/systems";

// Attached, freestanding or cantilevered: the same louvered cover drawn three
// ways in isometric line, the part that makes each one what it is in green.

const W = 12; // ft along x
const D = 9; // ft along z
const H = 8; // ft up
const S = 10; // px per ft
const C30 = Math.cos(Math.PI / 6);
const S30 = 0.5;
const OX = 137;
const OY = 125;

const r2 = (n) => Math.round(n * 100) / 100;
const P = (x, y, z) => [r2(OX + (x - z) * C30 * S), r2(OY + (x + z) * S30 * S - y * S)];
const line = (a, b) => `M${P(...a).join(" ")}L${P(...b).join(" ")}`;
const poly = (...pts) => pts.map((p) => P(...p).join(",")).join(" ");

function Drawing({ kind }) {
  const posts =
    kind === "attached"
      ? [
          [0, D],
          [W, D],
        ]
      : kind === "freestanding"
        ? [
            [0, 0],
            [W, 0],
            [0, D],
            [W, D],
          ]
        : [
            [0, 0],
            [W, 0],
          ];
  const slats = Array.from({ length: 13 }, (_, i) => 0.55 + i * 0.66).filter((z) => z < D - 0.3);
  const green = "var(--color-lime-deep)";
  const ink = "var(--color-charcoal)";

  return (
    <svg viewBox="0 0 300 250" className="h-auto w-full" aria-hidden="true">
      {/* the ground and the shade the roof throws on it */}
      <polygon points={poly([-1.5, 0, -1.5], [W + 1.5, 0, -1.5], [W + 1.5, 0, D + 1.5], [-1.5, 0, D + 1.5])} fill="var(--color-stone)" />
      <polygon points={poly([1.2, 0, 0.6], [W + 1.2, 0, 0.6], [W + 1.2, 0, D + 0.6], [1.2, 0, D + 0.6])} fill="#303030" opacity="0.07" />

      {kind === "attached" && (
        <>
          <polygon points={poly([-1.5, 0, 0], [W + 1.5, 0, 0], [W + 1.5, H + 3.5, 0], [-1.5, H + 3.5, 0])} fill="#efe9dd" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={line([-1.5, 1.2 + i * 1.25, 0], [W + 1.5, 1.2 + i * 1.25, 0])} stroke="#ddd4c3" strokeWidth="1" />
          ))}
          <polygon points={poly([4, 0, 0], [8, 0, 0], [8, 6.6, 0], [4, 6.6, 0])} fill="#d7e2e8" />
          {/* the ledger on the wall */}
          <path d={line([0, H, 0.05], [W, H, 0.05])} stroke={green} strokeWidth="6" strokeLinecap="round" />
        </>
      )}

      {/* posts */}
      {posts.map(([x, z]) => (
        <path
          key={`${x}-${z}`}
          d={line([x, 0, z], [x, H, z])}
          stroke={kind === "freestanding" ? green : ink}
          strokeWidth="5"
          strokeLinecap="square"
        />
      ))}

      {/* the frame */}
      {kind !== "attached" && <path d={line([0, H, 0], [W, H, 0])} stroke={ink} strokeWidth="4" strokeLinecap="round" />}
      <path d={line([0, H, D], [W, H, D])} stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path
        d={line([0, H, kind === "cantilever" ? -0.6 : 0], [0, H, D])}
        stroke={kind === "cantilever" ? green : ink}
        strokeWidth={kind === "cantilever" ? 5 : 4}
        strokeLinecap="round"
      />
      <path
        d={line([W, H, kind === "cantilever" ? -0.6 : 0], [W, H, D])}
        stroke={kind === "cantilever" ? green : ink}
        strokeWidth={kind === "cantilever" ? 5 : 4}
        strokeLinecap="round"
      />

      {/* louvers */}
      {slats.map((z) => (
        <path key={z} d={line([0.3, H + 0.05, z], [W - 0.3, H + 0.05, z])} stroke={ink} strokeWidth="1.6" opacity="0.75" />
      ))}

      {kind === "cantilever" && (
        <>
          {/* where the front posts would be: nothing */}
          <path d={line([0, 0, D], [0, H - 0.4, D])} stroke={green} strokeWidth="1.5" strokeDasharray="3 4" />
          <path d={line([W, 0, D], [W, H - 0.4, D])} stroke={green} strokeWidth="1.5" strokeDasharray="3 4" />
        </>
      )}
    </svg>
  );
}

export default function Structures() {
  return (
    <section className="section-structures bg-white pb-24 700:pb-32">
      <div className={WRAP}>
        <div className="rounded-[28px] border border-sand bg-stone/60 p-6 550:p-10 1080:p-14">
          <div className="grid gap-6 1080:grid-cols-[1fr_1.1fr] 1080:items-end">
            <div>
              <Label>Design &amp; structure</Label>
              <h2 className="pointer-events-none mt-5 text-balance text-[clamp(30px,3.8vw,48px)] font-light leading-[1.05] tracking-[-0.02em]">
                Attached, freestanding <em className="font-serif font-normal italic">or cantilevered.</em>
              </h2>
            </div>
            <p className="pointer-events-none max-w-[520px] text-[16.5px] leading-relaxed text-muted 1080:justify-self-end">
              Every system can be configured for your space, your layout and its structural needs. In green: what sets
              each one apart.
            </p>
          </div>
          <div className="mt-10 grid gap-5 700:grid-cols-3">
            {STRUCTURES.map((s, i) => (
              <Reveal key={s.slug} delay={i * 110} className="rounded-[22px] bg-white p-5 550:p-6">
                <Drawing kind={s.slug} />
                <h3 className="pointer-events-none mt-2 text-[24px] font-light tracking-[-0.01em]">{s.name}</h3>
                <p className="pointer-events-none mt-1 text-[15.5px] leading-relaxed text-muted">{s.line}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
