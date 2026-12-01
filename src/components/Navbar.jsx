"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaFacebookF } from "react-icons/fa6";
import { HiArrowRight, HiArrowUpRight, HiChevronDown, HiOutlinePhone } from "react-icons/hi2";
import Logo from "@/components/UI/Logo";
import AreaLink from "@/components/UI/AreaLink";
import { Slats, WRAP } from "@/components/UI/parts";
import ConsultButton from "@/components/Consult/ConsultButton";
import { useConsult } from "@/context/ConsultContext";
import { AREAS_SUMMARY, SERVICE_AREAS } from "@/data/areas";
import { BUSINESS, phoneDisplay, phoneHref, emailHref } from "@/data/business";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Patio Covers", href: "/#patio-covers" },
  { label: "Projects", href: "/projects" },
];

const SOCIAL = [
  { label: "Instagram", href: BUSINESS.social.instagram, Icon: FaInstagram },
  { label: "Facebook", href: BUSINESS.social.facebook, Icon: FaFacebookF },
];

// The navbar: a capsule of dark glass floating just below the top of the
// page, the same over the photo and over the light sections. Round 6, the
// user: back from round 4's full-width bar, a little higher than it first
// floated (12px from the top on a wide screen, 20 before) and a little
// shorter, the logo kept big. Its bottom edge: 68px on a phone, 74 from
// 700, 80 from 1080 (the projects' filter bar sticks just under it). A pill
// of light glides under the link the pointer is on (no mark for the page
// you're on, the user's call). Service Areas opens a panel of the places
// (data/areas.js). Under 1080px the links fold into the phone menu.
export default function Navbar() {
  const pathname = usePathname();
  const { menuOpen: open, setMenuOpen: setOpen } = useConsult();
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState(null); // { x, w } under the hovered link
  const [areas, setAreas] = useState(false); // the Service Areas panel
  const [areasList, setAreasList] = useState(false); // the same, in the phone menu
  const linksRef = useRef(null);
  const areasRef = useRef(null);
  const hoverAt = useRef(0);
  const closeTimer = useRef(0);

  // off the top of the page the glass firms up
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // A new page closes the menu and the panel; Escape closes them too.
  useEffect(() => {
    setOpen(false);
    setAreas(false);
  }, [pathname, setOpen]);
  useEffect(() => {
    if (!open) setAreasList(false);
  }, [open]);
  useEffect(() => {
    if (!open && !areas) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      if (areas) {
        setAreas(false);
        areasRef.current?.querySelector("button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, areas, setOpen]);
  // a click anywhere else closes the panel
  useEffect(() => {
    if (!areas) return;
    const onDown = (e) => !areasRef.current?.contains(e.target) && setAreas(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [areas]);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const glide = (event) => {
    const box = linksRef.current.getBoundingClientRect();
    const r = event.currentTarget.getBoundingClientRect();
    setPill({ x: r.left - box.left, w: r.width });
  };
  const hoverAreas = () => {
    clearTimeout(closeTimer.current);
    if (!areas) hoverAt.current = Date.now();
    setAreas(true);
  };
  const leaveAreas = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setAreas(false), 180);
  };
  // (a click just after the pointer opened it keeps it open)
  const clickAreas = () => setAreas((a) => (a && Date.now() - hoverAt.current < 500 ? true : !a));
  const closeAll = () => {
    setAreas(false);
    setOpen(false);
  };

  const link =
    "relative flex items-center gap-1.5 rounded-full px-[18px] py-2.5 text-[15px] text-white/85 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/40";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-2 550:px-5 700:pt-2.5 1080:px-8 1080:pt-3">
      <nav aria-label="Main" className="pointer-events-auto relative mx-auto max-w-[1296px]">
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full border backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-500 ${
            scrolled || open ? "border-white/10 bg-night/80 shadow-[0_18px_40px_-22px_rgb(0_0_0/0.65)]" : "border-white/15 bg-night/35"
          }`}
        />

        <div className="relative flex h-[60px] items-center justify-between gap-4 pl-5 pr-2 text-white 700:h-16 700:pl-7 1080:h-[68px] 1080:pr-2.5">
          <Link
            href="/"
            aria-label={`${BUSINESS.name}, home`}
            className="relative z-10 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50"
          >
            <Logo className="h-[38px] w-auto 700:h-[44px] 1080:h-[46px]" />
          </Link>

          <div
            ref={linksRef}
            onMouseLeave={() => setPill((p) => p && { ...p, gone: true })}
            className="absolute left-1/2 hidden -translate-x-1/2 1080:block"
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1/2 -mt-5 h-10 rounded-full bg-white/[0.12] ring-1 ring-white/15 transition-[transform,width,opacity] duration-500 ease-[var(--ease-out-soft)] ${
                pill && !pill.gone ? "opacity-100" : "opacity-0"
              }`}
              style={{ width: pill?.w ?? 0, transform: `translateX(${pill?.x ?? 0}px)` }}
            />
            <ul className="relative flex items-center">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onMouseEnter={glide} onFocus={glide} aria-current={l.href === pathname ? "page" : undefined} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li ref={areasRef} className="relative" onMouseEnter={hoverAreas} onMouseLeave={leaveAreas}>
                <button
                  type="button"
                  onMouseEnter={glide}
                  onFocus={glide}
                  onClick={clickAreas}
                  aria-expanded={areas}
                  aria-controls="areas-panel"
                  className={`${link} cursor-pointer`}
                >
                  Service Areas
                  <HiChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${areas ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                <AreasPanel open={areas} onClose={() => setAreas(false)} />
              </li>
            </ul>
          </div>

          <div className="relative z-10 flex items-center gap-2 700:gap-3">
            <a
              href={phoneHref()}
              className="group hidden items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-3 text-[15px] tabular-nums text-white/90 transition-colors hover:text-white 1280:flex"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-charcoal">
                <HiOutlinePhone className="h-[17px] w-[17px]" aria-hidden="true" />
              </span>
              {phoneDisplay()}
            </a>
            <ConsultButton size="sm" shine={false} className="max-550:hidden">
              Free consultation
            </ConsultButton>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close the menu" : "Open the menu"}
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/25 transition-colors hover:bg-white/10 700:h-12 700:w-12 1080:hidden"
            >
              <span aria-hidden="true" className="relative block h-[14px] w-[18px]">
                <span className={`absolute left-0 top-0 h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[6px] h-[2px] w-full rounded-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 top-[12px] h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </nav>

      <PhoneMenu open={open} onNavigate={closeAll} areasList={areasList} setAreasList={setAreasList} />
    </header>
  );
}

// ── Service Areas, on a wide screen: a white panel under the link ─────────
function AreasPanel({ open, onClose }) {
  return (
    <div
      id="areas-panel"
      inert={!open}
      className={`absolute left-1/2 top-full w-[500px] -translate-x-1/2 pt-[22px] transition-[opacity,translate,visibility] duration-300 ease-[var(--ease-out-soft)] ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
      }`}
    >
      <div className="rounded-[24px] border border-charcoal/10 bg-white p-3 text-ink shadow-[0_30px_70px_-30px_rgb(27_28_25/0.55)]">
        <p className="pointer-events-none flex items-center gap-3 px-3 pb-3 pt-2 text-[11.5px] font-medium uppercase tracking-[0.22em] text-lime-deep">
          <Slats />
          Serving {AREAS_SUMMARY}
        </p>
        <ul className="grid grid-cols-2 gap-0.5">
          {SERVICE_AREAS.map((a) => (
            <li key={a.slug}>
              <AreaLink
                area={a}
                onClick={onClose}
                className="group flex items-center gap-3 rounded-[14px] px-3 py-2 transition-colors hover:bg-mist focus-visible:bg-mist focus-visible:outline-none"
              >
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full border-[1.5px] border-lime-deep transition-colors group-hover:bg-lime-deep" />
                <span>
                  <span className="block text-[15px] leading-tight text-charcoal">{a.name}</span>
                  <span className="block text-[12px] text-muted">{a.county}</span>
                </span>
              </AreaLink>
            </li>
          ))}
        </ul>
        <Link
          href="/#service-areas"
          onClick={onClose}
          className="group mt-2 flex items-center justify-between rounded-[16px] bg-stone px-4 py-3 text-[14px] text-charcoal transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50"
        >
          See all service areas
          <HiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

// ── The phone menu ─────────────────────────────────────────────────────────
// (round 4: the links as slats that turn into place one after another, like
// louvers opening, globals.css .menu-slat; Service Areas opens its places
// in place.) Round 6, the user: the white rows were lost on the white
// ground, so the ground is night, the drifting louver light of the dark
// sections on it and Vista's V faint, and the rows stay white. At the foot,
// the ways to reach us on glass, and the consultation button across the
// whole width, its words in the middle.
function PhoneMenu({ open, onNavigate, areasList, setAreasList }) {
  const row =
    "flex h-[58px] w-full items-center gap-4 rounded-[18px] bg-white px-5 text-left text-[20px] font-light tracking-[-0.01em] text-ink transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50";
  const number = "w-6 shrink-0 text-[12px] tabular-nums tracking-[0.12em] text-muted";
  return (
    <div
      id="menu"
      inert={!open}
      data-open={open}
      className={`menu fixed inset-0 -z-10 overflow-y-auto overscroll-contain bg-night text-white transition-[opacity,visibility] duration-500 1080:hidden ${
        open ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="louver-light absolute inset-y-0 -left-[10%] -right-[20%]" />
        <Logo mark className="absolute -bottom-10 -right-16 h-[420px] w-auto text-white opacity-[0.04]" />
      </div>
      <div className={`${WRAP} relative flex min-h-full flex-col pb-[max(20px,env(safe-area-inset-bottom))] pt-[84px] 700:pt-[94px]`}>
        <ul className="flex flex-col gap-2">
          {NAV_LINKS.map((l, i) => (
            <li key={l.href} className="menu-slat" style={{ "--i": i }}>
              <Link href={l.href} onClick={onNavigate} className={`group ${row} hover:bg-mist`}>
                <span className={number}>0{i + 1}</span>
                <span className="flex-1">{l.label}</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-stone text-charcoal transition-colors group-hover:bg-lime">
                  <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
          <li className="menu-slat" style={{ "--i": NAV_LINKS.length }}>
            <div className="rounded-[18px] bg-white">
              <button
                type="button"
                onClick={() => setAreasList(!areasList)}
                aria-expanded={areasList}
                aria-controls="menu-areas"
                className={`${row} cursor-pointer`}
              >
                <span className={number}>0{NAV_LINKS.length + 1}</span>
                <span className="flex-1">Service Areas</span>
                <span className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${areasList ? "bg-lime" : "bg-stone"} text-charcoal`}>
                  <HiChevronDown className={`h-4 w-4 transition-transform duration-300 ${areasList ? "rotate-180" : ""}`} aria-hidden="true" />
                </span>
              </button>
              <div
                id="menu-areas"
                inert={!areasList}
                className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)] ${areasList ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <ul className="flex flex-wrap gap-2 px-4 pb-4 pt-1">
                    {SERVICE_AREAS.map((a) => (
                      <li key={a.slug}>
                        <AreaLink
                          area={a}
                          onClick={onNavigate}
                          className="flex items-center gap-2 rounded-full border border-charcoal/15 px-3.5 py-2 text-[14.5px] text-charcoal transition-colors hover:border-lime-deep hover:bg-mist"
                        >
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime-deep" />
                          {a.name}
                        </AreaLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        </ul>

        <div className="mt-auto flex flex-col gap-3 pt-8">
          <div className="menu-slat rounded-[24px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm" style={{ "--i": NAV_LINKS.length + 1 }}>
            <p className="pointer-events-none flex items-center gap-3 text-[11.5px] font-medium uppercase tracking-[0.22em] text-lime">
              <Slats />
              Talk to us
            </p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <a href={phoneHref()} className="block text-[24px] font-light tabular-nums leading-tight hover:text-lime">
                  {phoneDisplay()}
                </a>
                <a href={emailHref()} className="mt-1 block truncate text-[15px] text-white/70 hover:text-lime">
                  {BUSINESS.email}
                </a>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {SOCIAL.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${BUSINESS.name} on ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="menu-slat" style={{ "--i": NAV_LINKS.length + 2 }}>
            <ConsultButton shine={false} size="lg" center className="w-full">
              Book a free consultation
            </ConsultButton>
          </div>
        </div>
      </div>
    </div>
  );
}
