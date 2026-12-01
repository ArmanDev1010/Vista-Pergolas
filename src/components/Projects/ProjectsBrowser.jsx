"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HiArrowUpRight, HiOutlineMapPin } from "react-icons/hi2";
import { WRAP } from "@/components/UI/parts";
import { PROJECTS, SETTINGS } from "@/data/projects";
import { SYSTEMS, systemBySlug, structureBySlug } from "@/data/systems";
import ProjectViewer from "./ProjectViewer";

const tagsOf = (p) => [systemBySlug(p.system)?.name || "Pergola", structureBySlug(p.structure)?.name].filter(Boolean);

// Writes the filters and the open project into the address, so a view can
// be shared and the homepage can link straight to one.
function syncUrl({ system, setting, project }) {
  const q = new URLSearchParams();
  if (system) q.set("system", system);
  if (setting) q.set("setting", setting);
  if (project) q.set("project", project);
  const s = q.toString();
  window.history.replaceState(window.history.state, "", s ? `?${s}` : window.location.pathname);
}

export default function ProjectsBrowser() {
  const [system, setSystem] = useState(null);
  const [setting, setSetting] = useState(null);
  const [open, setOpen] = useState(null); // a project's slug
  const [stuck, setStuck] = useState(false); // the filter bar, held under the navbar
  const edge = useRef(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (SYSTEMS.some((s) => s.slug === q.get("system"))) setSystem(q.get("system"));
    if (SETTINGS.some((s) => s.slug === q.get("setting"))) setSetting(q.get("setting"));
    if (PROJECTS.some((p) => p.slug === q.get("project"))) setOpen(q.get("project"));
  }, []);

  // Once the filter bar is held under the floating navbar, its ground
  // reaches up behind the navbar to the top of the window, so the photos
  // don't show around the capsule. Both are solid: as glass, the cards
  // showed through as they scrolled (12-01, the user), and a blur nested in
  // the bar's own never blurred anything. (`edge` marks where the bar
  // starts; the bar's own `top` says where it stops.)
  useEffect(() => {
    let watch;
    const start = () => {
      watch?.disconnect();
      const top = parseFloat(getComputedStyle(edge.current.nextElementSibling).top) || 0;
      watch = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < top + 1), {
        rootMargin: `-${top + 1}px 0px 0px 0px`,
      });
      watch.observe(edge.current);
    };
    start();
    window.addEventListener("resize", start);
    return () => {
      window.removeEventListener("resize", start);
      watch.disconnect();
    };
  }, []);

  const shown = useMemo(
    () => PROJECTS.filter((p) => (!system || p.system === system) && (!setting || p.settings.includes(setting))),
    [system, setting]
  );

  const pick = (s, st) => {
    setSystem(s);
    setSetting(st);
    syncUrl({ system: s, setting: st, project: null });
  };

  const show = useCallback(
    (slug) => {
      setOpen(slug);
      syncUrl({ system, setting, project: slug });
    },
    [system, setting]
  );

  const count = (pred) => PROJECTS.filter(pred).length;
  // The viewer steps through what's shown, or everything if the open one
  // is filtered out.
  const order = shown.some((p) => p.slug === open) ? shown : PROJECTS;

  return (
    <section className="bg-stone pb-24 700:pb-32" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="sr-only">
        All projects
      </h2>

      <div ref={edge} aria-hidden="true" />
      {/* held 8px under the navbar's capsule (Navbar: its foot at 68, 74, 80px) */}
      <div className="sticky top-[76px] z-30 border-b border-sand/80 bg-stone 700:top-[82px] 1080:top-[88px]">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-full h-[100px] bg-stone transition-opacity duration-300 ${stuck ? "opacity-100" : "opacity-0"}`}
        />
        <div className={`${WRAP} flex flex-col gap-3 py-4 1080:flex-row 1080:items-center 1080:justify-between`}>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 550:mx-0 550:flex-wrap 550:px-0" role="group" aria-label="Filter by style">
            <Chip on={!system} onClick={() => pick(null, setting)} n={count((p) => !setting || p.settings.includes(setting))}>
              All styles
            </Chip>
            {SYSTEMS.map((s) => (
              <Chip
                key={s.slug}
                on={system === s.slug}
                onClick={() => pick(system === s.slug ? null : s.slug, setting)}
                n={count((p) => p.system === s.slug && (!setting || p.settings.includes(setting)))}
              >
                {s.name}
              </Chip>
            ))}
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 550:mx-0 550:flex-wrap 550:px-0" role="group" aria-label="Filter by setting">
            {SETTINGS.map((s) => (
              <Chip key={s.slug} subtle on={setting === s.slug} onClick={() => pick(system, setting === s.slug ? null : s.slug)}>
                {s.name}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className={`${WRAP} pt-10 700:pt-14`}>
        <p aria-live="polite" className="pointer-events-none text-[14px] text-muted">
          {shown.length === PROJECTS.length ? `All ${shown.length} projects` : `${shown.length} of ${PROJECTS.length} projects`}
        </p>

        {shown.length === 0 ? (
          <div className="mt-8 rounded-[22px] border border-dashed border-charcoal/20 p-10 text-center">
            <p className="text-[20px] font-light">Nothing matches both of those yet.</p>
            <button type="button" onClick={() => pick(null, null)} className="mt-4 text-[15px] font-medium text-lime-deep underline decoration-2 underline-offset-4">
              Show every project
            </button>
          </div>
        ) : (
          <ul key={`${system}-${setting}`} className="mt-6 grid grid-flow-dense gap-x-5 gap-y-8 700:grid-cols-2 1080:grid-cols-3 700:auto-rows-[400px] 1280:auto-rows-[440px]">
            {shown.map((p, i) => {
              const wide = i % 6 === 0;
              return (
                <li key={p.slug} className={`fade-in ${wide ? "700:col-span-2" : ""}`} style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
                  <button
                    type="button"
                    onClick={() => show(p.slug)}
                    className="group flex h-full w-full flex-col text-left focus-visible:outline-none"
                  >
                    <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-night ring-lime/60 group-focus-visible:ring-4 700:aspect-auto 700:flex-1">
                      <Image
                        src={p.images[0].src}
                        alt={p.images[0].alt}
                        fill
                        sizes={wide ? "(min-width: 1080px) 66vw, 100vw" : "(min-width: 1080px) 33vw, (min-width: 700px) 50vw, 100vw"}
                        className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                      />
                      <span className="absolute left-4 top-4 flex flex-wrap gap-2">
                        {tagsOf(p).map((t) => (
                          <span key={t} className="rounded-full bg-night/55 px-3 py-1 text-[12px] text-white backdrop-blur-md">
                            {t}
                          </span>
                        ))}
                      </span>
                      {p.images.length > 1 && (
                        <span className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-[12px] text-charcoal">
                          {p.images.length} photos
                        </span>
                      )}
                      <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-lime text-charcoal opacity-0 transition-[opacity,transform] duration-500 group-hover:rotate-45 group-hover:opacity-100 group-focus-visible:opacity-100 max-1080:opacity-100">
                        <HiArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-4">
                      <span>
                        <span className="block text-[22px] font-light leading-tight tracking-[-0.01em]">{p.title}</span>
                        <span className="mt-1 block max-w-[560px] text-[15px] leading-relaxed text-muted line-clamp-2">{p.summary}</span>
                      </span>
                      {p.location && (
                        <span className="mt-1 flex shrink-0 items-center gap-1 text-[13px] text-muted">
                          <HiOutlineMapPin className="h-4 w-4" aria-hidden="true" />
                          {p.location.split(",")[0]}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {open && (
        <ProjectViewer
          slug={open}
          order={order}
          onGo={show}
          onClose={() => {
            setOpen(null);
            syncUrl({ system, setting, project: null });
          }}
        />
      )}
    </section>
  );
}

function Chip({ on, onClick, n, subtle, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[14.5px] transition-colors ${
        on
          ? subtle
            ? "border-lime bg-lime text-charcoal"
            : "border-charcoal bg-charcoal text-white"
          : "border-charcoal/15 text-charcoal hover:border-charcoal"
      }`}
    >
      {children}
      {n !== undefined && <span className={`text-[12.5px] tabular-nums ${on ? "text-white/60" : "text-muted"}`}>{n}</span>}
    </button>
  );
}
