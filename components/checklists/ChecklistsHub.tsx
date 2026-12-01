"use client";

import { ReactNode, useId, useState, useSyncExternalStore } from "react";

import Container from "@/components/Container";
import LogoMark from "@/components/LogoMark";
import Reveal from "@/components/Reveal";
import { SubmissionThrottledError, submitForm } from "@/lib/submit-form";
import type { ChecklistsPage } from "@/sanity/lib/types";

/**
 * Remembers an unlock across visits so a returning reader isn't asked again.
 * This is a soft gate: the PDFs are public Sanity CDN files, the gate only
 * decides when the page shows the download buttons.
 */
const STORAGE_KEY = "kw-checklists-unlocked";

const noopSubscribe = () => () => {};
function readStoredUnlock() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // Storage blocked (private mode, strict cookies): the gate just asks again.
    return false;
  }
}

type Status = "idle" | "submitting" | "error" | "throttled";

const INPUT =
  "w-full min-w-0 rounded-xl border-2 border-ink bg-white px-4 py-3.5 font-body text-base font-medium text-ink outline-none placeholder:text-faint focus:border-green focus:shadow-[0_0_0_3px_rgba(198,240,0,0.35)]";
const BUTTON =
  "shrink-0 rounded-xl bg-green font-display font-bold text-white shadow-[3px_3px_0_#1C1B19] transition-all duration-150 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#1C1B19] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-lime-bright disabled:cursor-not-allowed disabled:opacity-60";

export default function ChecklistsHub({
  page,
  headline,
  intro,
}: {
  page: ChecklistsPage;
  headline: ReactNode;
  intro: ReactNode;
}) {
  const lists = page.checklists;
  const initial = Math.min(Math.max((page.defaultOpen ?? 1) - 1, 0), lists.length - 1);
  const [sel, setSel] = useState(initial);
  const [justUnlocked, setUnlocked] = useState(false);
  const stored = useSyncExternalStore(noopSubscribe, readStoredUnlock, () => false);
  const unlocked = justUnlocked || stored;
  const [status, setStatus] = useState<Status>("idle");

  async function unlock(email: string) {
    if (!email || status === "submitting") return;
    setStatus("submitting");
    try {
      await submitForm({ formType: "checklists", source: "checklists-page", email });
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {}
      setUnlocked(true);
      setStatus("idle");
    } catch (err) {
      setStatus(err instanceof SubmissionThrottledError ? "throttled" : "error");
    }
  }

  const cur = lists[sel];
  const fan = page.heroFan;

  return (
    <>
      {/* --- Hero --- */}
      <section className="bg-paper pb-16 pt-8 md:pt-12">
        <Container className="flex flex-wrap items-center gap-x-14 gap-y-10">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5.5">
            <Reveal eager y={18}>
              <h1 className="font-display text-[clamp(46px,6.4vw,92px)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink text-balance">
                {headline}
              </h1>
            </Reveal>
            <Reveal delay={120} y={18}>
              {intro}
            </Reveal>
            <Reveal delay={200} y={18}>
              {unlocked ? (
                <p
                  role="status"
                  className="mt-2 font-display text-[22px] font-bold leading-snug text-green"
                >
                  {page.successText}
                </p>
              ) : (
                <div className="flex flex-col gap-3.5">
                  <EmailForm
                    page={page}
                    status={status}
                    onSubmit={unlock}
                    buttonLabel={page.heroButton}
                    className="mt-2 max-w-[620px]"
                    buttonClass="px-7 py-4 text-lg"
                  />
                  {page.formNote && (
                    <p className="font-body text-sm font-medium leading-normal text-muted">
                      {page.formNote}
                    </p>
                  )}
                </div>
              )}
            </Reveal>
          </div>

          {fan && <CoverFan fan={fan} />}
        </Container>
      </section>

      {/* --- Pack --- */}
      <section className="bg-paper pb-18">
        <Container className="flex flex-col gap-7">
          <Reveal className="flex flex-col gap-3">
            {page.packHeadline && (
              <h2 className="font-display text-[clamp(36px,4vw,52px)] font-extrabold leading-none tracking-[-0.035em] text-ink">
                {page.packHeadline}
              </h2>
            )}
            {page.packIntro && (
              <p className="font-body text-lg font-medium leading-[1.55] text-muted">
                {page.packIntro}
              </p>
            )}
          </Reveal>

          <div className="flex flex-wrap items-start gap-x-14 gap-y-8">
            <ol className="flex min-w-0 flex-[1_1_340px] flex-col gap-1">
              {lists.map((l, i) => {
                const open = i === sel;
                return (
                  <li key={l.name}>
                    <button
                      type="button"
                      aria-pressed={open}
                      onClick={() => setSel(i)}
                      className="group flex w-full cursor-pointer items-baseline gap-4 py-1.5 text-left"
                    >
                      <span
                        className={`w-7 shrink-0 font-display text-[15px] font-extrabold ${open ? "text-green" : "text-faint"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-[22px] font-bold leading-[1.15] tracking-[-0.02em] transition-colors group-hover:text-green sm:text-[26px] ${open ? "text-ink" : "text-body"}`}
                      >
                        {l.name}
                      </span>
                      {open && (
                        <span
                          aria-hidden
                          className="font-display text-2xl font-extrabold text-green"
                        >
                          →
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            <div
              aria-live="polite"
              className="flex min-w-0 flex-[2_1_520px] flex-col gap-4.5 rounded-[24px] bg-surface px-6 py-8 sm:px-9"
            >
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-[32px] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[40px]">
                  {cur.name}
                  {page.previewSuffix ? ` ${page.previewSuffix}` : ""}
                </h3>
                <p className="font-body text-[17px] font-medium leading-[1.55] text-body">
                  {cur.covers}
                </p>
              </div>

              {cur.previewChecks.map((c) => (
                <div key={c.title} className="flex items-start gap-3">
                  <span className="mt-0.5 size-5 shrink-0 rounded-full border-2 border-ink" />
                  <div className="flex flex-col gap-1.5">
                    <span className="font-display text-[19px] font-bold leading-[1.2] text-ink">
                      {c.title}
                    </span>
                    {c.detail && (
                      <span className="font-body text-[15px] font-medium leading-[1.55] text-body">
                        {c.detail}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              <div aria-hidden className="flex flex-col gap-4.5 opacity-55">
                {["62%", "48%"].map((w) => (
                  <div key={w} className="flex items-center gap-3">
                    <span className="size-5 shrink-0 rounded-full border-2 border-faint" />
                    <span className="h-3.5 rounded-full bg-[#DDD6C6]" style={{ width: w }} />
                  </div>
                ))}
              </div>

              {page.restNote && (
                <span className="font-body text-[15px] font-bold text-green-dark">
                  {page.restNote}
                </span>
              )}

              {unlocked ? (
                cur.pdfUrl && (
                  <div className="mt-3">
                    <a
                      href={`${cur.pdfUrl}?dl=`}
                      className={`${BUTTON} inline-block px-6 py-3.5 text-base`}
                    >
                      {page.downloadButton} <span aria-hidden>↓</span>
                    </a>
                  </div>
                )
              ) : (
                <div className="mt-3 flex flex-col gap-3">
                  {page.lockedText && (
                    <span className="font-body text-[15px] font-semibold text-ink">
                      {page.lockedText}
                    </span>
                  )}
                  <EmailForm
                    page={page}
                    status={status}
                    onSubmit={unlock}
                    buttonLabel={page.unlockButton}
                    buttonClass="px-6 py-3.5 text-base"
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function EmailForm({
  page,
  status,
  onSubmit,
  buttonLabel,
  className = "",
  buttonClass,
}: {
  page: ChecklistsPage;
  status: Status;
  onSubmit: (email: string) => void;
  buttonLabel?: string | null;
  className?: string;
  buttonClass: string;
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const submitting = status === "submitting";

  return (
    <form
      className={`flex flex-col gap-2 ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(email.trim());
      }}
    >
      <div className="flex flex-wrap items-stretch gap-3.5">
        <label htmlFor={id} className="sr-only">
          {page.emailLabel}
        </label>
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={page.emailPlaceholder ?? undefined}
          className={`${INPUT} flex-[1_1_240px]`}
        />
        <button type="submit" disabled={submitting} className={`${BUTTON} ${buttonClass}`}>
          {submitting ? page.submittingLabel : buttonLabel}
        </button>
      </div>
      {(status === "error" || status === "throttled") && (
        <p role="alert" className="font-body text-[13px] font-semibold text-rust">
          {status === "throttled" ? page.throttledText : page.errorText}
        </p>
      )}
    </form>
  );
}

/** The fanned stack of PDF covers. Decorative: the same names are in the picker below. */
function CoverFan({ fan }: { fan: NonNullable<ChecklistsPage["heroFan"]> }) {
  const bars = ["78%", "62%", "70%", "48%"];
  const back =
    "absolute flex h-[360px] w-[262px] flex-col gap-3.5 rounded-[10px] px-6.5 py-7";

  return (
    <div aria-hidden className="relative hidden h-[440px] min-w-[300px] flex-[0_1_440px] sm:block">
      <div
        className={`${back} left-2 top-[34px] -rotate-9 bg-green shadow-[0_16px_40px_rgba(28,27,25,0.14)]`}
      >
        <span className="font-display text-[30px] font-extrabold leading-none tracking-[-0.03em] text-paper">
          {fan.backLeft}
        </span>
        {bars.map((w) => (
          <span key={w} className="block h-[9px] rounded-full bg-paper/35" style={{ width: w }} />
        ))}
      </div>
      <div
        className={`${back} right-0 top-0 rotate-7 bg-ink shadow-[0_16px_40px_rgba(28,27,25,0.16)]`}
      >
        <span className="font-display text-[30px] font-extrabold leading-none tracking-[-0.03em] text-lime">
          {fan.backRight}
        </span>
        {bars.map((w) => (
          <span key={w} className="block h-[9px] rounded-full bg-paper/22" style={{ width: w }} />
        ))}
      </div>
      <div className="absolute left-[92px] top-[92px] flex h-[370px] w-[272px] -rotate-[1.5deg] flex-col gap-3.5 rounded-[10px] bg-white px-6 py-6.5 shadow-[0_22px_48px_rgba(28,27,25,0.18)]">
        <LogoMark className="text-sm leading-none text-green" />
        <span className="font-display text-[28px] font-extrabold leading-none tracking-[-0.03em] text-ink">
          {fan.frontTitle}
        </span>
        <div className="mt-1 flex flex-col gap-2.5">
          {fan.frontChecks?.map((c) => (
            <div key={c} className="flex items-center gap-2.5">
              <span className="size-[13px] shrink-0 rounded-full border-[1.5px] border-ink" />
              <span className="font-body text-xs font-semibold text-ink">{c}</span>
            </div>
          ))}
        </div>
        {fan.frontMeta && (
          <span className="mt-auto font-mono text-[11px] text-muted">{fan.frontMeta}</span>
        )}
      </div>
    </div>
  );
}
