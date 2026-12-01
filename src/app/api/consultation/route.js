import { NextResponse } from "next/server";
import { check, checkAddress, digitsOf } from "@/lib/fields";
import { DELIVER, createLeadRef } from "@/lib/leads";
import { PLACE_OPTIONS, SIZE_OPTIONS, STRUCTURE_OPTIONS, SYSTEM_OPTIONS } from "@/data/consult";
import { validSlot, visitSentence } from "@/lib/visitTimes";

// The free consultation request (the dialog and the homepage's section
// send the same six steps: the build, the address, a visit time, the
// contact). Its reply carries `ref`, which the optional seventh step's
// photos and answers bring back (./files, ./details; lib/leads). Delivery
// isn't connected yet (Vista's GoHighLevel, or email): with DELIVER off, a
// request is checked as usual and written to the server's log, and the
// visitor goes on to the seventh step.
const cut = (v, n) => String(v || "").trim().slice(0, n);
const oneOf = (list, v) => (list.some((o) => o.slug === v) ? v : null);

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // The honeypot: only bots fill it. Answer as if it went through.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = { ...check(body), ...checkAddress(body) };
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the form.", errors }, { status: 400 });

  const at = new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" });
  const lead = {
    name: cut(body.name, 120),
    email: cut(body.email, 160),
    phone: digitsOf(body.phone),
    place: oneOf(PLACE_OPTIONS, body.place) ?? "home",
    // the text-message opt-in, and when it was given
    sms: body.sms === true ? `agreed ${at}` : "no",
    system: oneOf(SYSTEM_OPTIONS, body.system),
    structure: oneOf(STRUCTURE_OPTIONS, body.structure),
    size: oneOf(SIZE_OPTIONS, body.size),
    street: cut(body.street, 160),
    city: cut(body.city, 80),
    zip: cut(body.zip, 10),
    // a real, upcoming time, or a call to set one
    visit: validSlot(body.slot) ? visitSentence(body.slot) : "call to set a time",
    at,
  };
  const ref = createLeadRef({ name: lead.name, phone: lead.phone, email: lead.email });

  if (!DELIVER) {
    console.log("[consultation] delivery off; request:", lead);
    return NextResponse.json({ ok: true, ref });
  }

  return NextResponse.json({ error: "Delivery isn't set up." }, { status: 503 });
}
