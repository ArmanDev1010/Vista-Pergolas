"use client";

import PergolaModel from "@/components/Consult/PergolaModel";
import { Slats } from "@/components/UI/parts";
import { describe, modelLabel } from "@/components/Consult/useConsultFlow";

const RING = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/45";

// The pergola as the answers build it (Consult/PergolaModel), on warm stone,
// with the picks so far as chips along its foot (tap one to go back to it).
// `closeRoom` leaves the top right corner to the dialog's close button.
export default function ConsultStage({ flow, closeRoom = false, className = "" }) {
  const shown = flow.sent ? flow.sent.answers : flow.answers;
  const words = describe(shown);
  const chips = [
    { step: 0, text: words.system },
    { step: 1, text: words.structure },
    { step: 2, text: words.size },
  ].filter((c) => c.text);

  return (
    <div className={`relative overflow-hidden bg-[radial-gradient(120%_90%_at_50%_35%,#fbf9f4_0%,#efeadf_55%,#e4ddcf_100%)] ${className}`}>
      <PergolaModel system={shown.system} structure={shown.structure} size={shown.size} label={modelLabel(shown)} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 550:p-5 900:p-7">
        <p className="flex items-center gap-2.5 text-[11.5px] font-medium uppercase tracking-[0.22em] text-charcoal/70">
          <Slats className="text-lime-deep" />
          {flow.locked ? "Your pergola" : "Your pergola, as you build it"}
        </p>
        <p className={`hidden text-[11.5px] uppercase tracking-[0.2em] text-charcoal/45 550:block ${closeRoom ? "mr-12 900:mr-0" : ""}`}>Drag to turn</p>
      </div>
      {chips.length > 0 && (
        <ul className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1.5 p-4 550:p-5 900:p-7">
          {chips.map((chip) => (
            <li key={chip.step}>
              <button
                type="button"
                onClick={() => flow.jump(chip.step)}
                disabled={flow.locked}
                className={`fade-in rounded-full bg-white/85 px-3 py-1.5 text-[12.5px] font-medium text-charcoal shadow-[0_6px_18px_-10px_rgb(27_28_25/0.5)] backdrop-blur transition-colors enabled:cursor-pointer enabled:hover:bg-lime ${RING}`}
              >
                {chip.text}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
