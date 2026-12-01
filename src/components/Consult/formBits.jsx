// What the consultation request's steps share (Consult/ConsultSteps,
// Consult/DetailsStep): the focus ring, the fields' look, a field's label,
// and the bar holding the step's button.
export const RING = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/45";
export const INPUT =
  "mt-1.5 block h-[52px] w-full scroll-mb-28 rounded-[14px] border border-charcoal/15 bg-stone/60 px-4 text-[16px] text-ink outline-none transition-[border-color,box-shadow,background-color] placeholder:text-muted/70 focus:border-charcoal focus:bg-white focus:ring-4 focus:ring-lime/35 aria-[invalid=true]:border-red-700/70";
export const LABEL = "text-[13.5px] font-medium text-charcoal";

// The Continue / Send bar, held at the foot of the step (or of the screen,
// on the page) while the step scrolls. Round 7 (the user's screenshot): the
// dialog's scrolling body no longer has padding at its foot, which left a
// strip under the held bar where the text-message opt-in showed through; the
// step itself has it instead (ConsultSteps).
export function ActionBar({ children }) {
  return <div className="sticky bottom-0 z-10 -mx-1 mt-6 bg-white px-1 pb-3 pt-4 shadow-[0_-16px_16px_-8px_#fff]">{children}</div>;
}
