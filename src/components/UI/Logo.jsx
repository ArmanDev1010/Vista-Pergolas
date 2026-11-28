import LOGO from "@/data/vistaLogo.json";

// Vista's logo, a vector rebuild (its site only has a 160×60 PNG): the V
// mark measured from a larger copy, the lettering Jost fitted to it. The
// dark parts take currentColor (white on a dark surface), the green is
// always Vista's. Size it by height; `mark` draws the V alone.
export default function Logo({ className = "", title, mark = false }) {
  return (
    <svg
      viewBox={mark ? "0 -1 58 61" : LOGO.viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <path d={LOGO.back} className="fill-lime" />
      <path d={LOGO.front} fill="currentColor" />
      {!mark && <path d={LOGO.word} fill="currentColor" />}
      {!mark && <path d={LOGO.tag} className="fill-lime" />}
    </svg>
  );
}
