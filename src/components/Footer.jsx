import Link from "next/link";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa6";
import Logo from "@/components/UI/Logo";
import { PillLink, WRAP } from "@/components/UI/parts";
import { BUSINESS, phoneDisplay, phoneHref, emailHref } from "@/data/business";
import { SYSTEMS } from "@/data/systems";

const SOCIAL = [
  { label: "Instagram", href: BUSINESS.social.instagram, Icon: FaInstagram },
  { label: "Facebook", href: BUSINESS.social.facebook, Icon: FaFacebookF },
  { label: "TikTok", href: BUSINESS.social.tiktok, Icon: FaTiktok },
];

const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "Systems", href: "/#systems" },
  { label: "Control the sun", href: "/#louvers" },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/#process" },
  { label: "Questions", href: "/#faq" },
];

const COLUMN_HEAD = "pointer-events-none text-[12px] font-medium uppercase tracking-[0.22em] text-white/45";
const LINK = "text-[15.5px] text-white/80 transition-colors hover:text-lime";

export default function Footer() {
  const { address } = BUSINESS;
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      {/* A row of slats along the top edge, like a louvered roof seen end-on. */}
      <div aria-hidden="true" className="pointer-events-none flex h-3 gap-[6px] overflow-hidden opacity-60">
        {Array.from({ length: 120 }, (_, i) => (
          <span key={i} className="h-full w-[10px] shrink-0 -skew-x-[30deg] bg-white/10" />
        ))}
      </div>

      <div className={`${WRAP} pt-20 pb-10 1080:pt-24`}>
        <div className="flex flex-col gap-10 border-b border-white/10 pb-16 1080:flex-row 1080:items-end 1080:justify-between">
          <p className="pointer-events-none max-w-[760px] text-balance text-[clamp(40px,6.4vw,92px)] font-light leading-[0.98] tracking-[-0.03em]">
            Outdoor elegance, <em className="font-serif font-normal italic text-lime">elevated.</em>
          </p>
          <PillLink href="/#consultation" className="shrink-0 self-start 1080:self-end">
            Book a free consultation
          </PillLink>
        </div>

        <div className="grid gap-12 pt-14 550:grid-cols-2 1080:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label={`${BUSINESS.name}, home`} className="inline-block">
              <Logo className="h-12 w-auto" />
            </Link>
            <p className="pointer-events-none mt-6 max-w-[320px] text-[15px] leading-relaxed text-white/60">
              Custom patio covers, pergolas and awnings, designed, engineered and built in Los Angeles for homes and
              businesses.
            </p>
            <div className="mt-6 flex items-center gap-3">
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
            <p className={COLUMN_HEAD}>Systems</p>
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
            <p className={COLUMN_HEAD}>Contact</p>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a href={phoneHref()} className={`${LINK} tabular-nums`}>
                  {phoneDisplay()}
                </a>
              </li>
              <li>
                <a href={emailHref()} className={LINK}>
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
              <li className="pointer-events-none text-[14px] text-white/45">Serving {BUSINESS.areaServed}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-3 border-t border-white/10 pt-8 text-[13px] text-white/45 700:flex-row 700:justify-between">
          <p className="pointer-events-none">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p className="pointer-events-none">Built by Arman Manukyan</p>
        </div>
      </div>
    </footer>
  );
}
