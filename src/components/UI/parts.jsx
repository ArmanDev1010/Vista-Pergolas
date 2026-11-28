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
  "group inline-flex items-center justify-center gap-3 rounded-full font-medium transition-[background-color,color,border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50";

// The main button: Vista's green with charcoal words; the arrow turns in a
// charcoal circle.
export function PillLink({ href, children, variant = "lime", size = "md", className = "", ...rest }) {
  const sizes = size === "sm" ? "h-11 pl-5 pr-1.5 text-[14px]" : "h-14 pl-7 pr-2 text-[15.5px]";
  const looks = {
    lime: "bg-lime text-charcoal hover:bg-lime-soft",
    dark: "bg-charcoal text-white hover:bg-ink",
    ghost: "border border-white/40 text-white hover:border-white hover:bg-white/10",
    outline: "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
  };
  const dot = {
    lime: "bg-charcoal text-lime",
    dark: "bg-lime text-charcoal",
    ghost: "bg-white text-charcoal",
    outline: "bg-charcoal text-white group-hover:bg-lime group-hover:text-charcoal",
  };
  const Tag = href?.startsWith("/") || href?.startsWith("#") ? Link : "a";
  return (
    <Tag href={href} className={`${PILL} ${sizes} ${looks[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      <span
        className={`grid place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-45 ${
          size === "sm" ? "h-8 w-8" : "h-10 w-10"
        } ${dot[variant]}`}
      >
        <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </Tag>
  );
}
