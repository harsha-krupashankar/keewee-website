import Link from "next/link";

import Button from "@/components/Button";
import Container from "@/components/Container";
import Sticker from "@/components/referral/Sticker";
import Copy from "@/components/sanity/Copy";
import Headline from "@/components/sanity/Headline";
import SanityImage from "@/components/sanity/SanityImage";
import { linkTarget } from "@/lib/link-target";
import { safeHref } from "@/lib/safe-href";
import type { FractionalCmoPage } from "@/sanity/lib/types";

const CARD = "absolute rounded-[18px] bg-white px-4 py-3.5 shadow-[3px_3px_0_#1C1B19]";

/** Pitch on the left; the founder's photo with a sticker and two paper cards on the right. */
export default function CmoHero({ page }: { page: FractionalCmoPage }) {
  const { primary, secondary } = page.heroCta ?? {};

  return (
    <section className="pb-16 pt-10 md:pb-24 md:pt-16">
      <Container className="flex flex-wrap items-center gap-x-16 gap-y-14">
        <div className="min-w-0 flex-[1_1_440px]">
          <h1 className="font-display text-[clamp(54px,6.6vw,96px)] font-extrabold leading-[0.94] tracking-[-0.05em] text-ink">
            <Headline value={page.heroHeadline} />
          </h1>
          {page.heroLead && (
            <p className="mt-8 max-w-[560px] font-display text-[clamp(21px,2vw,25px)] font-bold leading-tight tracking-[-0.01em] text-ink">
              {page.heroLead}
            </p>
          )}
          <Copy
            value={page.heroIntro}
            className="mt-4 max-w-[520px] font-body text-lg font-medium leading-relaxed text-body"
          />
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            {primary && (
              <Button
                href={primary.href}
                openInNewTab={primary.openInNewTab}
                className="px-7 py-4 text-[17px]"
              >
                {primary.label}
              </Button>
            )}
            {secondary && (
              <Link
                href={safeHref(secondary.href)}
                {...linkTarget(secondary.href, secondary.openInNewTab)}
                className="py-2 font-display text-[17px] font-bold text-green underline underline-offset-4 hover:text-green-dark"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>

        {page.heroImage?.asset && (
          <figure className="min-w-0 max-w-[560px] flex-[1_1_400px]">
            <div className="relative">
              <SanityImage
                image={page.heroImage}
                width={1080}
                sizes="(min-width: 1024px) 520px, 100vw"
                priority
                className="aspect-[4/4.6] w-full rounded-[24px] object-cover object-[center_30%]"
              />
              {/* Decoration: the copy on the left already says all of this. */}
              <div aria-hidden>
                {page.heroSticker && (
                  <Sticker size="medium" className="absolute -left-2 -top-4">
                    {page.heroSticker}
                  </Sticker>
                )}
                <PlanCard plan={page.heroPlan} />
                {page.heroChartTitle && <ChartCard title={page.heroChartTitle} />}
              </div>
            </div>
            {page.heroImage.caption && (
              <figcaption className="mt-3 font-body text-[15px] font-medium text-body">
                {page.heroImage.caption}
              </figcaption>
            )}
          </figure>
        )}
      </Container>
    </section>
  );
}

function PlanCard({ plan }: { plan: FractionalCmoPage["heroPlan"] }) {
  if (!plan?.items?.length) return null;
  return (
    <div className={`${CARD} -left-2 top-[24%] hidden w-[176px] rotate-2 sm:block`}>
      <p className="mb-2.5 font-display text-[15px] font-bold">{plan.title}</p>
      <ul className="flex flex-col gap-2 font-body text-sm font-semibold leading-snug">
        {plan.items.map((item) => (
          <li
            key={item.label}
            className={`flex items-center gap-2 ${item.done ? "text-ink" : "text-body"}`}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" className="flex-none">
              {item.done ? (
                <>
                  <circle cx="9" cy="9" r="9" className="fill-green" />
                  <path
                    d="M5 9.5l2.6 2.5L13 6.5"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </>
              ) : (
                <circle cx="9" cy="9" r="8" fill="none" strokeWidth="2" className="stroke-ink" />
              )}
            </svg>
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** An illustration of a rising pipeline, not a plot of real numbers. */
const BARS = [20, 28, 38, 50, 66];

function ChartCard({ title }: { title: string }) {
  return (
    <div className={`${CARD} -left-2 bottom-[4%] w-[clamp(180px,42%,240px)] -rotate-2`}>
      <p className="mb-2.5 font-display text-[15px] font-bold text-ink">{title}</p>
      <svg viewBox="0 0 200 80" className="block h-auto w-full">
        {BARS.map((height, i) => (
          <rect
            key={height}
            x={8 + i * 38}
            y={78 - height}
            width="26"
            height={height}
            rx="4"
            strokeWidth="1.5"
            className={i === BARS.length - 1 ? "fill-lime stroke-ink" : "fill-green-bg"}
          />
        ))}
        <polyline
          points={BARS.map((height, i) => `${21 + i * 38},${72 - height}`).join(" ")}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-green"
        />
        <line x1="0" y1="79" x2="200" y2="79" strokeWidth="1.5" className="stroke-ink" />
      </svg>
    </div>
  );
}
