"use client";

import { useConsult } from "@/context/ConsultContext";
import { PillButton } from "@/components/UI/parts";

// "Book a free consultation" and its kin, wherever they are: each opens the
// step-by-step dialog (Consult/ConsultDialog). `system` and `structure`
// start it with those picked. In the page's sections a band of light
// sweeps across it now and then on a wide screen (`shine`; the navbar's
// pass shine={false}, and on a phone only the floating bar's shines). Pill
// props (variant, size, className) pass through.
export default function ConsultButton({ system, structure, shine = true, children = "Book a free consultation", onClick, ...rest }) {
  const { openConsult } = useConsult();
  return (
    <PillButton
      aria-haspopup="dialog"
      shine={shine}
      onClick={(event) => {
        onClick?.(event);
        openConsult({ system, structure });
      }}
      {...rest}
    >
      {children}
    </PillButton>
  );
}

// The same, as a link in running text (the FAQ's "Book yours").
export function ConsultTextButton({ children, className = "" }) {
  const { openConsult } = useConsult();
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => openConsult()} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}
