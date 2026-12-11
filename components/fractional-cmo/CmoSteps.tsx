import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import type { FractionalCmoPage } from "@/sanity/lib/types";
import SectionHeading from "@/components/SectionHeading";

/** Numbers come from array position, so reordering in the Studio renumbers. */
export default function CmoSteps({ page }: { page: FractionalCmoPage }) {
  if (!page.steps?.length) return null;

  return (
    <section className="bg-green-bg py-14 md:py-24">
      <Container>
        <SectionHeading value={page.stepsHeadline} className="max-w-[820px]" />
        <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {page.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 60}>
                <span
                  aria-hidden
                  className="block font-display text-[64px] font-extrabold leading-none tracking-[-0.04em] text-green"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-2 font-body text-base font-medium leading-relaxed text-body">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
