import ProjectsHero from "@/components/Projects/ProjectsHero";
import ProjectsBrowser from "@/components/Projects/ProjectsBrowser";
import { WRAP } from "@/components/UI/parts";
import ConsultButton from "@/components/Consult/ConsultButton";
import { phoneDisplay, phoneHref } from "@/data/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  // 53 characters with the brand; the description and H1 say Los Angeles
  title: "Pergola & Patio Cover Projects in LA",
  description:
    "See louvered pergolas, solid and lattice patio covers and retractable awnings Vista Pergolas has designed and built for homes and businesses in Los Angeles.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsBrowser />
      <section className="bg-lime py-20 700:py-24">
        <div className={`${WRAP} flex flex-col gap-8 1080:flex-row 1080:items-center 1080:justify-between`}>
          <h2 className="pointer-events-none max-w-[720px] text-balance text-[clamp(34px,4.6vw,60px)] font-light leading-[1.02] tracking-[-0.025em] text-charcoal">
            Have a space in mind? <em className="font-serif font-normal italic">Let&apos;s walk it together.</em>
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <ConsultButton variant="dark" />
            <a href={phoneHref()} className="text-[17px] font-medium tabular-nums text-charcoal underline decoration-2 underline-offset-4">
              or call {phoneDisplay()}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
