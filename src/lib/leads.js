import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// The consultation request's delivery (server only). Not connected yet
// (Vista's GoHighLevel, or email): with DELIVER off, each part is checked as
// usual and written to the server's log, and the visitor goes on as if sent.
export const DELIVER = false;

// The request comes in two parts (round 7, LeTara's way): the request itself
// at the sixth step, so it's in even if they stop there, then the optional
// seventh's answers and files. The first reply carries this reference, and
// the second part must bring it back: it names the request, is signed with a
// key only the server has, and lasts a day, so the files and details routes
// add only to a request the form itself made. (LeTara's lib/leadRef.)
const LIFETIME_MS = 24 * 60 * 60 * 1000;

// The signing key, made from a server secret once there is one; while
// nothing is delivered, a fixed key.
const key = () =>
  createHash("sha256")
    .update(`vista-lead-ref:${process.env.GHL_TOKEN || process.env.EMAIL_PASS || "not-delivering"}`)
    .digest();

const sign = (body) => createHmac("sha256", key()).update(body).digest("base64url");

// { name, phone, email } -> "<body>.<signature>"
export function createLeadRef(lead) {
  const body = Buffer.from(JSON.stringify({ ...lead, at: Date.now() })).toString("base64url");
  return `${body}.${sign(body)}`;
}

// The request a reference names, or null if it's forged, mangled or too old.
export function readLeadRef(ref) {
  if (typeof ref !== "string" || ref.length > 2000) return null;
  const [body, signature] = ref.split(".");
  if (!body || !signature) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const lead = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return Date.now() - lead.at < LIFETIME_MS ? lead : null;
  } catch {
    return null;
  }
}
