// A little line drawing for each answer in the consultation dialog, front
// views in the same hand as the Structures section's drawings.
const DRAWINGS = {
  louvered: (
    <>
      <path d="M5 13h30M8 13v19M32 13v19" />
      {[9, 13, 17, 21, 25, 29].map((x) => (
        <path key={x} d={`M${x} 10.5l2.5 -3`} />
      ))}
      <path d="M5 8.5h30" opacity=".35" />
    </>
  ),
  "solid-roof": (
    <>
      <path d="M4 9.5l32 -2v4.5l-32 2z" fill="currentColor" fillOpacity=".18" />
      <path d="M8 14v18M32 12v20" />
    </>
  ),
  lattice: (
    <>
      <path d="M5 12h30M8 12v20M32 12v20" />
      {[8, 13, 18, 23, 28, 33].map((x) => (
        <path key={x} d={`M${x} 12v-4`} />
      ))}
      <path d="M5 8h30" />
    </>
  ),
  awnings: (
    <>
      <path d="M6 4v28" />
      <path d="M6 8l28 7" />
      <path d="M6 8l28 7v3c-2.3 1.6-4.7 1.6-7 0c-2.3 1.6-4.7 1.6-7 0c-2.3 1.6-4.7 1.6-7 0" opacity=".5" />
      <path d="M6 14l26 4" opacity=".35" />
    </>
  ),
  "not-sure": (
    <>
      <circle cx="20" cy="18" r="12" />
      <path d="M16 15a4 4 0 1 1 5.5 3.7c-1 .4-1.5 1.1-1.5 2.1v1" />
      <circle cx="20" cy="25.5" r=".6" fill="currentColor" />
    </>
  ),
  attached: (
    <>
      <path d="M4 32V8l7 -4v28" />
      <path d="M11 13h24M32 13v19" />
      {[15, 19, 23, 27].map((x) => (
        <path key={x} d={`M${x} 11l2 -2.5`} />
      ))}
    </>
  ),
  freestanding: (
    <>
      <path d="M5 12h30M8 12v20M32 12v20M14 12v17M26 12v17" />
      {[10, 14, 18, 22, 26, 30].map((x) => (
        <path key={x} d={`M${x} 10l2 -2.5`} />
      ))}
    </>
  ),
  cantilever: (
    <>
      <path d="M8 6v26M5 12h30" />
      <path d="M8 18l9 -6" />
      <path d="M32 14v18" strokeDasharray="2 3" opacity=".5" />
      {[12, 16, 20, 24, 28].map((x) => (
        <path key={x} d={`M${x} 10l2 -2.5`} />
      ))}
    </>
  ),
  small: <rect x="14" y="12" width="12" height="12" rx="1.5" />,
  medium: <rect x="10" y="10" width="20" height="16" rx="1.5" />,
  large: <rect x="5" y="7" width="30" height="22" rx="1.5" />,
  "size-not-sure": (
    <>
      <rect x="8" y="9" width="24" height="18" rx="1.5" strokeDasharray="3 3" />
      <path d="M8 31h24M8 29.5v3M32 29.5v3" opacity=".5" />
    </>
  ),
};

export default function OptionIcon({ name, className = "" }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {DRAWINGS[name] ?? null}
    </svg>
  );
}
