import Link from "next/link";
import { BUSINESS } from "@/data/business";
import { legalHref } from "@/data/legal";

// The legal pages open in a new tab from the form, so following a link
// doesn't throw away a half-finished request. (The pages aren't written yet:
// data/legal.)
function LegalLink({ slug, children }) {
  return (
    <Link href={legalHref(slug)} target="_blank" rel="noopener noreferrer" className="pointer-events-auto underline decoration-charcoal/30 underline-offset-2 hover:text-charcoal hover:decoration-charcoal">
      {children}
    </Link>
  );
}

// The text-message opt-in (round 7, the user: its line was too thin, now
// LeTara's wording): unchecked and optional (the request goes either way),
// naming who texts, about what, how often, the cost and how to stop, as the
// carriers' A2P 10DLC rules ask. The API route stamps when it was given.
// Keep the wording in step with the SMS Terms and the Privacy Policy once
// they're written.
export function SmsConsent({ checked, onChange }) {
  return (
    <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-[14px] border border-charcoal/10 p-3.5 transition-colors hover:border-charcoal/25 has-[:checked]:border-lime has-[:checked]:bg-mist/60">
      <input type="checkbox" checked={checked} onChange={onChange} className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#303030]" />
      <span className="text-[12.5px] leading-relaxed text-muted">
        <span className="mb-1 block text-[15px] font-medium leading-snug text-charcoal">Text me about my request.</span>I agree to receive text messages from{" "}
        {BUSINESS.name} at the number above about my consultation, scheduling and project updates, which may be sent using automated
        technology. Consent is not a condition of purchase. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP
        for help. See our <LegalLink slug="sms-terms">SMS Terms</LegalLink> and <LegalLink slug="privacy-policy">Privacy Policy</LegalLink>.
      </span>
    </label>
  );
}

// The line under the send button: agreeing to the Terms by sending, and
// where the Privacy Policy is.
export function FormLegalNote({ className = "" }) {
  return (
    <p className={`pointer-events-none text-[12.5px] leading-relaxed text-muted ${className}`}>
      By booking, you agree to our <LegalLink slug="terms-of-service">Terms of Service</LegalLink> and{" "}
      <LegalLink slug="privacy-policy">Privacy Policy</LegalLink>. We only use your details to get back to you about your project.
    </p>
  );
}
