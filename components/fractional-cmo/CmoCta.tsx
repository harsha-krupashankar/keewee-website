import Link from "next/link";

import Button from "@/components/Button";
import Container from "@/components/Container";
import Copy from "@/components/sanity/Copy";
import { linkTarget } from "@/lib/link-target";
import { safeHref } from "@/lib/safe-href";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

/** Full-bleed ink band closing `/fractional-cmo`. */
export default function CmoCta({ page }: { page: FractionalCmoPage }) {
  const { primary, secondary } = page.ctaButtons ?? {};
  if (!page.ctaHeadline && !primary) return null;

  return (
    <section className="bg-ink py-14 text-paper md:py-24">
      <Container>
        <SectionHeading value={page.ctaHeadline} size="large" className="max-w-[900px]" />
        <Copy
          value={page.ctaBody}
          tone="dark"
          className="mt-6 max-w-[600px] font-body text-lg font-medium leading-relaxed text-dark-text"
        />
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          {primary && (
            <Button
              href={primary.href}
              openInNewTab={primary.openInNewTab}
              variant="lime-on-dark"
              className="px-7 py-4 text-[17px]"
            >
              {primary.label}
            </Button>
          )}
          {secondary && (
            <Link
              href={safeHref(secondary.href)}
              {...linkTarget(secondary.href, secondary.openInNewTab)}
              className="py-2 font-display text-[17px] font-bold text-lime underline underline-offset-4 hover:text-paper"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
