import Image from "next/image";
import { Label, WRAP } from "@/components/UI/parts";
import Reveal from "@/components/UI/Reveal";
import Logo from "@/components/UI/Logo";
import { REASONS } from "@/data/content";

// Why Vista: its own four reasons, on the dark, with sunlight drifting
// across in louver stripes.
export default function WhyVista() {
  return (
    <section className="relative isolate overflow-hidden bg-night py-24 text-white 700:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="louver-light absolute inset-y-0 -left-[10%] -right-[20%]" />
        <Logo mark className="absolute -right-24 -top-16 h-[520px] w-auto text-white opacity-[0.04] 1080:h-[680px]" />
      </div>

      <div className={WRAP}>
        <div className="grid gap-12 1080:grid-cols-[1.05fr_1fr] 1080:gap-20">
          <div>
            <Label tone="dark">Why Vista</Label>
            <h2 className="pointer-events-none mt-5 text-balance text-[clamp(36px,5.2vw,68px)] font-light leading-[1.02] tracking-[-0.025em]">
              Designed with precision. Built for <em className="font-serif font-normal italic text-lime">durability.</em>
            </h2>
            <p className="pointer-events-none mt-6 max-w-[480px] text-[17px] leading-relaxed text-white/70 700:text-[18px]">
              Tailored to how you live outdoors, for homes and businesses: fully designed, engineered and built by one
              team.
            </p>
            <Reveal className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[22px]">
              <Image
                src="/images/projects/bronze-lounge/1.jpg"
                alt="A freestanding bronze louvered pergola with a ceiling fan over an outdoor living room"
                fill
                sizes="(min-width: 1080px) 46vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>

          <ol className="grid content-start gap-x-10 gap-y-12 550:grid-cols-2 1080:pt-24">
            {REASONS.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 2) * 120} className="pointer-events-none border-t border-white/15 pt-6">
                <span className="block text-[13px] tracking-[0.2em] text-lime">0{i + 1}</span>
                <h3 className="mt-4 text-[24px] font-light leading-tight tracking-[-0.01em]">{r.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-white/65">{r.line}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
