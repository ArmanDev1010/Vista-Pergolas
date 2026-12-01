import Link from "next/link";
import { FaInstagram, FaFacebookF } from "react-icons/fa6";
import { HiStar } from "react-icons/hi2";
import Logo from "@/components/UI/Logo";
import GoogleG from "@/components/UI/GoogleG";
import AreaLink from "@/components/UI/AreaLink";
import { WRAP } from "@/components/UI/parts";
import ConsultButton from "@/components/Consult/ConsultButton";
import { AREAS_SUMMARY, SERVICE_AREAS } from "@/data/areas";
import { BUSINESS, phoneDisplay, phoneHref, emailHref } from "@/data/business";
import { LEGAL_PAGES, legalHref } from "@/data/legal";
import { SYSTEMS } from "@/data/systems";

const SOCIAL = [
  { label: "Instagram", href: BUSINESS.social.instagram, Icon: FaInstagram },
  { label: "Facebook", href: BUSINESS.social.facebook, Icon: FaFacebookF },
];

// (Questions came out in round 6, the user's call)
const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "Patio covers", href: "/#patio-covers" },
  { label: "Projects", href: "/projects" },
  { label: "Service areas", href: "/#service-areas" },
  { label: "How we work", href: "/#process" },
];

const COLUMN_HEAD = "pointer-events-none text-[12px] font-medium uppercase tracking-[0.22em] text-white/45";
const LINK = "text-[15.5px] text-white/80 transition-colors hover:text-lime";

// The footer, on night. Round 6, the user found it lackluster: the drifting
// louver light and the faint V of the dark sections behind it (the
// background the user liked in Why Vista), the Google rating under the
// description, and the places we serve as a column of their own (links to
// their pages once there are pages). Round 7, the user: the louvers along
// its top edge and "Back to top" gone, the background quieter (the light at
// half strength, the V fainter), and the legal pages' links at its foot.
export default function Footer() {
  const { address, reviews } = BUSINESS;
  return (
    <footer className="relative isolate overflow-hidden bg-night text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="louver-light absolute inset-y-0 -left-[10%] -right-[20%] opacity-50" />
        <Logo mark className="absolute -bottom-28 -right-24 h-[520px] w-auto text-white opacity-[0.02] 1080:-right-16 1080:h-[700px]" />
      </div>

      <div className={`${WRAP} pt-16 pb-28 700:pb-10 1080:pt-20`}>
        {/* five columns from 1280px; under that the first runs across the top
            (from 900px its words on the left, the rating and buttons on the right) */}
        <div className="grid gap-12 550:grid-cols-2 1080:grid-cols-4 1080:gap-10 1280:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="550:col-span-2 900:flex 900:items-end 900:justify-between 900:gap-10 1080:col-span-4 1280:col-span-1 1280:block">
            <div>
              <Link href="/" aria-label={`${BUSINESS.name}, home`} className="inline-block">
                <Logo className="h-12 w-auto" />
              </Link>
              <p className="pointer-events-none mt-6 max-w-[320px] text-[15px] leading-relaxed text-white/60">
                Custom patio covers, pergolas and awnings, designed, engineered and built in Los Angeles for homes and businesses.
              </p>
            </div>
            <div className="900:flex 900:shrink-0 900:flex-col 900:items-end 1280:block">
              <a
                href={reviews.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Rated ${reviews.rating.toFixed(1)} out of 5 from ${reviews.count} reviews on Google`}
                className="group mt-6 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-[13.5px] text-white/65 transition-colors hover:border-lime/40 hover:text-white"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
                  <GoogleG className="h-4 w-4" />
                </span>
                <span className="text-[16px] font-medium tabular-nums text-white">{reviews.rating.toFixed(1)}</span>
                <span className="flex text-lime" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, k) => (
                    <HiStar key={k} className="h-3.5 w-3.5" />
                  ))}
                </span>
                {reviews.count} reviews
              </a>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ConsultButton />
                <div className="flex items-center gap-3">
                  {SOCIAL.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${BUSINESS.name} on ${label}`}
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-lime hover:text-lime"
                    >
                      <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className={COLUMN_HEAD}>Explore</p>
            <ul className="mt-5 flex flex-col gap-3">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={COLUMN_HEAD}>Patio covers</p>
            <ul className="mt-5 flex flex-col gap-3">
              {SYSTEMS.map((s) => (
                <li key={s.slug}>
                  <Link href={`/projects?system=${s.slug}`} className={LINK}>
                    {s.long}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={COLUMN_HEAD}>Service areas</p>
            <ul className="mt-5 flex flex-col gap-3">
              {SERVICE_AREAS.map((a) => (
                <li key={a.slug}>
                  <AreaLink area={a} className={LINK}>
                    {a.name}
                  </AreaLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={COLUMN_HEAD}>Contact</p>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a href={phoneHref()} className={`${LINK} tabular-nums`}>
                  {phoneDisplay()}
                </a>
              </li>
              <li>
                <a href={emailHref()} className={`${LINK} break-words`}>
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {address.street}
                  <br />
                  {address.city}, {address.region} {address.postalCode}
                </a>
              </li>
              <li className="pointer-events-none text-[14px] text-white/45">Serving {AREAS_SUMMARY}</li>
            </ul>
          </div>
        </div>

        {/* ©, the legal pages (not written yet: data/legal), and who built it */}
        <div className="mt-16 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center text-[13px] text-white/45 1080:flex-row 1080:justify-between 1080:text-left">
          <p className="pointer-events-none">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LEGAL_PAGES.map(({ label, slug }) => (
              <li key={slug}>
                <Link href={legalHref(slug)} className="transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="pointer-events-none">Built by Arman Manukyan</p>
        </div>
      </div>
    </footer>
  );
}
