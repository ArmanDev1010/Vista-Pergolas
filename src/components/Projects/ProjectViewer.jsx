"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HiArrowLeft, HiArrowRight, HiCheck, HiOutlineMapPin, HiXMark } from "react-icons/hi2";
import { FaInstagram } from "react-icons/fa6";
import { PillButton } from "@/components/UI/parts";
import { useConsult } from "@/context/ConsultContext";
import { SETTINGS } from "@/data/projects";
import { systemBySlug, structureBySlug } from "@/data/systems";

// One project, full screen: its photos (with thumbnails when there are
// several), what it is, and a way to start one like it. Escape closes it;
// the arrow keys step to the previous and next project. The page behind is
// inert while it's open.
export default function ProjectViewer({ slug, order, onGo, onClose }) {
  const index = Math.max(0, order.findIndex((p) => p.slug === slug));
  const p = order[index];
  const [img, setImg] = useState(0);
  const closeRef = useRef(null);
  const returnTo = useRef(null);
  const [mounted, setMounted] = useState(false);
  const { openConsult } = useConsult();

  const go = (d) => onGo(order[(index + d + order.length) % order.length].slug);

  useEffect(() => setImg(0), [slug]);

  useEffect(() => {
    setMounted(true);
    returnTo.current = document.activeElement;
    const page = [...document.querySelectorAll("body > header, body > main, body > footer")];
    page.forEach((el) => (el.inert = true));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      page.forEach((el) => (el.inert = false));
      document.body.style.overflow = prev;
      returnTo.current?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (mounted) closeRef.current?.focus({ preventScroll: true });
  }, [mounted]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!mounted || !p) return null;

  const system = systemBySlug(p.system);
  const structure = structureBySlug(p.structure);
  const photo = p.images[img] || p.images[0];
  const settings = SETTINGS.filter((s) => p.settings.includes(s.slug)).map((s) => s.name);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      className="fade-in fixed inset-0 z-[70] bg-night/80 backdrop-blur-md 1080:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        key={p.slug}
        className="viewer-in mx-auto flex h-full max-w-[1440px] flex-col overflow-y-auto bg-stone 1080:grid 1080:grid-cols-[1.65fr_1fr] 1080:overflow-hidden 1080:rounded-[28px]"
      >
        {/* The photos */}
        <div className="relative flex shrink-0 flex-col bg-night">
          <div className="relative aspect-[4/3] w-full 1080:aspect-auto 1080:flex-1">
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              sizes="(min-width: 1080px) 62vw, 100vw"
              className="fade-in object-contain"
            />
            {p.images.length > 1 && (
              <div className="absolute inset-x-4 bottom-4 flex justify-between">
                {[
                  [-1, HiArrowLeft, "Previous photo"],
                  [1, HiArrowRight, "Next photo"],
                ].map(([d, Icon, label]) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setImg((i) => (i + d + p.images.length) % p.images.length)}
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/85 text-charcoal backdrop-blur hover:bg-white"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>
          {p.images.length > 1 && (
            <div className="flex gap-2 p-3">
              {p.images.map((im, i) => (
                <button
                  key={im.src}
                  type="button"
                  onClick={() => setImg(i)}
                  aria-label={`Photo ${i + 1} of ${p.images.length}`}
                  aria-current={i === img ? "true" : undefined}
                  className={`relative h-16 w-24 overflow-hidden rounded-[10px] ring-2 transition ${i === img ? "ring-lime" : "opacity-60 ring-transparent hover:opacity-100"}`}
                >
                  <Image src={im.src} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* What it is */}
        <div className="flex flex-col p-6 550:p-9 1080:overflow-y-auto 1080:p-10">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[13px] tabular-nums tracking-[0.18em] text-muted">
              {String(index + 1).padStart(2, "0")} / {String(order.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/15 hover:border-charcoal hover:bg-charcoal hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50"
            >
              <HiXMark className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-6 flex flex-wrap gap-2">
            {[system?.name || "Pergola", structure?.name].filter(Boolean).map((t) => (
              <span key={t} className="rounded-full bg-mist px-3 py-1 text-[12.5px] text-charcoal">
                {t}
              </span>
            ))}
          </p>
          <h2 id="viewer-title" className="mt-4 text-[clamp(32px,3.4vw,46px)] font-light leading-[1.02] tracking-[-0.025em]">
            {p.title}
          </h2>
          {p.location && (
            <p className="mt-3 flex items-center gap-1.5 text-[15px] text-muted">
              <HiOutlineMapPin className="h-4 w-4" aria-hidden="true" />
              {p.location}
            </p>
          )}
          <p className="mt-5 text-[16.5px] leading-relaxed text-charcoal/80">{p.description}</p>

          <ul className="mt-6 flex flex-col gap-2.5">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-[15.5px]">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-charcoal">
                  <HiCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-charcoal/10 pt-6 text-[14.5px]">
            <div>
              <dt className="text-[11.5px] uppercase tracking-[0.2em] text-muted">Style</dt>
              <dd className="mt-1">{system?.long || "Pergola"}</dd>
            </div>
            {structure && (
              <div>
                <dt className="text-[11.5px] uppercase tracking-[0.2em] text-muted">Structure</dt>
                <dd className="mt-1">{structure.name}</dd>
              </div>
            )}
            {settings.length > 0 && (
              <div className="col-span-2">
                <dt className="text-[11.5px] uppercase tracking-[0.2em] text-muted">Setting</dt>
                <dd className="mt-1">{settings.join(" · ")}</dd>
              </div>
            )}
          </dl>

          {p.source && (
            <a
              href={p.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 self-start text-[14.5px] font-medium text-lime-deep underline decoration-2 underline-offset-4 hover:text-charcoal"
            >
              <FaInstagram className="h-4 w-4" aria-hidden="true" />
              {p.source.label}
            </a>
          )}

          <div className="mt-8 1080:mt-auto 1080:pt-8">
            {/* closes the viewer and opens the consultation with this build picked */}
            <PillButton
              aria-haspopup="dialog"
              onClick={() => {
                onClose();
                openConsult({ system: p.system || "not-sure", structure: p.structure || undefined });
              }}
              className="w-full justify-between"
            >
              Plan one like this
            </PillButton>
            <div className="mt-4 flex justify-between gap-3">
              <button type="button" onClick={() => go(-1)} className="flex items-center gap-2 py-2 text-[14.5px] text-muted hover:text-charcoal">
                <HiArrowLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button type="button" onClick={() => go(1)} className="flex items-center gap-2 py-2 text-[14.5px] text-muted hover:text-charcoal">
                Next
                <HiArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
