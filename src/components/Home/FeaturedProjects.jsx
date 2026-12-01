import Image from "next/image";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import { Heading, Label, PillLink, WRAP } from "@/components/UI/parts";
import Reveal from "@/components/UI/Reveal";
import { PROJECTS, projectBySlug } from "@/data/projects";
import { systemBySlug, structureBySlug } from "@/data/systems";

// The homepage's look at the work: one big, two beside it, two more and a
// card into the projects page. Each opens its project there.
const PICKS = [
  { slug: "courtyard-kitchen", cls: "1080:col-span-7 1080:row-span-2", sizes: "(min-width: 1080px) 58vw, 100vw", pos: "50% 55%" },
  { slug: "sunset-pool-pavilion", cls: "1080:col-span-5", sizes: "(min-width: 1080px) 42vw, 100vw", pos: "60% 50%" },
  { slug: "side-yard-awning", cls: "1080:col-span-5", sizes: "(min-width: 1080px) 42vw, 100vw", pos: "50% 62%" },
  { slug: "outdoor-kitchen-louvered", cls: "1080:col-span-4", sizes: "(min-width: 1080px) 33vw, 100vw", pos: "50% 60%" },
  { slug: "golden-hour-louvered", cls: "1080:col-span-4", sizes: "(min-width: 1080px) 33vw, 100vw", pos: "40% 50%" },
];

export function tagsOf(p) {
  return [systemBySlug(p.system)?.name || "Pergola", structureBySlug(p.structure)?.name].filter(Boolean);
}

export default function FeaturedProjects() {
  return (
    <section className="bg-stone py-24 700:py-28">
      <div className={WRAP}>
        <div className="flex flex-col gap-8 700:flex-row 700:items-end 700:justify-between">
          <div>
            <Label>Recent work</Label>
            {/* "projects" in it (the user, rounds 4 and 5: said naturally) */}
            <Heading className="mt-5" em="Los Angeles.">
              Our projects across
            </Heading>
          </div>
          <PillLink href="/projects" variant="outline" className="self-start 700:self-end">
            All {PROJECTS.length} projects
          </PillLink>
        </div>

        <div className="mt-12 grid gap-4 700:grid-cols-2 1080:grid-cols-12 1080:auto-rows-[300px] 1280:auto-rows-[330px] 700:mt-16">
          {PICKS.map((pick, i) => {
            const p = projectBySlug(pick.slug);
            const big = i === 0;
            return (
              <Reveal key={p.slug} delay={(i % 3) * 90} className={`${pick.cls} ${big ? "700:col-span-2 1080:col-span-7" : ""}`}>
                <Link
                  href={`/projects?project=${p.slug}`}
                  className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-[22px] bg-night text-white ${
                    big ? "aspect-[4/5] 550:aspect-[4/3] 1080:aspect-auto" : "aspect-[4/3] 1080:aspect-auto"
                  }`}
                >
                  <Image
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    fill
                    sizes={pick.sizes}
                    className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
                    style={{ objectPosition: pick.pos }}
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" />
                  <div className="relative flex items-end justify-between gap-4 p-5 550:p-7">
                    <div>
                      <p className="flex flex-wrap gap-2">
                        {tagsOf(p).map((t) => (
                          <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-[12px] backdrop-blur-sm">
                            {t}
                          </span>
                        ))}
                      </p>
                      <h3 className={`mt-3 font-light leading-tight tracking-[-0.015em] ${big ? "text-[30px] 700:text-[38px]" : "text-[24px]"}`}>
                        {p.title}
                      </h3>
                      {big && <p className="mt-2 max-w-[520px] text-[15.5px] text-white/75 max-550:hidden">{p.summary}</p>}
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime text-charcoal transition-transform duration-500 group-hover:rotate-45">
                      <HiArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={180} className="700:col-span-2 1080:col-span-4">
            <Link
              href="/projects"
              className="group relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-[22px] bg-lime p-7 text-charcoal"
            >
              <span aria-hidden="true" className="absolute -right-10 -top-6 flex rotate-[-28deg] flex-col gap-3 opacity-25">
                {Array.from({ length: 9 }, (_, k) => (
                  <span key={k} className="block h-3 w-72 rounded-full bg-charcoal" />
                ))}
              </span>
              <span className="relative text-[13px] uppercase tracking-[0.2em]">The full collection</span>
              <span className="relative flex items-end justify-between gap-4">
                <span className="text-[34px] font-light leading-[1.05] tracking-[-0.02em]">
                  See all {PROJECTS.length}
                  <br />
                  <em className="font-serif italic">projects</em>
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-charcoal text-lime transition-transform duration-500 group-hover:rotate-45">
                  <HiArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
