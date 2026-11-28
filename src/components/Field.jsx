"use client";

import Image from "next/image";
import { useRef } from "react";
import { FaInstagram } from "react-icons/fa6";
import { HiArrowLeft, HiArrowRight, HiPlay } from "react-icons/hi2";
import { Heading, Label, WRAP } from "@/components/UI/parts";
import { BUSINESS } from "@/data/business";
import { REELS } from "@/data/content";

// "From the field": Vista's latest reels on Instagram, phone-shaped, in a
// row that scrolls sideways; each opens its reel.
export default function Field({ tone = "light" }) {
  const row = useRef(null);
  const dark = tone === "dark";
  const scroll = (dir) => {
    const el = row.current;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 760), behavior: "smooth" });
  };

  return (
    <section className={`overflow-hidden py-24 700:py-32 ${dark ? "bg-night text-white" : "bg-white"}`}>
      <div className={WRAP}>
        <div className="flex flex-col gap-8 700:flex-row 700:items-end 700:justify-between">
          <div>
            <Label tone={tone}>From the field</Label>
            <Heading className="mt-5 max-w-[700px]" em="Instagram.">
              Follow the builds on
            </Heading>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={BUSINESS.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-12 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors ${
                dark ? "bg-white/10 hover:bg-white/20" : "bg-mist text-charcoal hover:bg-lime"
              }`}
            >
              <FaInstagram className="h-[18px] w-[18px]" aria-hidden="true" />
              {BUSINESS.instagramHandle}
            </a>
            {[
              [-1, HiArrowLeft, "Earlier reels"],
              [1, HiArrowRight, "More reels"],
            ].map(([dir, Icon, label]) => (
              <button
                key={dir}
                type="button"
                onClick={() => scroll(dir)}
                aria-label={label}
                className={`hidden h-12 w-12 place-items-center rounded-full border transition-colors 700:grid ${
                  dark ? "border-white/20 hover:bg-white/10" : "border-charcoal/15 hover:border-charcoal hover:bg-charcoal hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul
        ref={row}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 550:scroll-px-8 550:px-8 1080:scroll-px-[max(48px,calc((100vw_-_1320px)/2_+_48px))] 1080:px-[max(48px,calc((100vw_-_1320px)/2_+_48px))] 700:mt-14"
      >
        {REELS.map((r) => (
          <li key={r.code} className="shrink-0 snap-start">
            <a
              href={`https://www.instagram.com/vistapergolas/reel/${r.code}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[9/16] w-[200px] overflow-hidden rounded-[22px] bg-night 550:w-[230px] 1280:w-[248px]"
            >
              <Image
                src={`/images/field/${r.code}.jpg`}
                alt={r.alt}
                fill
                sizes="250px"
                className="object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-night/25" />
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                <HiPlay className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="absolute bottom-4 left-4 flex items-center gap-2 text-[13px] text-white">
                <FaInstagram className="h-4 w-4" aria-hidden="true" />
                {r.date}
              </span>
              <span className="sr-only">Watch on Instagram</span>
            </a>
          </li>
        ))}
        <li className="shrink-0 snap-start">
          <a
            href={BUSINESS.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex aspect-[9/16] w-[200px] flex-col justify-between rounded-[22px] bg-lime p-6 text-charcoal 550:w-[230px] 1280:w-[248px]"
          >
            <FaInstagram className="h-8 w-8" aria-hidden="true" />
            <span className="text-[28px] font-light leading-tight tracking-[-0.015em]">
              More on <em className="font-serif italic">Instagram</em>
              <span className="mt-2 block text-[15px] font-normal">{BUSINESS.instagramHandle}</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}
