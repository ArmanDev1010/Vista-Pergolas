"use client";

import { HiOutlinePhone, HiOutlineEnvelope, HiOutlineMapPin } from "react-icons/hi2";
import ConsultStage from "@/components/Consult/ConsultStage";
import ConsultSteps from "@/components/Consult/ConsultSteps";
import { useConsultFlow } from "@/components/Consult/useConsultFlow";
import Logo from "@/components/UI/Logo";
import { Heading, Label, WRAP } from "@/components/UI/parts";
import { AREAS_SUMMARY } from "@/data/areas";
import { BUSINESS, emailHref, phoneDisplay, phoneHref } from "@/data/business";

// "Let's walk your space": the free consultation request on the page, the
// same seven steps as the dialog (Consult/ConsultSteps) with the pergola they
// build (Consult/ConsultStage), each with its own answers. The words and the
// ways to reach us above; then the form laid out like the dialog, the model
// beside the questions (above them on a phone, where the ways to reach us
// come last), so the build is in sight while it's answered. The pale green
// and its slats of light stay; since round 4 Vista's V sits faintly behind
// them (as in Why Vista, the user's favourite), and the third way to reach
// us is the areas we serve (the section before the footer).
export default function Consultation() {
  const flow = useConsultFlow({ idPrefix: "cs" });

  return (
    <section id="consultation" className="relative overflow-hidden bg-mist py-24 700:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 flex rotate-[-28deg] flex-col gap-6 opacity-[0.35]">
        {Array.from({ length: 10 }, (_, k) => (
          <span key={k} className="block h-5 w-[900px] rounded-full bg-white" />
        ))}
      </div>
      <Logo mark className="pointer-events-none absolute -right-24 -top-20 h-[460px] w-auto text-charcoal opacity-[0.06] 1080:-right-16 1080:h-[640px]" />

      <div
        className={`${WRAP} relative grid gap-8 [grid-template-areas:'intro'_'card'_'contact'] 1080:grid-cols-[1.1fr_1fr] 1080:items-end 1080:gap-x-16 1080:gap-y-12 1080:[grid-template-areas:'intro_contact'_'card_card']`}
      >
        <div className="[grid-area:intro]">
          <Label>Free consultation</Label>
          <Heading className="mt-5" em="space.">
            Let&apos;s walk your
          </Heading>
          <p className="pointer-events-none mt-6 max-w-[440px] text-[17px] leading-relaxed text-charcoal/75 700:text-[18px]">
            We&apos;ll come out, see how you use the space, and recommend the best solution for you. The consultation
            is free.
          </p>
        </div>

        <ul className="flex flex-col gap-3 [grid-area:contact]">
          <ContactLine href={phoneHref()} Icon={HiOutlinePhone} label="Call" value={phoneDisplay()} />
          <ContactLine href={emailHref()} Icon={HiOutlineEnvelope} label="Email" value={BUSINESS.email} />
          <ContactLine href="#service-areas" Icon={HiOutlineMapPin} label="Areas we serve" value={AREAS_SUMMARY} />
        </ul>

        <div data-consult-card className="flex flex-col overflow-clip rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgb(27_28_25/0.35)] [grid-area:card] 900:min-h-[700px] 900:flex-row">
          <ConsultStage flow={flow} className="h-[280px] shrink-0 550:h-[340px] 900:h-auto 900:w-[45%]" />
          <div className="min-w-0 flex-1">
            <ConsultSteps flow={flow} variant="page" as="h3" onDone={flow.reset} doneLabel="Send another request" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLine({ href, Icon, label, value, external }) {
  return (
    <li>
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className="group flex items-center gap-4 rounded-[18px] bg-white/70 p-3 pr-5 transition-colors hover:bg-white"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-charcoal text-lime">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-[12px] uppercase tracking-[0.2em] text-muted">{label}</span>
          <span className="block text-[17px] tabular-nums text-charcoal">{value}</span>
        </span>
      </a>
    </li>
  );
}
