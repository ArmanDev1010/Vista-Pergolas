"use client";

import { useMemo, useRef, useState } from "react";
import { HiCheck, HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { dayKey, dayTitle, laDayKey, monthTitle, parseDayKey, sampleSlots, visitTime } from "@/lib/visitTimes";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const monthIndex = (year, month) => year * 12 + month - 1;
const fromMonthIndex = (index) => [Math.floor(index / 12), (index % 12) + 1];
const monthOf = (key) => {
  const [year, month] = parseDayKey(key);
  return monthIndex(year, month);
};
const RING = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/45";

function MonthButton({ label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`grid h-9 w-9 place-items-center rounded-full border border-charcoal/15 text-charcoal transition-colors enabled:cursor-pointer enabled:hover:border-charcoal enabled:hover:bg-charcoal enabled:hover:text-white disabled:opacity-30 ${RING}`}
    >
      {children}
    </button>
  );
}

// The free consultation's time, LeTara's calendar in Vista's dress: a month
// (weeks from Sunday, open days outlined, the picked one green, a dot on
// today) beside the day's open times, stacked when the column is narrow.
// Times are Los Angeles time wherever the visitor is. A time moves straight
// on; "call me instead" skips it. Not connected to a real calendar yet: the
// openings are samples (lib/visitTimes).
export default function VisitCalendar({ value, onPick, onCall }) {
  const days = useMemo(() => sampleSlots(), []);
  const [chosenDay, setChosenDay] = useState(null);
  const [shownMonth, setShownMonth] = useState(null);
  const timesRef = useRef(null);

  const openDays = Object.keys(days).sort();
  const pickedDay = value && value !== "later" ? value.slice(0, 10) : null;
  const day = [chosenDay, pickedDay, openDays[0]].find((key) => key && days[key]);
  const today = laDayKey();
  const first = Math.min(monthOf(today), monthOf(openDays[0]));
  const last = monthOf(openDays.at(-1));
  const shown = Math.min(last, Math.max(first, shownMonth ?? monthOf(day)));
  const [year, month] = fromMonthIndex(shown);
  const lead = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();

  const pickDay = (key) => {
    setChosenDay(key);
    requestAnimationFrame(() => timesRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };
  const goToMonth = (index) => {
    setShownMonth(index);
    const [y, m] = fromMonthIndex(index);
    const firstOpen = openDays.find((key) => monthOf(key) === monthIndex(y, m));
    if (firstOpen) setChosenDay(firstOpen);
  };

  return (
    <div className="@container">
      <div className="grid gap-6 @min-[480px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] @min-[480px]:gap-0">
        <div className="@min-[480px]:pr-6">
          <div className="flex items-center justify-between gap-3">
            <p aria-live="polite" className="pointer-events-none text-[19px] font-normal tracking-[-0.01em]">
              {monthTitle(year, month)}
            </p>
            <div className="flex gap-1.5">
              <MonthButton label="Previous month" disabled={shown <= first} onClick={() => goToMonth(shown - 1)}>
                <HiChevronLeft className="h-4 w-4" />
              </MonthButton>
              <MonthButton label="Next month" disabled={shown >= last} onClick={() => goToMonth(shown + 1)}>
                <HiChevronRight className="h-4 w-4" />
              </MonthButton>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-7 gap-1">
            {WEEKDAYS.map((letter, i) => (
              <span key={i} aria-hidden="true" className="pointer-events-none pb-1 text-center text-[11.5px] font-medium uppercase tracking-[0.12em] text-muted">
                {letter}
              </span>
            ))}
            {Array.from({ length: lead }, (_, i) => (
              <span key={`lead-${i}`} aria-hidden="true" />
            ))}
            {Array.from({ length: count }, (_, i) => {
              const key = dayKey(year, month, i + 1);
              const open = days[key]?.length ?? 0;
              const picked = key === day;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={!open}
                  onClick={() => pickDay(key)}
                  aria-pressed={open ? picked : undefined}
                  aria-label={`${dayTitle(key)}${open ? `, ${open} open ${open === 1 ? "time" : "times"}` : ", no open times"}`}
                  className={`relative h-10 rounded-full text-[14px] tabular-nums transition-colors short:h-8 ${RING} ${
                    picked
                      ? "bg-charcoal font-medium text-white"
                      : open
                        ? "cursor-pointer bg-mist/70 font-medium text-charcoal hover:bg-lime"
                        : "cursor-default text-charcoal/25"
                  }`}
                >
                  {i + 1}
                  {key === today && <span aria-hidden="true" className="absolute bottom-1 left-1/2 -ml-[2px] h-1 w-1 rounded-full bg-current" />}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={timesRef} className="flex scroll-mb-6 flex-col border-charcoal/10 @min-[480px]:border-l @min-[480px]:pl-6">
          <div className="pointer-events-none">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-lime-deep">Open times</p>
            <p className="mt-1.5 text-[17px] leading-snug">{dayTitle(day)}</p>
          </div>
          <ul key={day} aria-label={`Open times on ${dayTitle(day)}`} className="fade-in mt-3 grid grid-cols-3 gap-1.5 @min-[480px]:grid-cols-2 @min-[620px]:grid-cols-3">
            {days[day].map((slot) => {
              const picked = slot === value;
              return (
                <li key={slot}>
                  <button
                    type="button"
                    onClick={() => onPick(slot)}
                    aria-pressed={picked}
                    className={`h-11 w-full cursor-pointer whitespace-nowrap rounded-full border text-[14px] font-medium tabular-nums transition-colors short:h-9 ${RING} ${
                      picked ? "border-charcoal bg-charcoal text-white" : "border-charcoal/15 text-charcoal hover:border-lime hover:bg-lime"
                    }`}
                  >
                    {visitTime(slot)}
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-hidden="true" className="min-h-5 flex-1" />
          <div className="mt-4 flex flex-col items-start gap-2 border-t border-charcoal/10 pt-3">
            <p className="pointer-events-none text-[12.5px] text-muted">Times are Los Angeles (Pacific) time.</p>
            <button
              type="button"
              onClick={onCall}
              aria-pressed={value === "later"}
              className={`inline-flex cursor-pointer items-center gap-1.5 text-[14px] underline decoration-2 underline-offset-4 transition-colors ${RING} ${
                value === "later" ? "text-lime-deep decoration-lime" : "text-charcoal/70 decoration-charcoal/20 hover:text-charcoal hover:decoration-lime"
              }`}
            >
              {value === "later" ? (
                <>
                  <HiCheck className="h-4 w-4" aria-hidden="true" /> We&apos;ll call you to set a time
                </>
              ) : (
                "None of these work? Call me instead"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
