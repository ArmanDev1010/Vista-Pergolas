import { NextResponse } from "next/server";
import { DELIVER, readLeadRef } from "@/lib/leads";
import { detailLines } from "@/data/consult";

// The request's optional seventh step: the answers picked, their own words,
// and the files they attached (already sent one by one to ./files), added to
// the request its sixth step sent (a valid `ref`, lib/leads). Only the
// questions and options of data/consult's DETAIL_QUESTIONS make it in. Not
// connected yet: with DELIVER off it's logged.
const clean = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const lead = readLeadRef(body.ref);
  if (!lead) return NextResponse.json({ error: "This request has expired. Please send it again." }, { status: 400 });

  const files = (Array.isArray(body.files) ? body.files : [])
    .slice(0, 12)
    .map((f) => ({ name: clean(f?.name, 120), url: clean(f?.url, 600) }))
    .filter((f) => f.name);
  const failed = (Array.isArray(body.failed) ? body.failed : []).slice(0, 12).map((name) => clean(name, 120)).filter(Boolean);
  const message = String(body.message ?? "").trim().slice(0, 5000);
  const lines = [
    ...detailLines(body.answers && typeof body.answers === "object" ? body.answers : {}),
    ...(files.length ? [`Files: ${files.map((f) => (/^https:\/\//.test(f.url) ? `${f.name} (${f.url})` : f.name)).join(", ")}`] : []),
    ...(failed.length ? [`Files that didn't go through: ${failed.join(", ")}`] : []),
    ...(message ? ["", message] : []),
  ];
  if (!lines.length) return NextResponse.json({ ok: true });

  if (!DELIVER) {
    console.log(`[consultation] delivery off; more about ${lead.name}'s request:\n${lines.join("\n")}`);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Delivery isn't set up." }, { status: 503 });
}
