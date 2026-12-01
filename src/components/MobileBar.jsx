"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiArrowUpRight, HiOutlinePhone } from "react-icons/hi2";
import { useConsult } from "@/context/ConsultContext";
import { phoneDisplay, phoneHref } from "@/data/business";

// On a phone, once the hero has scrolled away: a bar at the foot of the
// screen with a call button and "Book a free consultation", which opens the
// consultation dialog (the user's reference: a phone circle beside a wide
// green button; the words match the site's other buttons since 11-28).
// Every few seconds a band of light sweeps across the button. Hidden while
// the dialog or the menu is open, and while the homepage's own form is on
// screen (it would cover that form's Continue).
export default function MobileBar() {
  const pathname = usePathname();
  const { openConsult, consult, menuOpen } = useConsult();
  const [past, setPast] = useState(false);
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      const onScroll = () => setPast(window.scrollY > 480);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0), {
      rootMargin: "0px 0px -35% 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const form = document.getElementById("consultation");
    setFormInView(false);
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting));
    observer.observe(form);
    return () => observer.disconnect();
  }, [pathname]);

  const shown = past && !formInView && !consult && !menuOpen;

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-[var(--ease-out-soft)] 700:hidden ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[130%] opacity-0"
      }`}
    >
      <div className="flex items-center gap-2 rounded-full border border-charcoal/10 bg-white/90 p-1.5 shadow-[0_18px_40px_-12px_rgb(27_28_25/0.45)] backdrop-blur-xl">
        <a
          href={phoneHref()}
          aria-label={`Call ${phoneDisplay()}`}
          className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-stone text-charcoal transition-colors active:bg-sand"
        >
          <HiOutlinePhone className="h-[22px] w-[22px]" aria-hidden="true" />
        </a>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => openConsult()}
          className="shine relative flex h-[52px] flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-lime text-[16px] font-medium text-charcoal transition-colors active:bg-lime-soft"
        >
          {/* above the band of light, which passes behind the words */}
          <span className="relative z-10 flex items-center gap-2">
            Book a free consultation
            <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}
