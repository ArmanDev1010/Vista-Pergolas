import { NextResponse } from "next/server";
import { DELIVER, readLeadRef } from "@/lib/leads";

// One file attached in the request's seventh step (a photo, made smaller in
// the browser, or a PDF), for the request its sixth sent (a valid `ref`,
// lib/leads). One file a request: the host takes at most 4.5 MB a request.
// Not connected yet: with DELIVER off it's checked and logged; once
// connected, it goes to Vista's GoHighLevel media (or by email) and the reply
// carries its `url` for the details (./details), as LeTara's does.
const MAX_BYTES = 4.4 * 1024 * 1024;
const TYPES = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);

export async function POST(req) {
  const form = await req.formData().catch(() => null);
  const lead = readLeadRef(form?.get("ref"));
  if (!lead) return NextResponse.json({ error: "This request has expired. Please send it again." }, { status: 400 });
  const file = form.get("file");
  if (!file || typeof file === "string" || !TYPES.has(file.type) || file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Photos (JPG or PNG) or PDFs up to 4 MB." }, { status: 400 });
  }

  if (!DELIVER) {
    console.log(`[consultation] delivery off; a file for ${lead.name}'s request: ${file.name}, ${Math.round(file.size / 1024)} KB`);
    return NextResponse.json({ ok: true, url: null });
  }

  return NextResponse.json({ error: "Delivery isn't set up." }, { status: 503 });
}
