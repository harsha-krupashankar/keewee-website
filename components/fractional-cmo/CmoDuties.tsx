import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

export default function CmoDuties({ page }: { page: FractionalCmoPage }) {
  if (!page.duties?.length) return null;

  return (
    <section className="py-14 md:py-24">
      <Container>
        <Reveal>
          <SectionHeading value={page.dutiesHeadline} className="max-w-[820px]" />
          {page.dutiesIntro && (
            <p className="mt-6 max-w-[640px] font-body text-lg font-medium leading-relaxed text-body">
              {page.dutiesIntro}
            </p>
          )}
        </Reveal>
        <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {page.duties.map((duty, i) => (
            <Reveal key={duty.title} delay={(i % 3) * 60} className="flex gap-4">
              <span
                aria-hidden
                className="font-display text-[28px] font-extrabold leading-none text-green"
              >
                ✱
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.01em]">
                  {duty.title}
                </h3>
                <p className="mt-2 font-body text-base font-medium leading-relaxed text-body">
                  {duty.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
