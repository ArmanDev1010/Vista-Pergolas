import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";

// Vista's shared pieces: the page's width, the section label with its
// little louver mark, headings, and the pill buttons.

export const WRAP = "mx-auto w-full max-w-[1320px] px-5 550:px-8 1080:px-12";

// Three short slats, the louver mark that opens every section label.
export function Slats({ className = "" }) {
  return (
    <span aria-hidden="true" className={`inline-flex flex-col gap-[3px] ${className}`}>
      <span className="block h-[2px] w-4 rounded-full bg-current" />
      <span className="block h-[2px] w-4 rounded-full bg-current opacity-70" />
      <span className="block h-[2px] w-4 rounded-full bg-current opacity-40" />
    </span>
  );
}

export function Label({ children, tone = "light", className = "" }) {
  const color = tone === "dark" ? "text-lime" : "text-lime-deep";
  return (
    <p
      className={`pointer-events-none flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.22em] ${color} ${className}`}
    >
      <Slats />
      <span>{children}</span>
    </p>
  );
}

// A heading in Jost Light with an optional word in Instrument Serif italic:
// pass `em` for the part to set apart.
export function Heading({ as: Tag = "h2", children, em, after, className = "" }) {
  return (
    <Tag
      className={`pointer-events-none text-balance font-light leading-[1.02] tracking-[-0.025em] text-[clamp(36px,5.2vw,68px)] ${className}`}
    >
      {children}
      {em && (
        <>
          {" "}
          <em className="font-serif font-normal italic tracking-[-0.01em]">{em}</em>
        </>
      )}
      {after}
    </Tag>
  );
}

export function Lede({ children, className = "" }) {
  return (
    <p className={`pointer-events-none max-w-[560px] text-[17px] leading-relaxed text-muted 700:text-[18px] ${className}`}>
      {children}
    </p>
  );
}

const PILL =
  "group inline-flex items-center gap-3 rounded-full font-medium transition-[background-color,color,border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50";

const PILL_SIZES = { sm: "h-11 pl-5 pr-1.5 text-[14px]", md: "h-14 pl-7 pr-2 text-[15.5px]", lg: "h-[60px] pl-8 pr-2 text-[17px]" };
// `center`: the words in the middle of the whole button, the arrow at its end
// (a full-width button: the phone menu's)
const PILL_CENTERED = { sm: "h-11 px-1.5 text-[14px]", md: "h-14 px-2 text-[15.5px]", lg: "h-[60px] px-2 text-[17px]" };
const DOT_SIZES = { sm: "h-8 w-8", md: "h-10 w-10", lg: "h-11 w-11" };
const PILL_LOOKS = {
  lime: "bg-lime text-charcoal hover:bg-lime-soft",
  dark: "bg-charcoal text-white hover:bg-ink",
  ghost: "border border-white/40 text-white hover:border-white hover:bg-white/10",
  outline: "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
};
const PILL_DOTS = {
  lime: "bg-charcoal text-lime",
  dark: "bg-lime text-charcoal",
  ghost: "bg-white text-charcoal",
  outline: "bg-charcoal text-white group-hover:bg-lime group-hover:text-charcoal",
};

// (relative, so they stay above a .shine-wide band of light)
function PillInside({ children, variant, size, center }) {
  return (
    <>
      {center && <span aria-hidden="true" className={`shrink-0 ${DOT_SIZES[size]}`} />}
      <span className={`relative z-[1] ${center ? "flex-1 text-center" : ""}`}>{children}</span>
      <span
        className={`relative z-[1] grid shrink-0 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-45 ${DOT_SIZES[size]} ${PILL_DOTS[variant]}`}
      >
        <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </>
  );
}

// The main button: Vista's green with charcoal words; the arrow turns in a
// charcoal circle.
export function PillLink({ href, children, variant = "lime", size = "md", className = "", ...rest }) {
  const Tag = href?.startsWith("/") || href?.startsWith("#") ? Link : "a";
  return (
    <Tag href={href} className={`${PILL} ${PILL_SIZES[size]} ${PILL_LOOKS[variant]} ${className}`} {...rest}>
      <PillInside variant={variant} size={size}>
        {children}
      </PillInside>
    </Tag>
  );
}

// The same pill as a button (Consult/ConsultButton opens the dialog with it).
// `shine`: a band of light sweeps across it now and then, from 700px wide
// (globals.css, .shine-wide).
export function PillButton({ children, variant = "lime", size = "md", shine = false, center = false, className = "", type = "button", ...rest }) {
  return (
    <button
      type={type}
      className={`${PILL} cursor-pointer ${shine ? "shine-wide relative overflow-hidden" : ""} ${(center ? PILL_CENTERED : PILL_SIZES)[size]} ${PILL_LOOKS[variant]} ${className}`}
      {...rest}
    >
      <PillInside variant={variant} size={size} center={center}>
        {children}
      </PillInside>
    </button>
  );
}
