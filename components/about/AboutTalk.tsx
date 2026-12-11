import Link from "next/link";

import Button from "@/components/Button";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Copy from "@/components/sanity/Copy";
import { linkTarget } from "@/lib/link-target";
import { safeHref } from "@/lib/safe-href";
import type { AboutPage } from "@/sanity/lib/types";

/** Full-bleed ink band closing `/about`: the buttons, then ways to get in touch. */
export default function AboutTalk({ page }: { page: AboutPage }) {
  const { primary, secondary } = page.talkButtons ?? {};
  if (!page.talkHeadline?.length && !primary) return null;

  return (
    <section className="bg-ink py-14 text-paper md:py-28">
      <Container>
        <SectionHeading value={page.talkHeadline} size="large" className="max-w-[900px]" />
        <Copy
          value={page.talkBody}
          tone="dark"
          className="mt-6 max-w-[600px] font-body text-lg font-medium leading-relaxed text-dark-text"
        />
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          {primary && (
            <Button
              href={primary.href}
              openInNewTab={primary.openInNewTab}
              variant="lime-on-dark"
              className="px-6.5 py-4 text-[17px]"
            >
              {primary.label}
            </Button>
          )}
          {secondary && (
            <Link
              href={safeHref(secondary.href)}
              {...linkTarget(secondary.href, secondary.openInNewTab)}
              className="py-2 font-display text-[17px] font-bold text-lime hover:text-paper"
            >
              {secondary.label}
            </Link>
          )}
        </div>

        {!!page.talkContacts?.length && (
          <div className="mt-18 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {page.talkContacts.map((column) => (
              <div key={column.title}>
                <h3 className="mb-1.5 font-display text-lg font-bold">{column.title}</h3>
                <Copy
                  value={column.body}
                  tone="dark"
                  className="font-body text-base font-medium leading-[1.7] [&_a]:border-0 [&_a]:font-medium [&_a]:text-lime [&_a:hover]:text-paper [&_p]:mb-0!"
                />
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
