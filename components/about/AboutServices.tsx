import Link from "next/link";

import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { AboutPage } from "@/sanity/lib/types";

export default function AboutServices({ page }: { page: AboutPage }) {
  if (!page.services?.length) return null;

  return (
    <section className="py-14 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading value={page.servicesHeadline} className="max-w-[820px]" />
          {page.servicesIntro && (
            <p className="mt-6 max-w-[640px] font-body text-lg font-medium leading-relaxed text-body">
              {page.servicesIntro}
            </p>
          )}
        </Reveal>

        <div className="mt-14 grid gap-x-14 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {page.services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 60} className="relative flex gap-4">
              <span
                aria-hidden
                className="font-display text-[28px] font-extrabold leading-none text-green"
              >
                ✱
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold leading-tight">
                  {service.href ? (
                    // The overlay makes the whole item clickable while the link
                    // keeps just the service name as its accessible name.
                    <Link
                      href={`/services/${service.href}`}
                      className="after:absolute after:inset-0"
                    >
                      {service.title}
                    </Link>
                  ) : (
                    service.title
                  )}
                </h3>
                <p className="mt-2 font-body text-base font-medium leading-relaxed text-body">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
