import Container from "@/components/Container";
import Headline from "@/components/sanity/Headline";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

/** A self-check on an ink band. Plain checkboxes, so ticking works without JS. */
export default function CmoSigns({ page }: { page: FractionalCmoPage }) {
  if (!page.signs?.length) return null;

  return (
    <section className="bg-ink py-16 text-paper md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <SectionHeading
            value={page.signsHeadline}
            size="large"
            className="max-w-[760px] flex-[1_1_480px]"
          />
          {page.signsIntro && (
            <p className="flex-[0_1_300px] font-body text-lg font-medium leading-normal text-dark-text">
              {page.signsIntro}
            </p>
          )}
        </div>

        <div className="mt-8 grid gap-x-14 md:mt-12 md:grid-cols-2">
          {page.signs.map((sign) => (
            <label
              key={sign._key}
              className="group flex cursor-pointer items-start gap-5 py-6 transition-colors duration-150 has-checked:text-lime"
            >
              <input type="checkbox" className="peer sr-only" />
              <span
                aria-hidden
                className="mt-px flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-lime transition-colors duration-150 group-hover:bg-dark-card peer-checked:bg-lime peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-lime"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  className="opacity-0 group-has-checked:opacity-100"
                >
                  <path
                    d="M3 8.5l3.2 3L13 4.5"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-ink"
                  />
                </svg>
              </span>
              <span className="flex flex-col items-start gap-3">
                <span className="font-display text-[clamp(21px,2.2vw,27px)] font-bold leading-[1.18] tracking-[-0.02em]">
                  <Headline value={sign.text} />
                </span>
                {sign.tag && (
                  <span className="rounded-full border border-lime px-2.5 py-1 font-mono text-[13px] text-lime">
                    {sign.tag}
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>

        {page.signsClosing && (
          <p className="mt-8 max-w-[620px] font-display text-[clamp(23px,2.3vw,29px)] font-bold leading-tight text-lime md:mt-12">
            {page.signsClosing}
          </p>
        )}
      </Container>
    </section>
  );
}
