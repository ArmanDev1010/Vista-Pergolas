"use client";

import { useEffect, useRef, useState } from "react";
import { HiXMark } from "react-icons/hi2";
import ConsultStage from "@/components/Consult/ConsultStage";
import ConsultSteps from "@/components/Consult/ConsultSteps";
import { useConsultFlow } from "@/components/Consult/useConsultFlow";
import { useConsult } from "@/context/ConsultContext";

const EXIT_MS = 260;
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';
const RING = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/45";

// The free consultation request in a dialog: the pergola the answers build
// (Consult/ConsultStage) beside the seven steps (Consult/ConsultSteps; the
// homepage's section has the same, on the page). Opened by every "free
// consultation" button (Consult/ConsultButton, through ConsultContext);
// mounted once, in the root layout. The answers stay if it's closed half
// way; closed at the seventh step (the request already in), it opens there
// again; after the thank-you the next one starts over. Not connected yet:
// /api/consultation checks it and logs it.
export default function ConsultDialog() {
  const { consult, closeConsult } = useConsult();
  const flow = useConsultFlow({ idPrefix: "cd" });
  const [mounted, setMounted] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const panelRef = useRef(null);
  const bodyRef = useRef(null);

  // open and close, with a moment for the closing fade
  useEffect(() => {
    if (consult) {
      setMounted(true);
      setLeaving(false);
      flow.preset(consult);
      return;
    }
    if (!mounted) return;
    setLeaving(true);
    const id = setTimeout(() => {
      setMounted(false);
      setLeaving(false);
      // after a sent request the next one starts over
      if (flow.sent) flow.reset();
    }, EXIT_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [consult]);

  // focus goes in, stays in (Tab), and goes back where it was; Escape closes
  const closeRef = useRef(closeConsult);
  useEffect(() => {
    closeRef.current = closeConsult;
  });
  useEffect(() => {
    if (!mounted) return;
    const panel = panelRef.current;
    const previous = document.activeElement;
    panel?.focus({ preventScroll: true });
    const onKey = (event) => {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab" || !panel) return;
      const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [mounted]);

  // A finger moves only what can scroll inside the dialog, never the page
  // behind it (LeTara's fix for iPhones with the keyboard up).
  useEffect(() => {
    if (!mounted) return;
    let lastY = 0;
    const scrolls = (node, dy) => {
      for (; node && node !== document.body; node = node.parentElement) {
        if (node.scrollHeight <= node.clientHeight + 1) continue;
        const { overflowY } = getComputedStyle(node);
        if (overflowY !== "auto" && overflowY !== "scroll") continue;
        if (dy > 0 ? node.scrollTop > 0 : node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
        if (node === bodyRef.current) return false;
      }
      return false;
    };
    const onStart = (event) => {
      lastY = event.touches[0].clientY;
    };
    const onMove = (event) => {
      if (event.touches.length > 1) return;
      const y = event.touches[0].clientY;
      const inside = panelRef.current?.contains(event.target);
      // the model turns with a sideways drag: leave those alone
      if (inside && event.target.closest("canvas")) return;
      if (!inside || !scrolls(event.target, y - lastY)) event.preventDefault();
      lastY = y;
    };
    document.addEventListener("touchstart", onStart, { passive: true });
    document.addEventListener("touchmove", onMove, { passive: false });
    return () => {
      document.removeEventListener("touchstart", onStart);
      document.removeEventListener("touchmove", onMove);
    };
  }, [mounted]);

  // each new step starts at its top, and so does the thank-you
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [flow.step, flow.sent]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[200]" data-state={leaving ? "closing" : "open"}>
      {/* the dimmed page reaches a screen past the top and the bottom (an
          iPhone's see-through keyboard showed the page undimmed: LeTara) */}
      <div aria-hidden="true" onClick={closeConsult} className="dialog-backdrop fixed inset-x-0 -bottom-[100vh] -top-[100vh] bg-night/70 backdrop-blur-sm" />
      <div className="pointer-events-none relative flex h-full items-center justify-center p-2 550:p-4 900:p-6">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-label"
          tabIndex={-1}
          className="dialog-panel pointer-events-auto relative flex h-full max-h-[780px] w-full max-w-[1140px] flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_40px_120px_-30px_rgb(0_0_0/0.6)] outline-none 900:flex-row 900:rounded-[30px]"
        >
          <ConsultStage flow={flow} closeRoom className="h-[clamp(190px,32dvh,290px)] shrink-0 900:h-auto 900:w-[45%]" />
          <ConsultSteps flow={flow} variant="dialog" bodyRef={bodyRef} labelId="consult-label" onDone={closeConsult} />
          <button
            type="button"
            onClick={closeConsult}
            aria-label="Close"
            className={`absolute right-3 top-3 z-20 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-charcoal/15 bg-white/80 text-charcoal backdrop-blur transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white 550:right-4 550:top-4 900:right-6 900:top-6 ${RING}`}
          >
            <HiXMark className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
