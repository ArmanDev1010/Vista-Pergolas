"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";
import { HiOutlinePhone } from "react-icons/hi2";
import Logo from "@/components/UI/Logo";
import { PillLink, WRAP } from "@/components/UI/parts";
import { BUSINESS, phoneDisplay, phoneHref, emailHref } from "@/data/business";

export const NAV_LINKS = [
  { label: "Systems", href: "/#systems" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "Questions", href: "/#faq" },
];

const SOCIAL = [
  { label: "Instagram", href: BUSINESS.social.instagram, Icon: FaInstagram },
  { label: "Facebook", href: BUSINESS.social.facebook, Icon: FaFacebookF },
  { label: "TikTok", href: BUSINESS.social.tiktok, Icon: FaTiktok },
];

// A bar across the top: clear with white words over the dark heroes, then
// warm stone glass once the page moves. Under 1080px the links fold into a
// full-screen menu.
export default function Navbar() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A new page closes the menu.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const light = solid && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`absolute inset-0 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          light ? "border-b border-sand/80 bg-stone/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        }`}
      />
      <nav
        aria-label="Main"
        className={`${WRAP} relative flex h-16 items-center justify-between gap-6 700:h-[76px] ${
          light ? "text-ink" : "text-white"
        } transition-colors duration-500`}
      >
        <Link href="/" aria-label={`${BUSINESS.name}, home`} className="relative z-10 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50">
          <Logo className="h-[34px] w-auto 700:h-[40px]" />
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 1080:flex">
          {NAV_LINKS.map((l) => {
            const active = l.href === pathname;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-[15px] transition-colors hover:text-lime-deep focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/40 ${
                    light ? "hover:text-lime-deep" : "hover:text-lime"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-lime transition-transform duration-500 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="relative z-10 flex items-center gap-2 700:gap-4">
          <a
            href={phoneHref()}
            className="hidden items-center gap-2 rounded-full px-2 py-2 text-[15px] tabular-nums transition-colors hover:text-lime 1280:flex"
          >
            <HiOutlinePhone className="h-[18px] w-[18px]" aria-hidden="true" />
            {phoneDisplay()}
          </a>
          <PillLink href="/#consultation" size="sm" className="max-550:hidden">
            Free consultation
          </PillLink>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close the menu" : "Open the menu"}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors 1080:hidden ${
              light ? "border-charcoal/20 hover:bg-charcoal/5" : "border-white/30 hover:bg-white/10"
            }`}
          >
            <span aria-hidden="true" className="relative block h-[14px] w-[18px]">
              <span className={`absolute left-0 top-0 h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[6px] h-[2px] w-full rounded-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 top-[12px] h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="menu"
        inert={!open}
        className={`fixed inset-0 -z-10 overflow-y-auto bg-night text-white transition-opacity duration-500 1080:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="louver-light absolute -inset-y-0 -left-[10%] -right-[20%]" />
        </div>
        <div className={`${WRAP} relative flex min-h-full flex-col pb-10 pt-28`}>
          <ul className="flex flex-col">
            {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((l, i) => (
              <li key={l.href} className="border-b border-white/10">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-baseline justify-between py-4 text-[38px] font-light tracking-[-0.02em] transition-[color,opacity,transform] duration-700 hover:text-lime 400:text-[44px] ${
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                >
                  {l.label}
                  <span className="text-[13px] tracking-[0.2em] text-white/40">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-12">
            <p className="text-[13px] uppercase tracking-[0.22em] text-white/50">Talk to us</p>
            <a href={phoneHref()} className="mt-3 block text-[30px] font-light tabular-nums hover:text-lime">
              {phoneDisplay()}
            </a>
            <a href={emailHref()} className="mt-1 block text-[17px] text-white/75 hover:text-lime">
              {BUSINESS.email}
            </a>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${BUSINESS.name} on ${label}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-lime hover:text-lime"
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              ))}
            </div>
            <PillLink href="/#consultation" onClick={() => setOpen(false)} className="mt-8 w-full justify-between">
              Book a free consultation
            </PillLink>
          </div>
        </div>
      </div>
    </header>
  );
}
