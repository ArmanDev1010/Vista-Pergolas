"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HiOutlinePhone, HiOutlineEnvelope, HiOutlineMapPin, HiCheck } from "react-icons/hi2";
import { Heading, Label, WRAP } from "@/components/UI/parts";
import { BUSINESS, emailHref, phoneDisplay, phoneHref } from "@/data/business";
import { INTERESTS, PLACES, check, shapePhone } from "@/lib/fields";

const INPUT =
  "mt-2 block h-[52px] w-full rounded-[14px] border border-charcoal/15 bg-stone/60 px-4 text-[16px] text-ink outline-none transition-[border-color,box-shadow,background-color] placeholder:text-muted/70 focus:border-charcoal focus:bg-white focus:ring-4 focus:ring-lime/35 aria-[invalid=true]:border-red-700/70";
const LABEL = "text-[14px] font-medium text-charcoal";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  interests: [],
  place: "home",
  city: "",
  notes: "",
  sms: false,
  website: "",
};

// "Let's walk your space": the free consultation request. A link from a
// project ("Plan one like this") arrives with ?interest=<system> and
// starts with that one picked.
export default function Consultation() {
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | failed
  const [sentName, setSentName] = useState("");

  useEffect(() => {
    const pick = new URLSearchParams(window.location.search).get("interest");
    if (pick && INTERESTS.some((i) => i.slug === pick)) setV((o) => ({ ...o, interests: [pick] }));
  }, []);

  const set = (k) => (e) => {
    const value = k === "phone" ? shapePhone(e.target.value) : e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setV((o) => ({ ...o, [k]: value }));
    if (errors[k]) setErrors((o) => ({ ...o, [k]: undefined }));
  };

  const toggle = (slug) =>
    setV((o) => ({
      ...o,
      interests: o.interests.includes(slug) ? o.interests.filter((s) => s !== slug) : [...o.interests, slug],
    }));

  async function submit(e) {
    e.preventDefault();
    const found = check(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const el = document.getElementById(`c-${first}`);
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      el?.focus({ preventScroll: true });
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || "failed");
      }
      setSentName(v.firstName.trim());
      setState("sent");
      setV(EMPTY);
    } catch {
      setState("failed");
    }
  }

  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={`c-${k}`} className={LABEL}>
        {label}
      </label>
      <input
        id={`c-${k}`}
        name={k}
        value={v[k]}
        onChange={set(k)}
        aria-invalid={errors[k] ? "true" : undefined}
        aria-describedby={errors[k] ? `c-${k}-error` : undefined}
        className={INPUT}
        {...props}
      />
      {errors[k] && (
        <p id={`c-${k}-error`} className="mt-1.5 text-[13.5px] text-red-800">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <section id="consultation" className="relative overflow-hidden bg-mist py-24 700:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 flex rotate-[-28deg] flex-col gap-6 opacity-[0.35]">
        {Array.from({ length: 10 }, (_, k) => (
          <span key={k} className="block h-5 w-[900px] rounded-full bg-white" />
        ))}
      </div>

      <div className={`${WRAP} relative grid gap-12 1080:grid-cols-[0.95fr_1.25fr] 1080:gap-16`}>
        <div>
          <Label>Free consultation</Label>
          <Heading className="mt-5" em="space.">
            Let&apos;s walk your
          </Heading>
          <p className="pointer-events-none mt-6 max-w-[440px] text-[17px] leading-relaxed text-charcoal/75 700:text-[18px]">
            We&apos;ll come out, see how you use the space, and recommend the best solution for you. The consultation
            is free.
          </p>

          <ul className="mt-10 flex flex-col gap-3">
            <ContactLine href={phoneHref()} Icon={HiOutlinePhone} label="Call" value={phoneDisplay()} />
            <ContactLine href={emailHref()} Icon={HiOutlineEnvelope} label="Email" value={BUSINESS.email} />
            <ContactLine
              href={BUSINESS.mapsUrl}
              Icon={HiOutlineMapPin}
              label="Location"
              value={`${BUSINESS.address.city}, ${BUSINESS.address.region}`}
              external
            />
          </ul>

          <div className="relative mt-10 hidden aspect-[16/11] overflow-hidden rounded-[22px] 1080:block">
            <Image
              src="/images/projects/white-louvered-pool/1.jpg"
              alt="From above: a white louvered cover across the back of a house, over the deck beside a pool"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-40px_rgb(27_28_25/0.35)] 550:p-9 1080:p-11">
          {state === "sent" ? (
            <div className="fade-in flex min-h-[520px] flex-col items-start justify-center" role="status">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-lime text-charcoal">
                <HiCheck className="h-8 w-8" aria-hidden="true" />
              </span>
              <h3 className="mt-8 text-[clamp(32px,4vw,48px)] font-light leading-tight tracking-[-0.02em]">
                Thank you{sentName ? `, ${sentName}` : ""}. <em className="font-serif italic">We&apos;ve got it.</em>
              </h3>
              <p className="mt-4 max-w-[460px] text-[17px] leading-relaxed text-muted">
                Someone from our team will reach out to set up your free consultation. Rather not wait? Call us at{" "}
                <a href={phoneHref()} className="font-medium text-charcoal underline decoration-lime decoration-2 underline-offset-4">
                  {phoneDisplay()}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setState("idle")}
                className="mt-8 text-[15px] font-medium text-lime-deep underline decoration-2 underline-offset-4 hover:text-charcoal"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="pointer-events-none text-[13px] uppercase tracking-[0.2em] text-muted">Request a consultation</p>
              <div className="mt-6 grid gap-5 550:grid-cols-2">
                {field("firstName", "First name", { autoComplete: "given-name" })}
                {field("lastName", "Last name", { autoComplete: "family-name" })}
                {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email" })}
                {field("phone", "Phone", { type: "tel", autoComplete: "tel-national", inputMode: "tel", placeholder: "(818) 555-0123" })}
              </div>

              <fieldset className="mt-7">
                <legend className={LABEL}>What are you thinking about?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {INTERESTS.map((it) => {
                    const on = v.interests.includes(it.slug);
                    return (
                      <button
                        key={it.slug}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(it.slug)}
                        className={`flex h-11 items-center gap-2 rounded-full border px-4 text-[15px] transition-colors ${
                          on ? "border-charcoal bg-charcoal text-white" : "border-charcoal/15 hover:border-charcoal"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`grid h-4 w-4 place-items-center rounded-full transition-colors ${on ? "bg-lime text-charcoal" : "border border-charcoal/30"}`}
                        >
                          {on && <HiCheck className="h-3 w-3" />}
                        </span>
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-7 grid gap-5 550:grid-cols-2">
                <fieldset>
                  <legend className={LABEL}>It&apos;s for</legend>
                  <div className="mt-2 grid h-[52px] grid-cols-2 rounded-[14px] bg-stone p-1">
                    {PLACES.map((p) => (
                      <label
                        key={p.slug}
                        className={`grid cursor-pointer place-items-center rounded-[10px] text-[15px] transition-colors has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-lime/40 ${
                          v.place === p.slug ? "bg-white font-medium shadow-sm" : "text-muted hover:text-charcoal"
                        }`}
                      >
                        <input type="radio" name="place" value={p.slug} checked={v.place === p.slug} onChange={set("place")} className="sr-only" />
                        {p.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {field("city", "City or ZIP (optional)", { autoComplete: "address-level2" })}
              </div>

              <div className="mt-5">
                <label htmlFor="c-notes" className={LABEL}>
                  Anything else? (optional)
                </label>
                <textarea
                  id="c-notes"
                  name="notes"
                  rows={3}
                  value={v.notes}
                  onChange={set("notes")}
                  placeholder="The size of the space, what you'd like to do there…"
                  className={`${INPUT} h-auto resize-y py-3 leading-relaxed`}
                />
              </div>

              {/* For bots: a real visitor never sees it. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" name="website" value={v.website} onChange={set("website")} />
                </label>
              </div>

              <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-[14px] border border-charcoal/10 p-4 has-[:checked]:border-lime has-[:checked]:bg-mist/60">
                <input type="checkbox" checked={v.sms} onChange={set("sms")} className="mt-0.5 h-5 w-5 shrink-0 accent-[#303030]" />
                <span className="text-[14px] leading-relaxed text-muted">
                  <span className="block text-[15px] font-medium text-charcoal">Text me about my request.</span>
                  Optional. Message and data rates may apply; reply STOP to opt out.
                </span>
              </label>

              <button
                type="submit"
                disabled={state === "sending"}
                className="group mt-8 flex h-14 w-full items-center justify-between rounded-full bg-charcoal pl-7 pr-2 text-[16px] font-medium text-white transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50 disabled:opacity-70"
              >
                {state === "sending" ? "Sending…" : "Request my free consultation"}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-charcoal transition-transform duration-500 group-hover:translate-x-0.5">
                  <HiCheck className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
              {state === "failed" && (
                <p role="alert" className="mt-4 text-[14.5px] text-red-800">
                  That didn&apos;t go through. Please try again, or call us at{" "}
                  <a href={phoneHref()} className="font-medium underline">
                    {phoneDisplay()}
                  </a>
                  .
                </p>
              )}
              <p className="pointer-events-none mt-4 text-[13px] leading-relaxed text-muted">
                We only use your details to get back to you about your project.
              </p>
            </form>
          )}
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
