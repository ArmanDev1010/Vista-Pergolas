import { Fragment } from "react";
import { HiPlus } from "react-icons/hi2";
import { Heading, Label, WRAP } from "@/components/UI/parts";
import { ConsultTextButton } from "@/components/Consult/ConsultButton";
import { FAQS } from "@/data/content";
import { phoneDisplay, phoneHref } from "@/data/business";

// "{{Book yours}}" in an answer opens the consultation dialog.
function Answer({ text }) {
  return text.split(/\{\{(.+?)\}\}/g).map((part, i) =>
    i % 2 ? (
      <ConsultTextButton key={i} className="pointer-events-auto font-medium text-lime-deep underline decoration-lime decoration-2 underline-offset-4 hover:text-charcoal">
        {part}
      </ConsultTextButton>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

// The questions: one open at a time (details name=…), all closed at first.
export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-24 700:py-28">
      <div className={`${WRAP} grid gap-12 1080:grid-cols-[0.9fr_1.3fr] 1080:gap-20`}>
        <div className="1080:sticky 1080:top-28 1080:self-start">
          <Label>Questions</Label>
          <Heading className="mt-5" em="answered.">
            Patio cover questions,
          </Heading>
          <p className="pointer-events-none mt-6 max-w-[380px] text-[17px] leading-relaxed text-muted">
            Something we didn&apos;t cover? Call us at{" "}
            <a href={phoneHref()} className="pointer-events-auto whitespace-nowrap font-medium text-charcoal underline decoration-lime decoration-2 underline-offset-4">
              {phoneDisplay()}
            </a>{" "}
            and ask.
          </p>
        </div>

        <div className="border-t border-charcoal/10">
          {FAQS.map((f, i) => (
            <details key={f.q} name="faq" className="faq group border-b border-charcoal/10">
              <summary className="flex cursor-pointer list-none items-start gap-5 py-6 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/40 700:py-7">
                <span className="mt-1 text-[13px] tracking-[0.18em] text-lime-deep">0{i + 1}</span>
                <span className="flex-1 text-[19px] font-normal leading-snug tracking-[-0.01em] 700:text-[22px]">{f.q}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-charcoal/15 transition-[transform,background-color,border-color] duration-500 group-open:rotate-45 group-open:border-lime group-open:bg-lime">
                  <HiPlus className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="pointer-events-none max-w-[640px] pb-8 pl-[52px] pr-12 text-[16.5px] leading-relaxed text-muted">
                <Answer text={f.a} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
