"use client";

import { useEffect, useRef } from "react";
import { HiArrowLeft, HiCheck, HiOutlinePhone } from "react-icons/hi2";
import VisitCalendar from "@/components/Consult/VisitCalendar";
import OptionIcon from "@/components/Consult/OptionIcon";
import DetailsStep, { Received } from "@/components/Consult/DetailsStep";
import { FormLegalNote, SmsConsent } from "@/components/Consult/FormLegal";
import { ActionBar, INPUT, LABEL, RING } from "@/components/Consult/formBits";
import { PillButton } from "@/components/UI/parts";
import { describe } from "@/components/Consult/useConsultFlow";
import { CONSULT_STEPS, PLACE_OPTIONS } from "@/data/consult";
import { phoneDisplay, phoneHref } from "@/data/business";
import { visitSentence } from "@/lib/visitTimes";

// Below the floating navbar, where the page form's top is brought back to.
const NAV_CLEAR = 110;

function OptionCard({ option, icon, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group relative flex w-full cursor-pointer items-center gap-4 rounded-[18px] border p-3.5 pr-10 text-left transition-[border-color,background-color,box-shadow] duration-300 short:py-2.5 ${RING} ${
        selected ? "border-charcoal bg-mist/60 shadow-[0_10px_30px_-18px_rgb(27_28_25/0.5)]" : "border-charcoal/12 hover:border-charcoal/40"
      }`}
    >
      <span
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-[14px] transition-colors duration-300 short:h-10 short:w-10 ${
          selected ? "bg-lime text-charcoal" : "bg-stone text-charcoal/80 group-hover:bg-mist"
        }`}
      >
        <OptionIcon name={icon} className="h-8 w-9 short:h-7 short:w-8" />
      </span>
      <span className="min-w-0">
        <span className="block text-[15.5px] font-medium leading-snug text-charcoal">{option.title}</span>
        <span className="mt-0.5 block text-[13.5px] leading-snug text-muted">{option.hint}</span>
      </span>
      <span
        aria-hidden="true"
        className={`absolute right-3.5 top-3.5 grid h-5 w-5 place-items-center rounded-full transition-colors duration-300 ${
          selected ? "bg-lime text-charcoal" : "border border-charcoal/25"
        }`}
      >
        {selected && <HiCheck className="h-3.5 w-3.5" />}
      </span>
    </button>
  );
}

function Field({ id, label, error, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

function Thanks({ sent, Heading, onDone, doneLabel, className = "" }) {
  const { answers, failed = [] } = sent;
  const words = describe(answers);
  const booked = sent.slot && sent.slot !== "later";
  const rows = [
    ["Cover", words.system],
    ["Structure", words.structure],
    ["Size", words.size],
    ["Where", [answers.street, answers.city].filter(Boolean).join(", ")],
    ["Photos & plans", sent.files ? `${sent.files} sent` : null],
  ].filter(([, v]) => v);
  return (
    <div className={`step-in pt-4 ${className}`} role="status" style={{ "--dx": "18px" }}>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-charcoal">
        <HiCheck className="h-7 w-7" aria-hidden="true" />
      </span>
      <Heading className="mt-6 text-[clamp(30px,3.4vw,40px)] font-light leading-[1.05] tracking-[-0.02em]">
        Thank you{sent.firstName ? `, ${sent.firstName}` : ""}.{" "}
        <em className="font-serif font-normal italic">{booked ? <>You&apos;re on our calendar.</> : <>We&apos;ve got it.</>}</em>
      </Heading>
      {booked ? (
        <div className="mt-6 rounded-[18px] bg-mist/70 p-4 550:p-5">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-lime-deep">Your free consultation</p>
          <p className="mt-1.5 text-[19px] leading-snug text-charcoal">{visitSentence(sent.slot)}</p>
          <p className="mt-1 text-[14px] text-muted">Someone from our team will call to confirm it.</p>
        </div>
      ) : (
        <p className="mt-4 max-w-[460px] text-[16px] leading-relaxed text-muted">
          Someone from our team will call you to set a time for your free consultation.
        </p>
      )}
      {rows.length > 0 && (
        <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-charcoal/10 pt-5 550:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[11.5px] uppercase tracking-[0.2em] text-muted">{k}</dt>
              <dd className="mt-0.5 text-[15.5px] text-charcoal">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {failed.length > 0 && (
        <p className="mt-5 text-[14px] leading-relaxed text-red-800">
          {failed.length === 1 ? `${failed[0]} didn't go through. You can text it` : `${failed.length} files didn't go through. You can text them`} to{" "}
          <a href={phoneHref()} className="font-medium underline">
            {phoneDisplay()}
          </a>
          .
        </p>
      )}
      <PillButton variant="dark" onClick={onDone} className="mt-8">
        {doneLabel}
      </PillButton>
    </div>
  );
}

// The steps of the free consultation request (six, the sixth sending it,
// then a seventh, optional: Consult/DetailsStep), with their progress, Back,
// the thank-you, and (in the dialog) "Rather talk it through?" at the foot.
// `variant`: "dialog" scrolls inside its own body (`bodyRef`), the page's
// section ("page") grows with the step and brings the form's top back into
// view as the steps change. `as` is the questions' heading level.
export default function ConsultSteps({ flow, variant = "dialog", bodyRef, as: Heading = "h2", labelId, onDone, doneLabel = "Done" }) {
  const { answers, step, reached, direction, errors, status, lead, sent, locked, current, fieldId } = flow;
  const total = CONSULT_STEPS.length;
  const dialog = variant === "dialog";
  const rootRef = useRef(null);
  const last = useRef({ step, sent });

  // on the page, after a step change, the form's top back in view (clear of
  // the navbar) if it has scrolled away above: the whole card's, so on a
  // phone the model above the questions shows the new part going on. (Only
  // on a real change: in development React runs this twice as it mounts,
  // and a first-run flag let that pull a page arriving at a section below,
  // such as the service areas, back up to the form.)
  useEffect(() => {
    if (dialog) return;
    if (last.current.step === step && last.current.sent === sent) return;
    last.current = { step, sent };
    const id = setTimeout(() => {
      const card = rootRef.current?.closest("[data-consult-card]") ?? rootRef.current;
      const top = card?.getBoundingClientRect().top ?? 0;
      if (top < NAV_CLEAR) window.scrollBy({ top: top - NAV_CLEAR, behavior: "smooth" });
    }, 60);
    return () => clearTimeout(id);
  }, [dialog, step, sent]);

  const fieldProps = (key) => ({
    id: fieldId(key),
    name: key,
    value: answers[key],
    onChange: flow.set(key),
    "aria-invalid": errors[key] ? "true" : undefined,
    "aria-describedby": errors[key] ? `${fieldId(key)}-error` : undefined,
    className: INPUT,
  });

  let body = null;
  if (current.options) {
    const key = current.id;
    body = (
      <div className="@container">
        <div className="grid gap-2.5 @min-[440px]:grid-cols-2 @min-[440px]:[&>*:last-child:nth-child(odd)]:col-span-2">
          {current.options.map((option) => (
            <OptionCard
              key={option.slug}
              option={option}
              icon={key === "size" && option.slug === "not-sure" ? "size-not-sure" : option.slug}
              selected={answers[key] === option.slug}
              onSelect={() => flow.pick(key, option.slug)}
            />
          ))}
        </div>
      </div>
    );
  } else if (current.id === "where") {
    body = (
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (flow.canLeave(step + 1)) flow.goTo(step + 1);
        }}
      >
        <fieldset>
          <legend className="text-[13.5px] font-medium text-charcoal">It&apos;s for</legend>
          <div className="mt-1.5 grid h-[52px] grid-cols-2 rounded-[14px] bg-stone p-1">
            {PLACE_OPTIONS.map((p) => (
              <label
                key={p.slug}
                className={`grid cursor-pointer place-items-center rounded-[10px] text-[15px] transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-lime/40 ${
                  answers.place === p.slug ? "bg-white font-medium shadow-sm" : "text-muted hover:text-charcoal"
                }`}
              >
                <input type="radio" name={fieldId("place")} value={p.slug} checked={answers.place === p.slug} onChange={flow.set("place")} className="sr-only" />
                {p.title}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_7.5rem] gap-x-3 gap-y-5">
          <Field id={fieldId("street")} label="Street address" error={errors.street} className="col-span-2">
            <input {...fieldProps("street")} autoComplete="address-line1" placeholder="House number and street" />
          </Field>
          <Field id={fieldId("city")} label="City" error={errors.city}>
            <input {...fieldProps("city")} autoComplete="address-level2" placeholder="e.g. Encino" />
          </Field>
          <Field id={fieldId("zip")} label="ZIP code" error={errors.zip}>
            <input {...fieldProps("zip")} autoComplete="postal-code" inputMode="numeric" maxLength={10} placeholder="91311" />
          </Field>
        </div>
        <ActionBar>
          <PillButton type="submit" variant="dark" className="w-full justify-between">
            Continue
          </PillButton>
        </ActionBar>
      </form>
    );
  } else if (current.id === "when") {
    body = <VisitCalendar value={answers.slot} onPick={(slot) => flow.pick("slot", slot)} onCall={() => flow.pick("slot", "later")} />;
  } else if (current.id === "who") {
    body = (
      <form noValidate onSubmit={flow.submit}>
        <div className="grid gap-x-3 gap-y-5 550:grid-cols-2">
          <Field id={fieldId("name")} label="Name" error={errors.name} className="550:col-span-2">
            <input {...fieldProps("name")} autoComplete="name" placeholder="Your name" />
          </Field>
          <Field id={fieldId("phone")} label="Phone" error={errors.phone}>
            <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(818) 555-0123" />
          </Field>
          <Field id={fieldId("email")} label="Email" error={errors.email}>
            <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" />
          </Field>
        </div>
        {/* for bots: a real visitor never sees it */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" name="website" value={answers.website} onChange={flow.set("website")} />
          </label>
        </div>
        <SmsConsent checked={answers.sms} onChange={flow.set("sms")} />
        <ActionBar>
          <PillButton type="submit" disabled={status === "sending"} className="w-full justify-between disabled:opacity-70">
            {status === "sending" ? "Sending…" : "Book my free consultation"}
          </PillButton>
          {status === "failed" && (
            <p role="alert" className="mt-3 text-[14px] text-red-800">
              That didn&apos;t go through. Please try again, or call us at{" "}
              <a href={phoneHref()} className="font-medium underline">
                {phoneDisplay()}
              </a>
              .
            </p>
          )}
          <FormLegalNote className="mt-3" />
        </ActionBar>
      </form>
    );
  } else if (current.id === "more") {
    body = <DetailsStep flow={flow} />;
  }

  const pad = dialog ? "px-5 550:px-8 900:px-10" : "px-6 550:px-9 1080:px-11";

  return (
    <div ref={rootRef} className={`flex flex-col ${dialog ? "min-h-0 flex-1" : "scroll-mt-28"}`}>
      <div className={`shrink-0 ${pad} ${dialog ? "pt-4 550:pt-6 900:pt-8 short:900:pt-6" : "pt-6 550:pt-9 1080:pt-11"}`}>
        {labelId && (
          <p id={labelId} className="pointer-events-none hidden text-[12px] font-medium uppercase tracking-[0.22em] text-lime-deep 900:block">
            Free consultation
          </p>
        )}
        <ol aria-label="Progress" className={`grid grid-cols-7 gap-1.5 ${labelId ? "900:mt-5" : ""}`}>
          {CONSULT_STEPS.map((s, i) => {
            const done = sent || i < step;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => flow.jump(i)}
                  disabled={locked || i > reached || i === step}
                  aria-current={i === step && !sent ? "step" : undefined}
                  aria-label={`${s.label}${s.optional ? " (optional)" : ""}${done ? " (done)" : ""}`}
                  className="group block w-full py-2 disabled:cursor-default enabled:cursor-pointer"
                >
                  <span
                    className={`block h-[4px] rounded-full transition-colors duration-500 ${
                      done ? "bg-lime group-enabled:group-hover:bg-lime-deep" : i === step ? "bg-charcoal" : "bg-charcoal/10"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ol>
        {!sent && (
          <div className="flex items-center justify-between text-[12px] uppercase tracking-[0.18em]">
            {step > 0 && !lead ? (
              <button
                type="button"
                onClick={() => flow.goTo(step - 1)}
                className={`-ml-1 flex cursor-pointer items-center gap-1.5 rounded-full px-1 py-1 text-muted transition-colors hover:text-charcoal ${RING}`}
              >
                <HiArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Back
              </button>
            ) : (
              <span />
            )}
            <span className="pointer-events-none text-muted">
              Step {step + 1} of {total}
              {current.optional && " · Optional"}
            </span>
          </div>
        )}
      </div>

      {/* in the dialog the foot's padding is the step's own, not the
          scrolling body's: the body's left a strip under the held Send bar
          where the step showed through (round 7, the user's screenshot) */}
      <div ref={bodyRef} className={`relative ${pad} ${dialog ? "min-h-0 flex-1 overflow-y-auto overscroll-contain" : "pb-6 550:pb-9 1080:pb-11"}`}>
        {sent ? (
          <Thanks sent={sent} Heading={Heading} onDone={onDone} doneLabel={doneLabel} className={dialog ? "pb-5 900:pb-8" : ""} />
        ) : (
          <div key={current.id} className={`step-in ${dialog ? "pb-5 900:pb-8" : ""}`} style={{ "--dx": `${direction * 18}px` }}>
            {current.id === "more" && <Received slot={answers.slot} />}
            <Heading className="pointer-events-none mt-3 text-balance text-[27px] font-light leading-[1.08] tracking-[-0.02em] 550:mt-4 550:text-[32px] 900:text-[36px] short:900:text-[30px]">
              {current.question}
            </Heading>
            <p className="pointer-events-none mt-2 text-[15px] leading-snug text-muted short:hidden">{current.lede}</p>
            <div className="mt-5 short:mt-4">{body}</div>
            {current.options && answers[current.id] && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => flow.goTo(step + 1)}
                  className={`cursor-pointer rounded-full px-2 py-1 text-[12px] uppercase tracking-[0.18em] text-lime-deep transition-colors hover:text-charcoal ${RING}`}
                >
                  Continue →
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {dialog && (
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-charcoal/10 bg-stone/50 px-5 py-3 550:px-8 900:px-10">
          <p className="pointer-events-none flex flex-wrap items-center gap-x-2.5 text-[13.5px] text-muted">
            Rather talk it through?
            <a href={phoneHref()} className="pointer-events-auto inline-flex items-center gap-1.5 text-[15px] font-medium tabular-nums text-charcoal hover:text-lime-deep">
              <HiOutlinePhone className="h-4 w-4 text-lime-deep" aria-hidden="true" />
              {phoneDisplay()}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
