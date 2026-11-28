"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiStar, HiArrowUpRight } from "react-icons/hi2";
import { PillLink, WRAP } from "@/components/UI/parts";

const BLADES = 14;

const TRUST = ["5-star rated in Los Angeles", "Designed, engineered & built in LA", "Residential & commercial"];

// The homepage's opening: the photo starts under a closed louvered roof,
// aluminum blades edge to edge, and the roof turns open top to bottom as
// the page opens (CSS, so it runs before any script). The roof button lets
// the visitor close it and open it again: the product, working.
export default function Hero() {
  // "intro" = the opening animation; then "closed" / "open" by the button.
  const [roof, setRoof] = useState("intro");
  const closed = roof === "closed";

  return (
    <section id="hero" className="relative isolate h-[calc(100*var(--svh))] min-h-[660px] overflow-hidden bg-night text-white 700:min-h-[700px]">
      <Image
        src="/images/projects/hillside-retreat/1.jpg"
        alt="A dark louvered pergola on a hillside terrace beside an infinity-edge pool, with the valley beyond"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[32%_50%]"
      />
      {/* Shade for the words, kept off the pergola itself. */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/35 to-night/45" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-night/65 via-night/15 to-transparent" />

      <div aria-hidden="true" data-roof={roof === "intro" ? undefined : roof} className="roof absolute inset-0 flex flex-col">
        {Array.from({ length: BLADES }, (_, i) => (
          <div key={i} className="blade flex-1" style={{ "--i": i }} />
        ))}
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end pb-6 pt-28 700:pb-8">
        <div className={`${WRAP} grid items-end gap-10 1080:grid-cols-[1fr_auto]`}>
          <div className="max-w-[880px]">
            <h1>
              <span
                className="rise flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.24em] text-white/85 550:text-[12.5px]"
                style={{ "--d": "150ms" }}
              >
                <span aria-hidden="true" className="h-px w-10 bg-lime" />
                Custom patio covers &amp; pergolas in Los Angeles
              </span>
              <span
                className="rise mt-5 block text-[clamp(52px,8.6vw,136px)] font-light leading-[0.9] tracking-[-0.04em] 700:mt-6"
                style={{ "--d": "260ms" }}
              >
                Outdoor elegance,
                <br />
                <em className="font-serif font-normal italic tracking-[-0.015em] text-lime">elevated.</em>
              </span>
            </h1>
            <p
              className="rise pointer-events-none mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/80 700:text-[19px]"
              style={{ "--d": "420ms" }}
            >
              Louvered roofs, solid and lattice patio covers, and retractable awnings: designed, engineered and built
              for the way you live outside.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3 max-550:flex-col" style={{ "--d": "540ms" }}>
              <PillLink href="#consultation" className="max-550:justify-between">
                Book a free consultation
              </PillLink>
              <PillLink href="/projects" variant="ghost" className="max-550:justify-between">
                See our projects
              </PillLink>
            </div>
          </div>

          <Link
            href="/projects?project=hillside-retreat"
            className="rise group hidden w-[300px] rounded-[22px] border border-white/15 bg-white/10 p-5 backdrop-blur-md transition-colors hover:bg-white/15 1080:block"
            style={{ "--d": "800ms" }}
          >
            <span className="flex items-center justify-between text-[11.5px] uppercase tracking-[0.22em] text-white/60">
              In the photo
              <HiArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </span>
            <span className="mt-3 block text-[22px] font-light leading-tight">The Hillside Retreat</span>
            <span className="mt-1 block text-[14px] text-white/65">A louvered roof over a terrace with the whole valley in view.</span>
          </Link>
        </div>

        <div className={`${WRAP} mt-10 700:mt-14`}>
          <div className="rise flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/15 pt-5" style={{ "--d": "700ms" }}>
            <ul className="pointer-events-none flex flex-wrap gap-x-7 gap-y-2 text-[13.5px] text-white/75">
              {TRUST.map((t, i) => (
                <li key={t} className="flex items-center gap-2">
                  {i === 0 ? (
                    <span className="flex text-lime" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, k) => (
                        <HiStar key={k} className="h-3.5 w-3.5" />
                      ))}
                    </span>
                  ) : (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-lime" />
                  )}
                  {t}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setRoof(closed ? "open" : "closed")}
              aria-pressed={closed}
              className="group flex items-center gap-3 rounded-full border border-white/25 py-2 pl-2 pr-4 text-[13.5px] text-white/85 transition-colors hover:border-lime hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50"
            >
              <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-white/10 group-hover:bg-lime/20">
                <span className="flex flex-col gap-[2px]">
                  {[0, 1, 2].map((k) => (
                    <span
                      key={k}
                      className="block h-[3px] w-3.5 rounded-[1px] bg-current transition-transform duration-500"
                      style={{ transform: closed ? "scaleY(1.35)" : "scaleY(0.35)", transitionDelay: `${k * 60}ms` }}
                    />
                  ))}
                </span>
              </span>
              {closed ? "Open the roof" : "Close the roof"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
