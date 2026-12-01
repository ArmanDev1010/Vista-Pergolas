"use client";

import { useEffect, useState } from "react";
import { HiPlus } from "react-icons/hi2";
import Logo from "@/components/UI/Logo";
import { Heading, Label, Lede, WRAP } from "@/components/UI/parts";
import { AREA_EVENT, BASE, SERVICE_AREAS, takePendingArea } from "@/data/areas";
import { phoneDisplay, phoneHref } from "@/data/business";

// The map: Google's own, embedded (no key needed) with no pin of its own,
// at zoom 10, centred on the middle of the places (data/areas.js). On a
// smaller screen it's drawn smaller (--s: 0.62 on a phone, 0.8 from 700, 1
// from 900) rather than a zoom out, whose town names came out big and under
// the pins; smaller, they're the ground's texture.
const CENTER = [34.145, -118.49];
const ZOOM = 10;
const MAP_SRC = `https://maps.google.com/maps?ll=${CENTER.join(",")}&z=${ZOOM}&t=m&hl=en&output=embed`;

// Where a place sits on that map, in pixels from its centre at full size
// (Web Mercator, Google's: 256px tiles, doubling with each zoom), as CSS
// variables; the pins multiply them by the map's scale, so each lands on its
// town at any window size.
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const at = ([lat, lon]) => {
  const world = 256 * 2 ** ZOOM;
  const x = ((lon - CENTER[1]) / 360) * world;
  const y = ((merc(CENTER[0]) - merc(lat)) / (2 * Math.PI)) * world;
  return { "--x": `${x.toFixed(1)}px`, "--y": `${y.toFixed(1)}px` };
};
const PIN = "absolute h-0 w-0 left-[calc(50%+var(--x)*var(--s))] top-[calc(50%+var(--y)*var(--s))]";

// which side of its pin a name sits (from 900px, at full size; smaller, the
// pins only)
const SIDE = {
  right: "left-3.5 top-0 -translate-y-1/2",
  left: "right-3.5 top-0 -translate-y-1/2",
  above: "bottom-3.5 left-0 -translate-x-1/2",
  below: "top-3.5 left-0 -translate-x-1/2",
};

const slugFromHash = () => (window.location.hash.startsWith("#area-") ? window.location.hash.slice(6) : null);

// Where Vista builds, the section before the footer (round 4). Round 6, the
// user: Google's map of the whole area instead of one per place, the places
// in tidy columns like HB Links' and LeTara's (five across, two rows),
// smaller, ten at most, each leading to its own page later; the map maybe as
// the section's background, like HB Links' contact page. So the map runs
// under everything below the heading (softened toward stone, out of reach of
// the pointer: it's the ground, not a tool), Vista's own pins on the ten
// places, rings spreading out from Chatsworth, and the places on white tiles
// in a frosted panel over it, then a line for the rest. Pointing at a tile
// (or picking a place in the navbar's menu, from any page: `#area-<slug>`
// and the anchors at the top) marks its pin.
export default function ServiceAreas() {
  const [hover, setHover] = useState(null);
  const [picked, setPicked] = useState(null);
  const active = hover ?? picked;

  useEffect(() => {
    const show = (slug) => SERVICE_AREAS.some((a) => a.slug === slug) && setPicked(slug);
    show(takePendingArea() || slugFromHash());
    const onPick = (e) => {
      takePendingArea();
      show(e.detail);
    };
    const onHash = () => show(slugFromHash());
    window.addEventListener(AREA_EVENT, onPick);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener(AREA_EVENT, onPick);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return (
    <section id="service-areas" className="relative isolate overflow-hidden bg-stone pt-24 700:pt-28">
      {SERVICE_AREAS.map((a) => (
        <span key={a.slug} id={`area-${a.slug}`} aria-hidden="true" className="absolute left-0 top-0" />
      ))}

      <div className={WRAP}>
        <div className="grid gap-6 1080:grid-cols-[1fr_auto] 1080:items-end 1080:gap-8">
          <div>
            <Label>Service areas</Label>
            <Heading className="mt-5 max-w-[860px]" em="Los Angeles.">
              Pergolas &amp; patio covers across greater
            </Heading>
          </div>
          <Lede className="1080:mb-2 1080:max-w-[380px]">
            From the Valley to the coast and the foothills, in Los Angeles and Ventura counties.
          </Lede>
        </div>
      </div>

      {/* the map, from here to the foot: its middle (--zh tall) holds the pins */}
      <div className="relative mt-6 overflow-hidden pb-24 [--s:0.62] [--zh:230px] 700:mt-8 700:pb-28 700:[--s:0.8] 700:[--zh:290px] 900:[--s:1] 900:[--zh:330px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {/* centred on the pins, then scaled (its top runs off above; its
              foot, with Google's marks, sits at the section's foot; its sides
              run past the edges, taking its inert buttons out of view).
              (Chrome on iPhone touches the frame before the page's script
              runs; harmless, so React is told to expect it.) */}
          <iframe
            suppressHydrationWarning
            title="Map of Los Angeles and Ventura counties"
            src={MAP_SRC}
            tabIndex={-1}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute left-1/2 top-[calc(var(--zh)/2)] h-[calc((200%-var(--zh))/var(--s))] w-[calc((100%+128px)/var(--s))] -translate-x-1/2 -translate-y-1/2 scale-[var(--s)] border-0 [filter:grayscale(1)_sepia(0.16)_contrast(0.88)_brightness(1.05)]"
          />
          <div className="absolute inset-0 bg-stone/45" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-stone to-stone/0 700:h-28" />
        </div>

        <div className={WRAP}>
          <div aria-hidden="true" className="pointer-events-none relative h-[var(--zh)]">
            {/* Chatsworth, where Vista works from, and rings spreading out over the places */}
            <span className={PIN} style={at(BASE.at)}>
              {[0, 1].map((k) => (
                <span
                  key={k}
                  className="area-ring absolute left-0 top-0 h-[calc(720px*var(--s))] w-[calc(720px*var(--s))] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime-deep/40 bg-lime/[0.07]"
                  style={{ animationDelay: `${k * -4}s` }}
                />
              ))}
              <span className="absolute left-0 top-0 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-charcoal shadow-[0_6px_16px_-6px_rgb(27_28_25/0.7)] ring-4 ring-white/80">
                <Logo mark className="h-3.5 w-auto text-lime" />
              </span>
              <span className="absolute bottom-5 left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-charcoal px-2.5 py-1 text-[12px] leading-none text-white max-900:hidden">
                Our base · {BASE.name}
              </span>
            </span>

            {SERVICE_AREAS.map((a) => {
              const on = a.slug === active;
              return (
                <span key={a.slug} className={`${PIN} ${on ? "z-10" : ""}`} style={at(a.at)}>
                  <span
                    className={`absolute left-0 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_2px_6px_rgb(27_28_25/0.35)] ring-[3px] transition-[background-color,box-shadow,scale] duration-300 ${
                      on ? "scale-150 bg-charcoal ring-lime" : "bg-lime ring-white"
                    }`}
                  />
                  <span
                    className={`absolute whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] leading-none shadow-[0_6px_16px_-8px_rgb(27_28_25/0.5)] transition-colors duration-300 max-900:hidden ${SIDE[a.label]} ${
                      on ? "bg-charcoal text-white" : "bg-white/95 text-charcoal"
                    }`}
                  >
                    {a.name}
                  </span>
                </span>
              );
            })}
          </div>

          {/* the places: plain for now, links once they have pages */}
          <div className="relative rounded-[26px] border border-white/70 bg-stone/80 p-3 shadow-[0_30px_80px_-40px_rgb(27_28_25/0.55)] backdrop-blur-md 550:p-4">
            <ul aria-label="Cities and regions we serve" className="grid gap-2 550:grid-cols-2 1080:grid-cols-5">
              {SERVICE_AREAS.map((a) => {
                const on = a.slug === active;
                return (
                  <li
                    key={a.slug}
                    onMouseEnter={() => setHover(a.slug)}
                    onMouseLeave={() => setHover(null)}
                    className={`flex items-center gap-2.5 rounded-[14px] border px-4 py-3.5 transition-colors duration-300 1080:px-3.5 1280:px-4 ${
                      on ? "border-charcoal bg-charcoal text-white" : "border-charcoal/10 bg-white text-charcoal"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full border-2 transition-colors duration-300 ${on ? "border-lime bg-lime" : "border-lime-deep"}`}
                    />
                    <span className="text-[15px] leading-tight 1280:text-[16px]">{a.name}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-[14px] border border-dashed border-lime-deep/45 bg-mist/80 px-4 py-3.5">
              <p className="pointer-events-none flex items-center gap-3 text-[14.5px] leading-snug text-charcoal/85">
                <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-charcoal">
                  <HiPlus className="h-3.5 w-3.5" />
                </span>
                Serving cities and neighborhoods across Los Angeles &amp; Ventura counties
              </p>
              <p className="pl-9 text-[14px] text-muted 700:pl-0">
                Don&apos;t see yours?{" "}
                <a href={phoneHref()} className="whitespace-nowrap font-medium tabular-nums text-charcoal underline decoration-lime decoration-2 underline-offset-4 hover:text-lime-deep">
                  Call {phoneDisplay()}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
