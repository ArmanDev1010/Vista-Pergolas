"use client";

import { useEffect, useRef, useState } from "react";
import { CONSULT_STEPS, SIZE_OPTIONS, STRUCTURE_OPTIONS, SYSTEM_OPTIONS, optionTitle } from "@/data/consult";
import { check, checkAddress, shapePhone } from "@/lib/fields";

export const EMPTY = {
  system: null,
  structure: null,
  size: null,
  place: "home",
  street: "",
  city: "",
  zip: "",
  slot: null,
  name: "",
  phone: "",
  email: "",
  sms: false,
  website: "",
};

const ADVANCE_DELAY = 280; // long enough to see the pick land
const MORE = CONSULT_STEPS.findIndex((s) => s.id === "more");

// The answers as words, for the build's chips and the thank-you.
export function describe(a) {
  const size = SIZE_OPTIONS.find((o) => o.slug === a.size);
  return {
    system: a.system && optionTitle(SYSTEM_OPTIONS, a.system),
    structure: a.structure && optionTitle(STRUCTURE_OPTIONS, a.structure),
    size: size && (size.slug === "not-sure" ? "Size to measure" : size.hint),
  };
}

export function modelLabel(a) {
  const d = describe(a);
  if (!d.system) return "An empty patio, waiting for a pergola";
  return [d.system, d.structure, d.size].filter(Boolean).join(", ");
}

// The consultation request's state and moves, shared by the dialog
// (Consult/ConsultDialog) and the homepage's own section (Home/Consultation),
// each with its own: the answers, the step, how far they've got, the fields'
// problems, sending, and what was sent. The sixth step sends the request
// (`lead`, with its reference from the server) and moves on to the seventh,
// optional (Consult/DetailsStep), whose end (`finish`) opens the thank-you
// (`sent`); from then on the steps before it are locked. `idPrefix` keeps
// the two from sharing field ids while the dialog is open over the section.
export function useConsultFlow({ idPrefix }) {
  const [answers, setAnswers] = useState(EMPTY);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [direction, setDirection] = useState(1);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | failed
  const [lead, setLead] = useState(null); // the request, once in: { ref }
  const [sent, setSent] = useState(null); // the thank-you: { firstName, slot, answers, files, failed }
  const advanceTimer = useRef(null);
  const stepRef = useRef(0);
  stepRef.current = step;

  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  const locked = Boolean(lead || sent);
  const current = CONSULT_STEPS[step];
  const fieldId = (key) => `${idPrefix}-${key}`;

  const goTo = (index) => {
    clearTimeout(advanceTimer.current);
    setDirection(index >= stepRef.current ? 1 : -1);
    setErrors({});
    setStep(index);
    setReached((r) => Math.max(r, index));
  };
  // a pick shows, then moves on
  const pick = (key, value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    clearTimeout(advanceTimer.current);
    advanceTimer.current = setTimeout(() => goTo(stepRef.current + 1), ADVANCE_DELAY);
  };
  const set = (key) => (event) => {
    const value = key === "phone" ? shapePhone(event.target.value) : event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setAnswers((a) => ({ ...a, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const focusFirst = (found) => {
    const first = Object.keys(found)[0];
    const el = first && document.getElementById(fieldId(first));
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    el.focus({ preventScroll: true });
  };
  // a step left forward checks its fields first
  const canLeave = (index) => {
    const found = current.id === "where" && index > step ? checkAddress(answers) : {};
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirst(found);
      return false;
    }
    return true;
  };
  const jump = (index) => {
    if (locked || index === step || index > reached) return;
    if (canLeave(index)) goTo(index);
  };
  // "Plan one like this" on a project: its cover and structure, picked
  const preset = ({ system, structure }) => {
    if (!system || locked) return;
    const next = structure ? 2 : 1;
    setAnswers((a) => ({ ...a, system, ...(structure && { structure }) }));
    setStep((s) => Math.max(s, next));
    setReached((r) => Math.max(r, next));
  };
  const reset = () => {
    clearTimeout(advanceTimer.current);
    setSent(null);
    setLead(null);
    setAnswers(EMPTY);
    setErrors({});
    setStatus("idle");
    setDirection(1);
    setStep(0);
    setReached(0);
  };

  async function submit(event) {
    event.preventDefault();
    const wrongAddress = checkAddress(answers);
    if (Object.keys(wrongAddress).length) {
      goTo(CONSULT_STEPS.findIndex((s) => s.id === "where"));
      setErrors(wrongAddress);
      return;
    }
    const found = check(answers);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirst(found);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
          focusFirst(data.errors);
        }
        throw new Error(data.error || "failed");
      }
      setLead({ ref: data.ref ?? null });
      setStatus("idle");
      goTo(MORE);
    } catch {
      setStatus("failed");
    }
  }

  // the seventh step sent or skipped: the thank-you, with the files that went
  const finish = ({ files = 0, failed = [] } = {}) => {
    setSent({ firstName: answers.name.trim().split(/\s+/)[0], slot: answers.slot, answers, files, failed });
  };

  return { answers, step, reached, direction, errors, status, lead, sent, locked, current, fieldId, goTo, pick, set, canLeave, jump, preset, reset, submit, finish };
}
