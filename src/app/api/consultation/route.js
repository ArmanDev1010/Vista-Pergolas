import { NextResponse } from "next/server";
import { INTERESTS, PLACES, check, digitsOf } from "@/lib/fields";

// The consultation request. Delivery isn't connected yet (Vista's
// GoHighLevel, or email): with DELIVER off, a request is checked as usual
// and written to the server's log, and the visitor sees the thank-you.
const DELIVER = false;

const cut = (v, n) => String(v || "").trim().slice(0, n);

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  // The honeypot: only bots fill it. Answer as if it went through.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = check(body);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the form.", errors }, { status: 400 });

  const lead = {
    firstName: cut(body.firstName, 80),
    lastName: cut(body.lastName, 80),
    email: cut(body.email, 160),
    phone: digitsOf(body.phone),
    interests: (Array.isArray(body.interests) ? body.interests : []).filter((s) => INTERESTS.some((i) => i.slug === s)),
    place: PLACES.some((p) => p.slug === body.place) ? body.place : "home",
    city: cut(body.city, 120),
    notes: cut(body.notes, 2000),
    sms: body.sms === true,
    at: new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" }),
  };

  if (!DELIVER) {
    console.log("[consultation] delivery off; request:", lead);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Delivery isn't set up." }, { status: 503 });
}
