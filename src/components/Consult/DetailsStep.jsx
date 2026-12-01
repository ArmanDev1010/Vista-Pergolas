"use client";

import { useEffect, useRef, useState } from "react";
import { HiArrowPath, HiCheck, HiChevronDown, HiOutlineDocumentText, HiOutlinePhoto, HiXMark } from "react-icons/hi2";
import { PillButton } from "@/components/UI/parts";
import { ActionBar, INPUT, LABEL, RING } from "@/components/Consult/formBits";
import { ATTACH, DETAIL_QUESTIONS } from "@/data/consult";
import { phoneDisplay } from "@/data/business";
import { shrinkImage } from "@/lib/shrinkImage";
import { visitSentence } from "@/lib/visitTimes";

const kb = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

// Over the seventh step's question: the request is in, and when the visit is.
export function Received({ slot }) {
  const booked = slot && slot !== "later";
  return (
    <div className="pointer-events-none mt-3 flex items-start gap-3 rounded-[16px] bg-mist/70 p-3.5 550:mt-4">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime text-charcoal">
        <HiCheck className="h-4 w-4" aria-hidden="true" />
      </span>
      <p className="text-[14px] leading-snug text-charcoal/80">
        <strong className="font-medium text-charcoal">Request received.</strong>{" "}
        {booked ? (
          <>
            Your free consultation: {visitSentence(slot)}. Someone from our team will call to confirm it.
          </>
        ) : (
          "Someone from our team will call you to set a time for your free consultation."
        )}
      </p>
    </div>
  );
}

// One question as a dropdown (LeTara's: rows of chips looked disorganized
// there): its answer so far, opening its options over what's below. One
// answer closes it as it's picked; several (`many`) are ticked and it stays
// open. A click elsewhere or Escape closes it (DetailsStep), one open at a
// time.
function Dropdown({ id, question, value, onChange, open, onOpen }) {
  const many = Boolean(question.many);
  const options = question.many ?? question.one;
  const picked = [].concat(value ?? []);
  const toggle = (option) => {
    if (!many) {
      onChange(picked[0] === option ? undefined : option);
      onOpen(false);
      return;
    }
    onChange(picked.includes(option) ? picked.filter((o) => o !== option) : [...picked, option]);
  };
  return (
    <div className="relative" data-dropdown={question.id}>
      <p id={`${id}-label`} className={`pointer-events-none ${LABEL}`}>
        {question.label}
      </p>
      <button
        type="button"
        onClick={() => onOpen(!open)}
        aria-expanded={open}
        aria-controls={`${id}-options`}
        aria-labelledby={`${id}-label ${id}-value`}
        className={`mt-1.5 flex h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border px-4 text-left transition-[border-color,background-color] ${RING} ${
          open ? "border-charcoal bg-white" : picked.length ? "border-lime-deep/50 bg-mist/50" : "border-charcoal/15 bg-stone/60 hover:border-charcoal/40"
        }`}
      >
        <span id={`${id}-value`} className={`truncate text-[16px] ${picked.length ? "text-ink" : "text-muted/70"}`}>
          {picked.length ? picked.join(", ") : many ? "Pick any" : "Choose one"}
        </span>
        <HiChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 text-charcoal/60 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          id={`${id}-options`}
          role="group"
          aria-labelledby={`${id}-label`}
          className="fade-in absolute inset-x-0 top-full z-30 mt-1.5 rounded-[16px] border border-charcoal/10 bg-white p-1.5 shadow-[0_24px_50px_-18px_rgb(27_28_25/0.45)]"
        >
          {options.map((option) => {
            const on = picked.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggle(option)}
                aria-pressed={on}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-[10px] px-3 py-2.5 text-left text-[15px] transition-colors ${RING} ${
                  on ? "bg-mist/70 text-charcoal" : "text-charcoal/85 hover:bg-stone"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-[18px] w-[18px] shrink-0 place-items-center border ${many ? "rounded-[5px]" : "rounded-full"} ${
                    on ? "border-lime bg-lime text-charcoal" : "border-charcoal/25"
                  }`}
                >
                  {on && <HiCheck className="h-3 w-3" />}
                </span>
                {option}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// A file in the list: its picture (or a PDF mark), name and size, and how
// its sending is going; removable until it's sent.
function FileRow({ item, onRemove, busy }) {
  return (
    <li className="flex items-center gap-3 rounded-[14px] border border-charcoal/10 bg-white p-2 pr-2.5">
      <span className="pointer-events-none grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-stone text-lime-deep">
        {item.preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.preview} alt="" className="h-full w-full object-cover" />
        ) : (
          <HiOutlineDocumentText aria-hidden="true" className="h-6 w-6" />
        )}
      </span>
      <span className="pointer-events-none min-w-0 flex-1">
        <span className="block truncate text-[14px] text-charcoal">{item.file.name}</span>
        <span className={`block text-[12.5px] ${item.status === "failed" ? "text-red-800" : "text-muted"}`}>
          {item.status === "failed" ? "Didn't go through" : item.status === "sent" ? "Sent" : kb(item.file.size)}
        </span>
      </span>
      {item.status === "sending" ? (
        <HiArrowPath aria-label="Sending" className="mr-1.5 h-[18px] w-[18px] shrink-0 animate-spin text-lime-deep" />
      ) : item.status === "sent" ? (
        <HiCheck aria-label="Sent" className="mr-1.5 h-[18px] w-[18px] shrink-0 text-lime-deep" />
      ) : (
        !busy && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${item.file.name}`}
            className={`grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full text-charcoal/50 transition-colors hover:bg-stone hover:text-charcoal ${RING}`}
          >
            <HiXMark className="h-4 w-4" />
          </button>
        )
      )}
    </li>
  );
}

// The request's seventh step, optional (round 7, the user: LeTara's "Tell
// us more"), shown once the sixth has sent the request: photos of the space
// or plans to attach (first, as on LeTara's), a few questions answered from
// dropdowns (data/consult DETAIL_QUESTIONS), and their own words (the
// "Anything else?" the sixth step had). "Send details" sends each file on
// its own (photos made smaller first, lib/shrinkImage), then the answers,
// to the request the sixth step made (`flow.lead.ref`); "Skip, I'm done"
// goes without. Either way the thank-you opens (`flow.finish`).
export default function DetailsStep({ flow }) {
  const ref = flow.lead?.ref;
  const [answers, setAnswers] = useState({});
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState([]);
  const [problems, setProblems] = useState([]); // with the files just added
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(null); // the open dropdown (its question's id)
  const [dragging, setDragging] = useState(false);
  const previews = useRef([]);

  // the pictures' object URLs go when the step does
  useEffect(() => () => previews.current.forEach((url) => URL.revokeObjectURL(url)), []);

  // an open dropdown closes on a click outside it, or Escape (which then
  // doesn't close the dialog)
  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!event.target.closest?.(`[data-dropdown="${open}"]`)) setOpen(null);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      setOpen(null);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape, true);
    };
  }, [open]);

  const update = (id, change) => setFiles((list) => list.map((f) => (f.id === id ? { ...f, ...change } : f)));

  const add = async (picked) => {
    const found = [];
    const room = ATTACH.max - files.length;
    if (picked.length > room) found.push(`Up to ${ATTACH.max} files, please.`);
    const added = [];
    for (const original of picked.slice(0, Math.max(0, room))) {
      const pdf = original.type === "application/pdf";
      if (!pdf && !original.type.startsWith("image/")) {
        found.push(`${original.name} isn't a photo or a PDF.`);
        continue;
      }
      let file = pdf ? original : await shrinkImage(original);
      // a photo the browser can't open (HEIC outside Safari): as it is, if
      // it's a JPEG or PNG small enough to send
      if (!file && /^image\/(jpeg|png)$/.test(original.type) && original.size <= ATTACH.maxBytes) file = original;
      if (!file) {
        found.push(`${original.name} couldn't be opened. Please attach it as a JPG or PNG.`);
        continue;
      }
      if (file.size > ATTACH.maxBytes) {
        found.push(`${original.name} is over 4 MB. Email it to us, or bring it to the visit.`);
        continue;
      }
      const preview = pdf ? null : URL.createObjectURL(file);
      if (preview) previews.current.push(preview);
      added.push({ id: `${Date.now()}-${Math.random()}`, file, preview, status: "ready" });
    }
    setProblems(found);
    setFiles((list) => [...list, ...added]);
  };

  const remove = (item) => {
    if (item.preview) URL.revokeObjectURL(item.preview);
    setFiles((list) => list.filter((f) => f.id !== item.id));
  };

  const send = async () => {
    setBusy(true);
    setFailed(false);
    setOpen(null);
    const uploaded = files.filter((f) => f.status === "sent").map((f) => ({ name: f.file.name, url: f.url }));
    const missed = [];
    const toSend = files.filter((f) => f.status !== "sent");
    for (const [i, item] of toSend.entries()) {
      setProgress(`Sending file ${i + 1} of ${toSend.length}…`);
      update(item.id, { status: "sending" });
      try {
        const body = new FormData();
        body.append("ref", ref);
        body.append("file", item.file, item.file.name);
        const res = await fetch("/api/consultation/files", { method: "POST", body });
        if (!res.ok) throw new Error(String(res.status));
        const { url = null } = await res.json();
        uploaded.push({ name: item.file.name, url });
        update(item.id, { status: "sent", url });
      } catch {
        missed.push(item.file.name);
        update(item.id, { status: "failed" });
      }
    }
    setProgress("Sending…");
    try {
      const res = await fetch("/api/consultation/details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ref, answers, message, files: uploaded, failed: missed }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      setBusy(false);
      setProgress(null);
      setFailed(true);
      return;
    }
    setBusy(false);
    setProgress(null);
    flow.finish({ files: uploaded.length, failed: missed });
  };

  const answered = Object.values(answers).some((v) => [].concat(v ?? []).length) || message.trim() || files.length;

  return (
    <div className="@container">
      {/* photos or plans first (LeTara's order), then the questions, then
          their own words */}
      <div>
        <p className={`pointer-events-none ${LABEL}`}>Photos or plans</p>
        {files.length < ATTACH.max && !busy && (
          <label
            data-drag={dragging}
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              add([...event.dataTransfer.files]);
            }}
            className="mt-1.5 flex cursor-pointer items-center gap-4 rounded-[18px] border-2 border-dashed border-charcoal/15 bg-stone/40 p-3.5 transition-colors hover:border-lime-deep/60 hover:bg-mist/40 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-lime/45 data-[drag=true]:border-lime-deep data-[drag=true]:bg-mist/70"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-white text-lime-deep shadow-[0_6px_16px_-10px_rgb(27_28_25/0.4)]">
              <HiOutlinePhoto className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[15.5px] font-medium leading-snug text-charcoal">{dragging ? "Drop them here" : "Add photos of the space"}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-muted">Or plans and sketches: up to {ATTACH.max} photos, or PDFs up to 4 MB</span>
            </span>
            <input
              type="file"
              multiple
              accept={ATTACH.accept}
              className="sr-only"
              onChange={(event) => {
                add([...event.target.files]);
                event.target.value = "";
              }}
            />
          </label>
        )}
        {problems.length > 0 && (
          <ul role="alert" className="mt-2 flex flex-col gap-1 text-[13px] text-red-800">
            {problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        {files.length > 0 && (
          <ul className="mt-2 grid gap-2 @min-[440px]:grid-cols-2">
            {files.map((item) => (
              <FileRow key={item.id} item={item} busy={busy} onRemove={() => remove(item)} />
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 grid gap-x-3 gap-y-5 @min-[440px]:grid-cols-2">
        {DETAIL_QUESTIONS.map((question) => (
          <Dropdown
            key={question.id}
            id={flow.fieldId(`more-${question.id}`)}
            question={question}
            value={answers[question.id]}
            onChange={(value) => setAnswers((prev) => ({ ...prev, [question.id]: value }))}
            open={open === question.id}
            onOpen={(on) => setOpen(on ? question.id : null)}
          />
        ))}
      </div>

      <div className="mt-6">
        <label htmlFor={flow.fieldId("message")} className={LABEL}>
          Anything else?
        </label>
        <textarea
          id={flow.fieldId("message")}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={3}
          maxLength={5000}
          placeholder="The space, what you'd like to do there, the best time to call…"
          className={`${INPUT} h-auto resize-y py-3 leading-relaxed`}
        />
      </div>

      <ActionBar>
        <div className="flex items-center gap-4">
          <PillButton type="button" onClick={send} disabled={busy || !answered || !ref} className="flex-1 justify-between disabled:cursor-default disabled:opacity-50">
            {progress ?? "Send details"}
          </PillButton>
          {!busy && (
            <button
              type="button"
              onClick={() => flow.finish()}
              className={`shrink-0 cursor-pointer rounded-full px-2 py-1 text-[12px] uppercase tracking-[0.18em] text-muted underline decoration-charcoal/25 underline-offset-4 transition-colors hover:text-charcoal ${RING}`}
            >
              Skip, I&apos;m done
            </button>
          )}
        </div>
        {failed && (
          <p role="alert" className="mt-3 text-[14px] text-red-800">
            That didn&apos;t go through, but your request did. Please try again, or skip and tell us on the call ({phoneDisplay()}).
          </p>
        )}
      </ActionBar>
    </div>
  );
}
