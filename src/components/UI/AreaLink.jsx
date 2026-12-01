"use client";

import Link from "next/link";
import { pickArea } from "@/data/areas";

// A link to one of the service areas (data/areas.js): for now its place in
// the homepage's section, which it hands the pick to so the section marks
// it on the map (its own page later). The navbar's menus and the footer.
export default function AreaLink({ area, onClick, ...props }) {
  return (
    <Link
      href={area.href}
      onClick={(event) => {
        pickArea(area.slug);
        onClick?.(event);
      }}
      {...props}
    />
  );
}
