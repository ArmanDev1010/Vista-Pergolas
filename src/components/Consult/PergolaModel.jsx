"use client";

import { useEffect, useRef } from "react";
import { sizeOf } from "@/data/consult";

// The pergola that builds itself in the consultation dialog as the visitor
// answers: the cover (louvered, solid roof, lattice, awning), how it stands
// (attached to a house, freestanding, cantilevered) and its size. It turns
// on its own, all the time, and can be dragged round. Drawn on a canvas by a
// small engine of boxes: each face lit by a fixed sun, the roof's shadow
// cast on the patio (the louvers' stripes move as they tilt), painted back
// to front. New parts build in: posts rise, beams settle, louvers turn shut
// one after another, an awning rolls out; parts that go fade away; a new
// size stretches what's there.
//
// Reduce Motion plays it calmer, never still: a slower turn, louvers held at
// one angle, parts fading in instead of moving.

const DEG = Math.PI / 180;
const H = 9; // post height, ft
const BEAM_H = 0.85;
const BEAM_W = 0.45;
const PITCH = 26 * DEG;
const SIN_P = Math.sin(PITCH);
const COS_P = Math.cos(PITCH);
const TURN = (2 * Math.PI) / 30; // a turn every 30 s
const TURN_CALM = (2 * Math.PI) / 75;
const LIGHT = (() => {
  const v = [-0.38, 0.86, 0.34];
  const n = Math.hypot(...v);
  return v.map((c) => c / n);
})();

const COLOR = {
  alu: [50, 51, 46],
  blade: [62, 63, 57],
  slab: [231, 224, 210],
  wall: [245, 241, 233],
  roofCap: [118, 114, 105],
  door: [58, 57, 52],
  glass: [184, 204, 212],
  fabric: [237, 231, 216],
  wood: [178, 139, 96],
  white: [250, 249, 245],
};

const DEFAULT_DIMS = { w: 18, d: 12 };
const LARGE = { w: 24, d: 16 };

// ── The parts ──────────────────────────────────────────────────────────────

// A box: centre `c`, size `s`, turned `rot` about the x axis round `pivot`
// (its centre unless given; `c` is then relative to the pivot before
// turning). `grow` is how it builds in, `order` when (seconds after the
// pick), `shadow` whether it throws one, `layer` what it lies on (drawn
// after the frame, in order: 1 on the beams, 2 on that, 3 on top).
const box = (id, c, s, color, more = {}) => ({ id, c, s, color, grow: "drop", order: 0, shadow: true, ...more });

function buildParts({ system, structure, w: W, d: D, tilt }) {
  const parts = [];
  const house = structure === "attached" || (system === "awnings" && structure === "cantilever");
  const awning = system === "awnings";
  const cantilever = structure === "cantilever";

  // the patio, out to the house when there is one
  const back = house ? -D / 2 : -D / 2 - 3;
  parts.push(box("slab", [0, -0.2, (back + D / 2 + 3) / 2], [W + 6, 0.4, D / 2 + 3 - back], COLOR.slab, { kind: "slab", shadow: false }));

  if (house) {
    const hz = -D / 2 - 4.5;
    parts.push(box("house", [0, 6.5, hz], [W + 8, 13, 9], COLOR.wall, { grow: "up", house: true }));
    parts.push(box("house-roof", [0, 13.25, hz], [W + 8.8, 0.5, 9.8], COLOR.roofCap, { order: 0.15, house: true }));
    parts.push(box("door", [-W * 0.18, 3.6, -D / 2 + 0.04], [3.2, 7.2, 0.1], COLOR.door, { order: 0.25, house: true, shadow: false, grow: "fade" }));
    parts.push(box("window", [W * 0.24, 4.6, -D / 2 + 0.04], [5, 3.8, 0.1], COLOR.glass, { order: 0.3, house: true, shadow: false, grow: "fade" }));
  }

  // posts: an awning on its own stands on taller posts at the back, so its
  // fabric slopes; on the wall it has front posts (attached) or none
  // (cantilevered, on folding arms)
  const xs = W > 20 ? [-W / 2 + 0.3, 0, W / 2 - 0.3] : [-W / 2 + 0.3, W / 2 - 0.3];
  const AWNING_RISE = 1.5;
  let rows = [];
  if (awning) rows = structure === "attached" ? ["f"] : cantilever ? [] : ["f", "b"];
  else if (structure === "attached") rows = ["f"];
  else if (cantilever) rows = ["b"];
  else rows = ["f", "b"];
  const postHeight = (row) => (awning && row === "b" ? H + AWNING_RISE : H);
  rows.forEach((row) =>
    xs.forEach((x, i) => {
      const thick = cantilever && !awning ? 0.75 : 0.5;
      const z = row === "f" ? D / 2 - 0.3 : -D / 2 + 0.3;
      const h = postHeight(row);
      parts.push(box(`post-${row}${i}`, [x, h / 2, z], [thick, h, thick], COLOR.alu, { grow: "up", order: 0.05 + i * 0.08 + (row === "b" ? 0.12 : 0) }));
    })
  );

  const top = H + BEAM_H / 2;
  if (!awning) {
    // the frame: front, back (a ledger on the wall when attached) and sides
    const deep = cantilever ? BEAM_H * 1.35 : BEAM_H;
    parts.push(box("beam-front", [0, top, D / 2 - BEAM_W / 2], [W, BEAM_H, BEAM_W], COLOR.alu, { order: 0.4 }));
    parts.push(box("beam-back", [0, top, -D / 2 + BEAM_W / 2], [W, BEAM_H, BEAM_W], COLOR.alu, { order: 0.45 }));
    for (const side of [-1, 1])
      parts.push(
        box(`beam-${side}`, [side * (W / 2 - BEAM_W / 2), H + BEAM_H - deep / 2, 0], [BEAM_W, deep, D - 2 * BEAM_W], COLOR.alu, {
          order: 0.5,
        })
      );
  }

  // What lies on top of the frame is drawn after it, layer by layer (the
  // painter's order alone let a beam show through the roof, 11-28). Against
  // a house wall the roof stops at the wall.
  const backHang = house ? 0 : 0.45;
  if (system === "solid-roof") {
    const k = Math.max(4, Math.round(W / 2.2));
    const pw = W / k;
    const length = D + 0.45 + backHang;
    const slope = Math.atan(0.55 / length);
    for (let i = 0; i < k; i++)
      parts.push(
        box(`panel-${i}`, [0, 0, 0], [pw + 0.03, 0.32, length], [72, 73, 67], {
          pivot: [-W / 2 + pw * (i + 0.5), H + BEAM_H + 0.2, (0.45 - backHang) / 2],
          rot: slope,
          order: 0.75 + i * 0.06,
          layer: 1,
        })
      );
    parts.push(box("gutter", [0, H + BEAM_H - 0.12, D / 2 + 0.6], [W + 0.25, 0.38, 0.38], COLOR.alu, { order: 0.8 + k * 0.06, layer: 2 }));
  } else if (system === "lattice") {
    const hang = 0.55;
    const z0 = -D / 2 - (house ? 0 : hang);
    const z1 = D / 2 + hang;
    const m = Math.round(W / 1.6) + 1;
    for (let i = 0; i < m; i++)
      parts.push(
        box(`rafter-${i}`, [-W / 2 + 0.25 + (i * (W - 0.5)) / (m - 1), H + BEAM_H + 0.28, (z0 + z1) / 2], [0.22, 0.56, z1 - z0], COLOR.alu, {
          order: 0.75 + i * 0.035,
          layer: 1,
        })
      );
    const q = Math.floor((z1 - z0 - 0.2) / 0.75) + 1;
    for (let j = 0; j < q; j++)
      parts.push(box(`lat-${j}`, [0, H + BEAM_H + 0.64, z0 + 0.15 + j * 0.75], [W + 0.9, 0.16, 0.18], COLOR.blade, { order: 1.1 + j * 0.03, layer: 2 }));
  } else if (awning) {
    // The fabric rolls out of a cassette at the back (on the wall, or on the
    // back beam) down to a bar at the front, along a side rail each side; the
    // rails rest on the beams, or on folding arms from the wall when
    // cantilevered. It all slopes at one angle from one pivot, so the parts
    // meet.
    const backY = house ? H + 1.6 : H + AWNING_RISE + 0.1;
    const frontY = cantilever ? H + 0.25 : H + 0.1;
    const pivotZ = -D / 2 + 0.3;
    const run = D - 0.6;
    const len = Math.hypot(run, backY - frontY);
    const angle = Math.atan((backY - frontY) / run);
    const at = (x) => [x, backY, pivotZ];
    if (rows.includes("f")) parts.push(box("beam-front", [0, H - 0.2, D / 2 - 0.3], [W, 0.4, 0.4], COLOR.alu, { order: 0.4 }));
    if (rows.includes("b")) parts.push(box("beam-back", [0, H + AWNING_RISE - 0.2, -D / 2 + 0.3], [W, 0.4, 0.4], COLOR.alu, { order: 0.45 }));
    if (cantilever) {
      // each arm from a point on the wall below the cassette to the bar
      const end = rotX([0, -0.12, len], angle);
      const dy = backY + end[1] - (backY - 1.2);
      const dz = end[2] - 0.1;
      const armLen = Math.hypot(dy, dz);
      for (const side of [-1, 1])
        parts.push(
          box(`arm-${side}`, [0, 0, armLen / 2], [0.16, 0.14, armLen], COLOR.alu, {
            pivot: [side * (W / 2 - 1.2), backY - 1.2, pivotZ + 0.1],
            rot: Math.atan2(-dy, dz),
            grow: "extend",
            order: 0.55,
            layer: 1,
          })
        );
    }
    for (const side of [-1, 1])
      parts.push(
        box(`rail-${side}`, [0, -0.15, len / 2], [0.28, 0.3, len], COLOR.alu, { pivot: at(side * (W / 2 - 0.14)), rot: angle, order: 0.5, layer: 1 })
      );
    parts.push(box("fabric", [0, 0.02, len / 2], [W - 0.56, 0.06, len], COLOR.fabric, { pivot: at(0), rot: angle, grow: "extend", order: 0.65, layer: 2 }));
    parts.push(box("bar", [0, -0.02, len], [W - 0.2, 0.26, 0.3], COLOR.alu, { pivot: at(0), rot: angle, grow: "slide", order: 0.65, layer: 3 }));
    parts.push(box("cassette", [0, 0.18, 0.05], [W, 0.55, 0.6], COLOR.alu, { pivot: at(0), order: 0.4, layer: 3 }));
  } else {
    // louvered (and "not sure": the most versatile, shown until they choose)
    const inner = D - 2 * BEAM_W;
    const n = Math.max(6, Math.round(inner / 0.62));
    const step = inner / n;
    for (let i = 0; i < n; i++)
      parts.push(
        box(`blade-${i}`, [0, H + BEAM_H * 0.55, -D / 2 + BEAM_W + step * (i + 0.5)], [W - 2 * BEAM_W - 0.05, 0.1, step * 0.92], COLOR.blade, {
          rot: tilt,
          grow: "flip",
          order: 0.75 + i * 0.035,
        })
      );
  }

  // a table and benches under it, for scale
  parts.push(box("table", [0, 2.45, 0.4], [5.6, 0.2, 2.8], COLOR.wood, { grow: "fade", order: 1.35 }));
  parts.push(box("table-leg", [0, 1.2, 0.4], [0.5, 2.3, 0.5], COLOR.alu, { grow: "fade", order: 1.35 }));
  parts.push(box("bench-a", [0, 0.75, -1.9], [5, 0.3, 1.2], COLOR.white, { grow: "fade", order: 1.45 }));
  parts.push(box("bench-b", [0, 0.75, 2.7], [5, 0.3, 1.2], COLOR.white, { grow: "fade", order: 1.5 }));
  return parts;
}

// ── Geometry ───────────────────────────────────────────────────────────────

const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const rotX = ([x, y, z], a) => {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [x, y * c - z * s, y * s + z * c];
};

const FACES = [
  [[0, 1, 3, 2], [-1, 0, 0]],
  [[4, 6, 7, 5], [1, 0, 0]],
  [[0, 4, 5, 1], [0, -1, 0]],
  [[2, 3, 7, 6], [0, 1, 0]],
  [[0, 2, 6, 4], [0, 0, -1]],
  [[1, 5, 7, 3], [0, 0, 1]],
];

// The part's eight corners in the world as it builds in (`e` 0 → 1, `calm`
// for Reduce Motion: no moving, only fading).
function corners(p, e, calm) {
  let [cx, cy, cz] = p.c;
  let [sx, sy, sz] = p.s;
  let rot = p.rot || 0;
  let lift = 0;
  const k = ease(e);
  if (!calm) {
    if (p.grow === "up") {
      sy = Math.max(sy * k, 0.01);
      cy = p.c[1] - p.s[1] / 2 + sy / 2;
    } else if (p.grow === "drop") lift = (1 - k) * 2.4;
    else if (p.grow === "flip") {
      rot += (1 - k) * (Math.PI / 2);
      lift = (1 - k) * 0.8;
    }
  }
  if (p.grow === "extend") {
    sz = Math.max(sz * k, 0.01);
    cz = p.c[2] * k;
  } else if (p.grow === "slide") cz = p.c[2] * k;
  const pivot = p.pivot;
  const out = [];
  for (let i = 0; i < 8; i++) {
    const local = [cx + (i & 4 ? sx : -sx) / 2, cy + (i & 2 ? sy : -sy) / 2, cz + (i & 1 ? sz : -sz) / 2];
    let v;
    if (pivot) {
      const r = rotX(local, rot);
      v = [r[0] + pivot[0], r[1] + pivot[1] + lift, r[2] + pivot[2]];
    } else if (rot) {
      const r = rotX([local[0] - cx, local[1] - cy, local[2] - cz], rot);
      v = [r[0] + cx, r[1] + cy + lift, r[2] + cz];
    } else v = [local[0], local[1] + lift, local[2]];
    out.push(v);
  }
  return { pts: out, rot };
}

// Convex hull of 2D points (monotone chain), counter-clockwise.
function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper = [];
  for (let i = p.length - 1; i >= 0; i--) {
    const q = p[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

const rgb = (c, f, a = 1) => `rgba(${Math.round(c[0] * f)},${Math.round(c[1] * f)},${Math.round(c[2] * f)},${a})`;

// ── The component ──────────────────────────────────────────────────────────

export default function PergolaModel({ system, structure, size, className = "", label }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const paramsRef = useRef({ system, structure, size });
  const changedRef = useRef(true);

  useEffect(() => {
    paramsRef.current = { system, structure, size };
    changedRef.current = true;
  }, [system, structure, size]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas.getContext("2d");
    const calmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const font = getComputedStyle(document.body).fontFamily;

    let width = 0;
    let height = 0;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = r.width;
      height = r.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);

    // drag to turn
    let yaw = -0.62;
    let dragging = null;
    const onDown = (event) => {
      dragging = { x: event.clientX, id: event.pointerId };
      canvas.setPointerCapture(event.pointerId);
    };
    const onMove = (event) => {
      if (!dragging || event.pointerId !== dragging.id) return;
      yaw += (event.clientX - dragging.x) * 0.009;
      dragging.x = event.clientX;
    };
    const onUp = () => {
      dragging = null;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const live = new Map(); // id -> { spec, a, target, startAt }
    const dims = { ...DEFAULT_DIMS };
    const frameView = { cz: 0, top: H + 2.2 }; // eased like the size
    let ghost = 1;
    let buildStart = 0;
    let clock = 0;
    let last = performance.now();
    let frame = 0;

    // only while it shows: on the homepage it sits in a section, and a loop
    // running while the page scrolls past costs a phone its smoothness
    let visible = true;
    const draw = (now) => {
      frame = visible ? requestAnimationFrame(draw) : 0;
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock += dt;
      const calm = calmQuery.matches;
      const { system: sys, structure: st, size: sz } = paramsRef.current;
      if (changedRef.current) {
        changedRef.current = false;
        buildStart = clock;
      }
      if (!dragging) yaw += dt * (calm ? TURN_CALM : TURN);

      // the size eases toward the picked one
      const goal = sizeOf(sz) ?? DEFAULT_DIMS;
      const pull = 1 - Math.exp(-dt * 4.5);
      dims.w += (goal.w - dims.w) * pull;
      dims.d += (goal.d - dims.d) * pull;
      ghost += ((sys ? 0 : 1) - ghost) * (1 - Math.exp(-dt * 5));

      // the louvers tilt slowly open and shut (held part-open when calm)
      const tilt = calm ? 40 * DEG : (50 + 28 * Math.sin(clock * 0.5)) * DEG;
      const specs = sys ? buildParts({ system: sys, structure: st, w: dims.w, d: dims.d, tilt }) : buildParts({ system: null, structure: null, w: dims.w, d: dims.d, tilt }).filter((p) => p.kind === "slab");
      const seen = new Set();
      for (const spec of specs) {
        seen.add(spec.id);
        const entry = live.get(spec.id);
        if (entry) {
          entry.spec = spec;
          if (entry.target === 0) {
            entry.target = 1;
            entry.startAt = clock;
          }
        } else live.set(spec.id, { spec, a: spec.kind === "slab" ? 1 : 0, target: 1, startAt: Math.max(clock, buildStart + spec.order) });
      }
      for (const [id, entry] of live) {
        if (!seen.has(id) && entry.target === 1) {
          entry.target = 0;
          entry.startAt = clock;
        }
        if (clock < entry.startAt) continue;
        if (entry.target === 1) entry.a = Math.min(1, entry.a + dt / (calm ? 0.8 : 0.6));
        else {
          entry.a = Math.max(0, entry.a - dt / 0.35);
          if (entry.a === 0) live.delete(id);
        }
      }

      // The view: it turns about the middle of the patio (and the house, when
      // there is one), fitted to it halfway between this size and the
      // largest, so a bigger one reads bigger.
      const hasHouse = Boolean(sys) && (st === "attached" || (sys === "awnings" && st === "cantilever"));
      const plan = (w, d) => {
        const half = (w + (hasHouse ? 8.8 : 6)) / 2;
        const z0 = hasHouse ? -d / 2 - 9.4 : -d / 2 - 3;
        const z1 = d / 2 + 3;
        return { cz: (z0 + z1) / 2, r: Math.hypot(half, (z1 - z0) / 2) };
      };
      const here = plan(dims.w, dims.d);
      const R = (here.r + plan(LARGE.w, LARGE.d).r) / 2;
      frameView.cz += (here.cz - frameView.cz) * pull;
      frameView.top += ((hasHouse ? 13.5 : H + 2.2) - frameView.top) * pull;
      const top = frameView.top;
      const S = Math.min((width * 0.94) / (2 * R), (height * 0.84) / (2 * R * SIN_P + top * COS_P));
      const ox = width / 2;
      const oy = height / 2 + S * ((top * COS_P) / 2);
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const view = ([x, y, z0]) => {
        const z = z0 - frameView.cz;
        const xr = x * cy + z * sy;
        const zr = -x * sy + z * cy;
        return [ox + S * xr, oy - S * (y * COS_P - zr * SIN_P), y * SIN_P + zr * COS_P];
      };

      ctx.clearRect(0, 0, width, height);

      // every part's corners as it stands now
      const items = [];
      let slab = null;
      for (const entry of live.values()) {
        const { pts, rot } = corners(entry.spec, entry.a, calm);
        const item = { entry, pts, rot, screen: pts.map(view) };
        item.depth = item.screen.reduce((sum, v) => sum + v[2], 0) / 8;
        if (entry.spec.kind === "slab") slab = item;
        else items.push(item);
      }

      const drawBox = (item, alpha) => {
        const { spec } = item.entry;
        for (const [idx, n0] of FACES) {
          const n = item.rot ? rotX(n0, item.rot) : n0;
          const facing = n[1] * SIN_P + (-n[0] * sy + n[2] * cy) * COS_P;
          if (facing <= 0.001) continue;
          const lit = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
          const f = 0.66 + 0.36 * lit;
          ctx.beginPath();
          idx.forEach((i, k) => (k ? ctx.lineTo(item.screen[i][0], item.screen[i][1]) : ctx.moveTo(item.screen[i][0], item.screen[i][1])));
          ctx.closePath();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = rgb(spec.color, Math.min(f, 1.04));
          ctx.fill();
          ctx.strokeStyle = rgb(spec.color, Math.min(f, 1.04) * 0.93);
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      };

      // a soft ground shadow under the whole patio
      if (slab) {
        const c = view([0, -0.4, slab.entry.spec.c[2]]);
        const rx = S * R * 1.08;
        ctx.save();
        ctx.translate(c[0], c[1] + S * 0.8);
        ctx.scale(1, SIN_P * 0.95);
        const glow = ctx.createRadialGradient(0, 0, rx * 0.5, 0, 0, rx);
        glow.addColorStop(0, "rgba(58, 52, 40, 0.16)");
        glow.addColorStop(1, "rgba(58, 52, 40, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        drawBox(slab, 1);
      }

      // the shadows on the patio: each part's outline cast along the light
      // onto the ground, all filled at once so overlaps don't darken
      if (slab) {
        const topFace = [2, 3, 7, 6].map((i) => slab.screen[i]);
        ctx.save();
        ctx.beginPath();
        topFace.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.clip();
        ctx.beginPath();
        for (const item of items) {
          const { spec, a, target } = item.entry;
          if (!spec.shadow || a < 0.05 || (target === 0 && a < 0.5)) continue;
          const cast = item.pts.map(([x, y, z]) => [x - (LIGHT[0] * y) / LIGHT[1], z - (LIGHT[2] * y) / LIGHT[1]]);
          const outline = hull(cast).map(([x, z]) => view([x, 0.01, z]));
          outline.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.closePath();
        }
        ctx.fillStyle = "rgba(58, 52, 40, 0.2)";
        ctx.fill("nonzero");
        ctx.restore();
      }

      // before anything's picked: the frame as a dashed outline
      if (ghost > 0.02) {
        const w = dims.w / 2;
        const d = dims.d / 2;
        const corner = [
          [-w, -d],
          [w, -d],
          [w, d],
          [-w, d],
        ];
        ctx.save();
        ctx.globalAlpha = ghost * 0.55;
        ctx.strokeStyle = "#303030";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        for (const [x, z] of corner) {
          const a = view([x, 0, z]);
          const b = view([x, H, z]);
          ctx.moveTo(a[0], a[1]);
          ctx.lineTo(b[0], b[1]);
        }
        corner.forEach(([x, z], k) => {
          const p = view([x, H + BEAM_H, z]);
          k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        });
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      }

      // The order: the frame, posts, louvers and furniture back to front;
      // then what lies on them, layer by layer (a beam drawn after a roof
      // panel showed through it). The house stands behind the patio, so it
      // goes first while you look from the patio's side, and last, gone
      // see-through, once it's between you and the pergola (sorted with the
      // rest, a corner of it showed through the roof).
      const behind = (item) => item.entry.spec.house;
      const pergola = items.filter((item) => !behind(item));
      pergola.sort((p, q) => (p.entry.spec.layer || 0) - (q.entry.spec.layer || 0) || p.depth - q.depth);
      const houseParts = items.filter(behind).sort((p, q) => p.depth - q.depth);
      const fromPatio = cy > 0;
      const seeThrough = Math.min(Math.max(-cy * 3, 0), 1);
      for (const item of fromPatio ? [...houseParts, ...pergola] : [...pergola, ...houseParts]) {
        const { spec, a, target } = item.entry;
        let alpha = spec.grow === "up" || spec.grow === "extend" || spec.grow === "slide" ? Math.min(1, a * 3) : ease(a);
        if (calm && spec.grow !== "extend" && spec.grow !== "slide") alpha = ease(a);
        if (target === 0) alpha = a;
        if (spec.house) alpha *= 1 - 0.7 * seeThrough;
        if (alpha < 0.01) continue;
        drawBox(item, alpha);
      }
      ctx.globalAlpha = 1;

      // the size along two edges, once it's picked
      if (sys && sz && sz !== "not-sure") {
        ctx.font = `500 12px ${font}`;
        ctx.fillStyle = "rgba(48, 48, 48, 0.75)";
        ctx.textAlign = "center";
        const front = view([0, 0, dims.d / 2 + 4.2]);
        const side = view([(yaw % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) < Math.PI ? -dims.w / 2 - 4.2 : dims.w / 2 + 4.2, 0, 0]);
        const goalDims = sizeOf(sz);
        ctx.fillText(`${goalDims.w} ft`, front[0], front[1]);
        ctx.fillText(`${goalDims.d} ft`, side[0], side[1]);
      }
    };
    frame = requestAnimationFrame(draw);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    seen.observe(wrap);

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className || "relative"}>
      <canvas ref={canvasRef} role="img" aria-label={label} className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" />
    </div>
  );
}
