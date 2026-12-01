import { HiArrowUpRight, HiStar } from "react-icons/hi2";
import GoogleG from "@/components/UI/GoogleG";
import { Label, WRAP } from "@/components/UI/parts";
import { BUSINESS } from "@/data/business";
import { TESTIMONIALS } from "@/data/testimonials";

// On a phone a row's copy is at least this wide, repeating the reviews if
// need be, so the loop never shows a gap (LeTara's numbers).
const ROW_ITEM = 296; // a card's 284px and the 12px after it
const ROW_MIN = 720;

function Stars({ className = "" }) {
  return (
    <span className={`flex text-lime ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, k) => (
        <HiStar key={k} className="h-4 w-4" />
      ))}
    </span>
  );
}

// One review: stars, Google's G and the month, the words, who wrote it.
// `compact` (the phone's rows) is smaller and cuts a long one to five lines.
function ReviewCard({ review, compact }) {
  return (
    <figure className={`flex h-full flex-col rounded-[22px] border border-white/10 bg-[#24251f] ${compact ? "p-5" : "p-6 1280:p-7"}`}>
      <div className="flex items-center justify-between gap-3">
        <Stars />
        <span className="flex items-center gap-2 text-[12.5px] text-white/45">
          <GoogleG className="h-3.5 w-3.5" />
          {review.date}
        </span>
      </div>
      <span className="sr-only">5 out of 5 stars.</span>
      <blockquote className={`mt-4 flex-1 leading-relaxed text-white/85 ${compact ? "line-clamp-5 text-[14.5px]" : "text-[16px]"}`}>
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className={`flex items-center gap-3 border-t border-white/10 ${compact ? "mt-4 pt-4" : "mt-5 pt-5"}`}>
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime text-[15px] font-medium text-charcoal">
          {review.name[0]}
        </span>
        <span>
          <span className="block text-[15px]">{review.name}</span>
          <span className="block text-[13px] text-white/50">{review.project}</span>
        </span>
      </figcaption>
    </figure>
  );
}

// A run of reviews written out twice and moved by a CSS animation one copy's
// length, so it never ends (globals.css, .review-run; the compositor runs
// it). The space after each card is its own padding, so a copy is exactly
// half the run. `hidden`: the whole run is a repeat, so screen readers skip it.
function Run({ reviews, run, time, repeat = 1, compact, hidden, className }) {
  const copy = Array.from({ length: repeat }, () => reviews).flat();
  return (
    <div style={{ "--run": run, "--time": `${time}s` }} className={`review-run ${className}`} aria-hidden={hidden || undefined}>
      {[0, 1].map((half) =>
        copy.map((review, i) => (
          <div key={`${half}-${i}-${review.name}`} aria-hidden={(!hidden && (half === 1 || i >= reviews.length)) || undefined} className="review-item">
            <ReviewCard review={review} compact={compact} />
          </div>
        ))
      )}
    </div>
  );
}

// What clients say, from Vista's Google reviews (data/testimonials.js). The
// heading and the Google rating on the left (kept: the user liked them).
// Round 5, the user wanted them like LeTara's, in view without scrolling
// the page: the reviews drift in two columns, one up and one down at its
// own pace, in a window no taller than the screen that fades them in and
// out at its top and bottom; on a phone, two rows slide across the whole
// width, one each way. Nothing to press and no stopping (LeTara's, the
// user's call there); Reduce Motion runs them at half speed. No review
// schema: they're Google's.
export default function Testimonials() {
  const { reviews } = BUSINESS;
  const n = TESTIMONIALS.length;
  const shift = (k) => [...TESTIMONIALS.slice(k % n), ...TESTIMONIALS.slice(0, k % n)];
  const repeat = Math.max(1, Math.ceil(ROW_MIN / (n * ROW_ITEM)));
  const column = "flex flex-col [&>.review-item]:pb-4";
  const row = "flex w-max [&>.review-item]:w-[284px] [&>.review-item]:pr-3";

  return (
    <section id="reviews" className="relative isolate overflow-hidden bg-night py-24 text-white 700:py-28">
      <div className={`${WRAP} grid grid-cols-[minmax(0,1fr)] gap-12 1080:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] 1080:items-center 1080:gap-16`}>
        <div>
          <Label tone="dark">Client reviews</Label>
          <h2 className="pointer-events-none mt-5 text-balance text-[clamp(36px,4.6vw,60px)] font-light leading-[1.04] tracking-[-0.025em]">
            Loved by the people who sit <em className="font-serif font-normal italic text-lime">under them.</em>
          </h2>

          <a
            href={reviews.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 flex max-w-[400px] flex-col gap-4 rounded-[24px] border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-lime/40 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime/50"
          >
            <span className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white">
                <GoogleG className="h-6 w-6" />
              </span>
              <span>
                <span className="flex items-center gap-3">
                  <span className="text-[34px] font-light leading-none tabular-nums">{reviews.rating.toFixed(1)}</span>
                  <Stars />
                </span>
                <span className="mt-1 block text-[14px] text-white/60">from {reviews.count} reviews on Google</span>
              </span>
            </span>
            <span className="flex items-center gap-2 border-t border-white/10 pt-4 text-[14.5px] text-lime">
              Read them all on Google
              <HiArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* from 700px: two drifting columns in a window that fits the screen */}
        <div className="pointer-events-none relative grid h-[clamp(460px,calc(100*var(--vh)-200px),640px)] grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)] max-700:hidden">
          <Run reviews={TESTIMONIALS} run="review-up" time={n * 9.2} className={column} />
          <Run reviews={shift(Math.ceil(n / 2))} run="review-down" time={n * 10.8} hidden className={column} />
        </div>
      </div>

      {/* a phone: two rows across the whole width, one each way */}
      <div className="pointer-events-none mt-12 grid gap-3 700:hidden">
        <Run reviews={TESTIMONIALS} run="review-left" time={n * repeat * 9.2} repeat={repeat} compact className={row} />
        <Run reviews={shift(Math.floor(n / 2))} run="review-right" time={n * repeat * 10.4} repeat={repeat} compact hidden className={row} />
      </div>
    </section>
  );
}
