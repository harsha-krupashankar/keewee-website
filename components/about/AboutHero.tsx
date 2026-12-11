import Link from "next/link";

import Button from "@/components/Button";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Copy from "@/components/sanity/Copy";
import Headline from "@/components/sanity/Headline";
import { linkTarget } from "@/lib/link-target";
import { safeHref } from "@/lib/safe-href";
import type { AboutPage } from "@/sanity/lib/types";

/** Oversized title on the dotted paper ground the other landing pages use. */
export default function AboutHero({ page }: { page: AboutPage }) {
  const { primary, secondary } = page.heroCta ?? {};
  if (!page.heroHeadline?.length) return null;

  return (
    <section className="relative overflow-hidden bg-paper pb-20 pt-12 md:pb-28 md:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: "radial-gradient(#1C1B19 1.3px, transparent 1.7px)",
          backgroundSize: "17px 17px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-10 hidden select-none font-display text-[340px] font-extrabold leading-[0.8] tracking-[-0.04em] text-transparent [-webkit-text-stroke:2px_#E1DACB] lg:block"
        style={{ transform: "rotate(-4deg)" }}
      >
        *
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-8 animate-spin-slow text-2xl text-green sm:left-16"
      >
        ✱
      </div>

      <Container className="relative">
        <Reveal eager y={18}>
          <h1 className="font-display text-[clamp(72px,10vw,150px)] font-extrabold leading-[0.85] tracking-[-0.06em] text-ink">
            <Headline value={page.heroHeadline} />
          </h1>
        </Reveal>
        <Reveal eager y={18}>
          {page.heroLead && (
            <p className="mt-8 max-w-[520px] font-display text-[clamp(22px,2vw,28px)] font-bold leading-tight tracking-[-0.01em] text-ink">
              <Headline value={page.heroLead} />
            </p>
          )}
          <Copy
            value={page.heroIntro}
            className="mt-3.5 max-w-[460px] font-body text-base font-medium leading-relaxed text-body"
          />
        </Reveal>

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
      </Container>
    </section>
  );
}
