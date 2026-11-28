"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiArrowUpRight } from "react-icons/hi2";
import { Heading, Label, Lede, WRAP } from "@/components/UI/parts";
import Reveal from "@/components/UI/Reveal";
import { SYSTEMS } from "@/data/systems";

// The four systems as tall slats side by side, like louvers: pointing at
// one (or tabbing to it) widens it to show its photo and what it's for.
// Under 1080px they're cards.
export default function Systems() {
  const [active, setActive] = useState(0);

  return (
    <section id="systems" className="bg-white py-24 700:py-32">
      <div className={WRAP}>
        <div className="grid gap-8 1080:grid-cols-[1fr_auto] 1080:items-end">
          <div>
            <Label>Patio cover systems</Label>
            <Heading className="mt-5 max-w-[720px]" em="patio.">
              Four ways to cover a
            </Heading>
          </div>
          <Lede className="1080:mb-2 1080:max-w-[420px]">
            Each one designed around your home&apos;s architecture, your layout, and how you&apos;ll use the space.
          </Lede>
        </div>

        {/* Desktop: the slats */}
        <Reveal className="mt-14 hidden h-[620px] gap-3 1080:flex 1440:h-[660px]">
          {SYSTEMS.map((s, i) => {
            const open = i === active;
            return (
              <div
                key={s.slug}
                data-open={open}
                onMouseEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
                className="slat relative min-w-0 overflow-hidden rounded-[24px] bg-night text-white"
                style={{ flexGrow: open ? 3.6 : 1, flexBasis: 0 }}
              >
                <Image
                  src={s.image.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 1080px) 52vw, 100vw"
                  className="slat-img object-cover"
                  style={{ objectPosition: s.image.pos }}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    open ? "bg-gradient-to-t from-night/90 via-night/25 to-night/10" : "bg-night/55"
                  }`}
                />

                {/* Closed: the number up top, the name running up the slat. */}
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  aria-controls={`system-${s.slug}`}
                  className={`absolute inset-0 flex flex-col justify-between p-6 text-left transition-opacity duration-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-lime/60 ${
                    open ? "pointer-events-none opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="text-[13px] tracking-[0.2em] text-white/60">0{i + 1}</span>
                  <span className="text-[28px] font-light tracking-[-0.01em] [writing-mode:vertical-rl] rotate-180">
                    {s.name}
                  </span>
                </button>

                {/* Open: what it is. */}
                <div
                  id={`system-${s.slug}`}
                  className={`absolute inset-x-0 bottom-0 p-9 transition-[opacity,transform] duration-700 ${
                    open ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-4 opacity-0"
                  }`}
                >
                  <p className="pointer-events-none text-[13px] tracking-[0.2em] text-lime">0{i + 1}</p>
                  <h3 className="pointer-events-none mt-3 text-[44px] font-light leading-none tracking-[-0.02em]">{s.name}</h3>
                  <p className="pointer-events-none mt-4 max-w-[460px] text-[16.5px] leading-relaxed text-white/80">{s.line}</p>
                  <dl className="pointer-events-none mt-6 flex gap-10 border-t border-white/15 pt-5">
                    <div>
                      <dt className="text-[11.5px] uppercase tracking-[0.2em] text-white/50">Light</dt>
                      <dd className="mt-1 text-[17px]">{s.light}</dd>
                    </div>
                    <div>
                      <dt className="text-[11.5px] uppercase tracking-[0.2em] text-white/50">Best for</dt>
                      <dd className="mt-1 text-[17px]">{s.best}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/projects?system=${s.slug}`}
                    tabIndex={open ? 0 : -1}
                    className="group mt-7 inline-flex items-center gap-2 text-[15px] text-lime hover:text-white"
                  >
                    See {s.name.toLowerCase()} projects
                    <HiArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </Reveal>

        {/* Phones and tablets: cards */}
        <div className="mt-12 grid gap-4 700:grid-cols-2 1080:hidden">
          {SYSTEMS.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 90}>
              <Link
                href={`/projects?system=${s.slug}`}
                className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[22px] bg-night p-6 text-white 550:aspect-[4/3] 700:aspect-[4/5]"
              >
                <Image
                  src={s.image.src}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 700px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                  style={{ objectPosition: s.image.pos }}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
                <div className="relative">
                  <p className="text-[12.5px] tracking-[0.2em] text-lime">0{i + 1}</p>
                  <h3 className="mt-2 text-[32px] font-light leading-none tracking-[-0.02em]">{s.name}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-white/80">{s.line}</p>
                  <p className="mt-4 flex items-center gap-2 text-[13px] text-white/60">
                    <span className="uppercase tracking-[0.18em]">Light</span>
                    <span className="text-white">{s.light}</span>
                    <HiArrowUpRight className="ml-auto h-5 w-5 text-lime" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
